import { Injectable, NotFoundException, Optional } from '@nestjs/common';
import { Queue } from 'bullmq';
import type {
  AttendanceStatusValue,
  CreateLeaveRequestDto,
  ReviewLeaveRequestDto,
  SaveAttendanceSessionDto,
} from '@lms/shared';
import { PrismaService } from '../../prisma/prisma.service';
import { RedisService } from '../../redis/redis.service';
import { AuditService } from '../audit/audit.service';

export interface ExistingAlertRecord {
  studentId: string;
  absenceAlertSentAt: Date | null;
}

export interface AlertPlanSummary {
  newlyAbsentStudentIds: string[];
  alreadyAlertedStudentIds: string[];
  parentsToNotifyCount: number;
}

/**
 * Computes idempotent parent absence alerts for an attendance session:
 * each student can trigger at most ONE absence alert per session even across multiple saves.
 */
export function planParentAbsenceAlerts(
  existingRecords: ExistingAlertRecord[],
  incomingRecords: Array<{ studentId: string; status: AttendanceStatusValue }>,
  guardianIdsByStudent: Record<string, string[]>,
): AlertPlanSummary {
  const existingMap = new Map<string, Date | null>();
  for (const row of existingRecords) {
    existingMap.set(row.studentId, row.absenceAlertSentAt);
  }

  const newlyAbsentStudentIds: string[] = [];
  const alreadyAlertedStudentIds: string[] = [];
  const uniqueGuardianIds = new Set<string>();

  for (const rec of incomingRecords) {
    if (rec.status !== 'ABSENT') continue;

    if (existingMap.get(rec.studentId)) {
      alreadyAlertedStudentIds.push(rec.studentId);
      continue;
    }

    newlyAbsentStudentIds.push(rec.studentId);
    for (const gId of guardianIdsByStudent[rec.studentId] ?? []) {
      uniqueGuardianIds.add(gId);
    }
  }

  return {
    newlyAbsentStudentIds,
    alreadyAlertedStudentIds,
    parentsToNotifyCount: uniqueGuardianIds.size,
  };
}

@Injectable()
export class AttendanceService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    @Optional() private readonly redis?: RedisService,
  ) {}

  private parseSessionDate(dateStr: string): Date {
    return new Date(`${dateStr}T00:00:00.000Z`);
  }

  private async findSession(
    tx: Parameters<Parameters<PrismaService['withTenant']>[1]>[0],
    tenantId: string,
    date: Date,
    sectionId: string,
    courseOfferingId?: string | null,
  ) {
    return tx.attendanceSession.findFirst({
      where: {
        tenantId,
        sessionDate: date,
        sectionId,
        courseOfferingId: courseOfferingId ?? null,
      },
      include: { records: true },
    });
  }

  /**
   * Loads section roster, existing session records, and pending leave requests for a date/section.
   */
  async getSessionSheet(
    tenantId: string,
    params: { date: string; sectionId: string; courseOfferingId?: string | null },
  ) {
    const sessionDate = this.parseSessionDate(params.date);
    return this.prisma.withTenant(tenantId, async (tx) => {
      const enrollments = await tx.enrollment.findMany({
        where: { tenantId, sectionId: params.sectionId, status: 'ACTIVE' },
        include: { student: true },
        orderBy: { student: { rollNo: 'asc' } },
      });

      const session = await this.findSession(
        tx,
        tenantId,
        sessionDate,
        params.sectionId,
        params.courseOfferingId,
      );

      const pendingLeaves = await tx.leaveRequest.findMany({
        where: {
          tenantId,
          status: 'PENDING',
          fromDate: { lte: sessionDate },
          toDate: { gte: sessionDate },
          studentId: { in: enrollments.map((e) => e.studentId) },
        },
        include: { student: true },
      });

      const recordMap = new Map(session?.records.map((r) => [r.studentId, r]) ?? []);
      return {
        sessionId: session?.id ?? null,
        date: params.date,
        sectionId: params.sectionId,
        courseOfferingId: params.courseOfferingId ?? null,
        roster: enrollments.map((enr) => {
          const rec = recordMap.get(enr.studentId);
          return {
            studentId: enr.studentId,
            rollNo: enr.student.rollNo ?? enr.student.admissionNo,
            fullName: enr.student.fullName,
            fullNameUr: enr.student.fullNameUr,
            status: rec?.status ?? 'PRESENT',
            note: rec?.note ?? '',
            absenceAlertSentAt: rec?.absenceAlertSentAt ?? null,
          };
        }),
        pendingLeaves,
      };
    });
  }

  /**
   * Previews the exact number of parents who will receive a new absence alert before confirmation.
   */
  async previewParentAlerts(tenantId: string, dto: SaveAttendanceSessionDto): Promise<AlertPlanSummary> {
    const sessionDate = this.parseSessionDate(dto.date);
    return this.prisma.withTenant(tenantId, async (tx) => {
      const session = await this.findSession(tx, tenantId, sessionDate, dto.sectionId, dto.courseOfferingId);
      const studentIds = dto.records.filter((r) => r.status === 'ABSENT').map((r) => r.studentId);
      const links =
        studentIds.length > 0
          ? await tx.studentGuardian.findMany({
              where: { tenantId, studentId: { in: studentIds } },
              select: { studentId: true, guardianId: true },
            })
          : [];

      const guardianIdsByStudent: Record<string, string[]> = {};
      for (const link of links) {
        if (!guardianIdsByStudent[link.studentId]) guardianIdsByStudent[link.studentId] = [];
        guardianIdsByStudent[link.studentId].push(link.guardianId);
      }

      return planParentAbsenceAlerts(
        session?.records.map((r) => ({ studentId: r.studentId, absenceAlertSentAt: r.absenceAlertSentAt })) ?? [],
        dto.records,
        guardianIdsByStudent,
      );
    });
  }

  /**
   * Atomically saves attendance records and dispatches idempotent parent absence alerts
   * (at most once per student per session across repeated saves).
   */
  async saveSession(tenantId: string, actorUserId: string, dto: SaveAttendanceSessionDto) {
    const sessionDate = this.parseSessionDate(dto.date);
    const now = new Date();

    const result = await this.prisma.withTenant(tenantId, async (tx) => {
      let session = await this.findSession(tx, tenantId, sessionDate, dto.sectionId, dto.courseOfferingId);
      if (!session) {
        const created = await tx.attendanceSession.create({
          data: {
            tenantId,
            sessionDate,
            sectionId: dto.sectionId,
            courseOfferingId: dto.courseOfferingId ?? null,
            takenBy: actorUserId,
          },
          include: { records: true },
        });
        session = created;
      } else {
        await tx.attendanceSession.update({
          where: { id: session.id },
          data: { takenBy: actorUserId, savedAt: now },
        });
      }

      const absentStudentIds = dto.records.filter((r) => r.status === 'ABSENT').map((r) => r.studentId);
      const guardianLinks =
        absentStudentIds.length > 0
          ? await tx.studentGuardian.findMany({
              where: { tenantId, studentId: { in: absentStudentIds } },
              include: { guardian: true, student: true },
            })
          : [];

      const guardianIdsByStudent: Record<string, string[]> = {};
      for (const link of guardianLinks) {
        if (!guardianIdsByStudent[link.studentId]) guardianIdsByStudent[link.studentId] = [];
        guardianIdsByStudent[link.studentId].push(link.guardianId);
      }

      const plan = planParentAbsenceAlerts(
        session.records.map((r) => ({ studentId: r.studentId, absenceAlertSentAt: r.absenceAlertSentAt })),
        dto.records,
        guardianIdsByStudent,
      );
      const newlyAlertedSet = new Set(dto.notifyParents ? plan.newlyAbsentStudentIds : []);

      for (const rec of dto.records) {
        const shouldMarkAlerted = newlyAlertedSet.has(rec.studentId);
        await tx.attendanceRecord.upsert({
          where: {
            tenantId_sessionId_studentId: {
              tenantId,
              sessionId: session.id,
              studentId: rec.studentId,
            },
          },
          update: {
            status: rec.status,
            note: rec.note ?? null,
            ...(shouldMarkAlerted ? { absenceAlertSentAt: now } : {}),
          },
          create: {
            tenantId,
            sessionId: session.id,
            studentId: rec.studentId,
            status: rec.status,
            note: rec.note ?? null,
            absenceAlertSentAt: shouldMarkAlerted ? now : null,
          },
        });
      }

      const notificationsToQueue = dto.notifyParents
        ? guardianLinks.filter((l) => newlyAlertedSet.has(l.studentId))
        : [];

      return {
        sessionId: session.id,
        savedCount: dto.records.length,
        newlyAlertedStudentCount: newlyAlertedSet.size,
        parentsNotifiedCount: dto.notifyParents ? plan.parentsToNotifyCount : 0,
        alreadyAlertedSkippedCount: plan.alreadyAlertedStudentIds.length,
        notificationsToQueue,
      };
    });

    await this.enqueueAbsenceAlerts(tenantId, dto.date, result.sessionId, result.notificationsToQueue);

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'ATTENDANCE_SESSION_SAVED',
      entityType: 'AttendanceSession',
      entityId: result.sessionId,
      afterJson: {
        savedCount: result.savedCount,
        parentsNotifiedCount: result.parentsNotifiedCount,
        alreadyAlertedSkippedCount: result.alreadyAlertedSkippedCount,
      },
    });

    return {
      sessionId: result.sessionId,
      savedCount: result.savedCount,
      newlyAlertedStudentCount: result.newlyAlertedStudentCount,
      parentsNotifiedCount: result.parentsNotifiedCount,
      alreadyAlertedSkippedCount: result.alreadyAlertedSkippedCount,
    };
  }

  private async enqueueAbsenceAlerts(
    tenantId: string,
    date: string,
    sessionId: string,
    links: Array<{ studentId: string; guardianId: string; guardian: { fullName: string; phone: string; email: string | null }; student: { fullName: string } }>,
  ) {
    if (!this.redis || links.length === 0) return;

    try {
      const queue = new Queue('lms-attendance-alerts', { connection: this.redis.getRawClient() as never });
      for (const link of links) {
        const jobId = `absence-${sessionId}-${link.studentId}-${link.guardianId}`;
        await queue.add(
          'send-absence-alert',
          {
            tenantId,
            sessionId,
            date,
            studentId: link.studentId,
            studentName: link.student.fullName,
            guardianId: link.guardianId,
            guardianName: link.guardian.fullName,
            guardianPhone: link.guardian.phone,
            guardianEmail: link.guardian.email,
          },
          { jobId, removeOnComplete: true },
        );
      }
      await queue.close();
    } catch {
      // Redis queue unavailability is non-blocking for attendance saving; absenceAlertSentAt prevents duplicate dispatches.
    }
  }

  async listLeaveRequests(tenantId: string, status?: 'PENDING' | 'APPROVED' | 'REJECTED') {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.leaveRequest.findMany({
        where: { tenantId, ...(status ? { status } : {}) },
        include: { student: true },
        orderBy: { createdAt: 'desc' },
      }),
    );
  }

  async createLeaveRequest(tenantId: string, actorUserId: string, dto: CreateLeaveRequestDto) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.leaveRequest.create({
        data: {
          tenantId,
          studentId: dto.studentId,
          requestedBy: actorUserId,
          fromDate: this.parseSessionDate(dto.fromDate),
          toDate: this.parseSessionDate(dto.toDate),
          reason: dto.reason,
          attachmentUrl: dto.attachmentUrl ?? null,
        },
      }),
    );
  }

  async reviewLeaveRequest(
    tenantId: string,
    actorUserId: string,
    leaveRequestId: string,
    dto: ReviewLeaveRequestDto,
  ) {
    const updated = await this.prisma.withTenant(tenantId, async (tx) => {
      const existing = await tx.leaveRequest.findFirst({ where: { id: leaveRequestId, tenantId } });
      if (!existing) {
        throw new NotFoundException({ code: 'LEAVE_REQUEST_NOT_FOUND', message: 'Leave request not found.' });
      }
      return tx.leaveRequest.update({
        where: { id: leaveRequestId },
        data: {
          status: dto.decision,
          reviewNote: dto.reviewNote ?? null,
          reviewedBy: actorUserId,
          reviewedAt: new Date(),
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: `LEAVE_REQUEST_${dto.decision}`,
      entityType: 'LeaveRequest',
      entityId: leaveRequestId,
    });

    return updated;
  }
}
