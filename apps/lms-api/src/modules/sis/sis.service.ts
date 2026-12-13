import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { AdmissionStatus, EnrollmentStatus } from '@prisma/client';
import type { CreateAdmissionDto, LinkGuardianDto, PromoteStudentsDto } from '@lms/shared';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class SisService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  /**
   * Lists paginated students for the authenticated tenant only (RLS + tenantId filter),
   * supporting search and campus/class/status filtering.
   */
  async listStudents(
    tenantId: string,
    filters: { search?: string; campusId?: string; classId?: string; status?: string; page?: number; limit?: number },
  ) {
    const page = Math.max(filters.page ?? 1, 1);
    const limit = Math.min(Math.max(filters.limit ?? 20, 1), 100);
    const skip = (page - 1) * limit;

    return this.prisma.withTenant(tenantId, async (tx) => {
      const where: Record<string, unknown> = { tenantId };
      if (filters.search) {
        where.OR = [
          { fullName: { contains: filters.search, mode: 'insensitive' } },
          { admissionNo: { contains: filters.search, mode: 'insensitive' } },
        ];
      }
      if (filters.campusId || filters.classId || filters.status) {
        where.enrollments = {
          some: {
            ...(filters.campusId ? { campusId: filters.campusId } : {}),
            ...(filters.classId ? { classId: filters.classId } : {}),
            ...(filters.status ? { status: filters.status as EnrollmentStatus } : {}),
          },
        };
      }

      const [items, total] = await Promise.all([
        tx.student.findMany({
          where,
          include: {
            enrollments: {
              include: { campus: true, class: true, section: true, academicYear: true },
              orderBy: { createdAt: 'desc' },
              take: 1,
            },
            studentGuardians: { include: { guardian: true } },
          },
          orderBy: { createdAt: 'desc' },
          skip,
          take: limit,
        }),
        tx.student.count({ where }),
      ]);

      return { items, meta: { page, limit, total } };
    });
  }

  /**
   * Returns a single student profile scoped to the active tenant.
   */
  async getStudentById(tenantId: string, studentId: string) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const student = await tx.student.findFirst({
        where: { id: studentId, tenantId },
        include: {
          enrollments: {
            include: { campus: true, class: true, section: true, academicYear: true },
            orderBy: { createdAt: 'desc' },
          },
          studentGuardians: { include: { guardian: true } },
        },
      });
      if (!student) {
        throw new NotFoundException({ code: 'STUDENT_NOT_FOUND', message: 'Student not found.' });
      }
      return student;
    });
  }

  /**
   * Creates a new student admission and enrollment after checking max_students plan quota.
   */
  async createAdmission(tenantId: string, actorUserId: string, dto: CreateAdmissionDto) {
    const student = await this.prisma.withTenant(tenantId, async (tx) => {
      const entitlement = await tx.tenantEntitlement.findUniqueOrThrow({ where: { tenantId } });
      if (dto.submitImmediately && entitlement.currentStudents >= entitlement.maxStudents) {
        throw new ForbiddenException({
          code: 'PLAN_LIMIT_EXCEEDED',
          message: `Maximum student limit (${entitlement.maxStudents}) reached for your plan.`,
          details: { resource: 'students', limit: entitlement.maxStudents, current: entitlement.currentStudents },
        });
      }

      const count = await tx.student.count({ where: { tenantId } });
      const admissionNo = `ADM-${new Date().getFullYear()}-${String(count + 1).padStart(4, '0')}`;
      const rollNo = `${String(count + 1).padStart(3, '0')}`;

      const created = await tx.student.create({
        data: {
          tenantId,
          admissionNo,
          rollNo,
          fullName: dto.fullName,
          fullNameUr: dto.fullNameUr ?? null,
          dob: new Date(dto.dob),
          gender: dto.gender,
          bformCnic: dto.bformCnic ?? null,
          bloodGroup: dto.bloodGroup ?? null,
          admissionStatus: dto.submitImmediately ? AdmissionStatus.ADMITTED : AdmissionStatus.DRAFT,
          admissionDate: new Date(dto.admissionDate),
          qrCodeToken: `qr_${randomUUID()}`,
        },
      });

      const guardian = await tx.guardian.create({
        data: {
          tenantId,
          fullName: dto.guardian.fullName,
          phone: dto.guardian.phone,
          email: dto.guardian.email || null,
        },
      });

      await tx.studentGuardian.create({
        data: {
          tenantId,
          studentId: created.id,
          guardianId: guardian.id,
          relation: dto.guardian.relation,
          isPrimaryContact: dto.guardian.isPrimaryContact,
        },
      });

      await tx.enrollment.create({
        data: {
          tenantId,
          studentId: created.id,
          academicYearId: dto.academicYearId,
          campusId: dto.campusId,
          classId: dto.classId,
          sectionId: dto.sectionId,
          status: EnrollmentStatus.ACTIVE,
        },
      });

      if (dto.submitImmediately) {
        await tx.tenantEntitlement.update({
          where: { tenantId },
          data: { currentStudents: { increment: 1 } },
        });
      }

      return created;
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'STUDENT_ADMITTED',
      entityType: 'Student',
      entityId: student.id,
      afterJson: { admissionNo: student.admissionNo, fullName: student.fullName },
    });

    return student;
  }

  /** Links an additional guardian to an existing student. */
  async linkGuardian(tenantId: string, studentId: string, dto: LinkGuardianDto) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const student = await tx.student.findFirst({ where: { id: studentId, tenantId } });
      if (!student) {
        throw new NotFoundException({ code: 'STUDENT_NOT_FOUND', message: 'Student not found.' });
      }
      const guardian = await tx.guardian.create({
        data: { tenantId, fullName: dto.fullName, phone: dto.phone, email: dto.email || null },
      });
      return tx.studentGuardian.create({
        data: {
          tenantId,
          studentId,
          guardianId: guardian.id,
          relation: dto.relation,
          isPrimaryContact: dto.isPrimaryContact,
        },
        include: { guardian: true },
      });
    });
  }

  /** Bulk promotes or transfers students to a target academic year/class/section. */
  async promoteStudents(tenantId: string, actorUserId: string, dto: PromoteStudentsDto) {
    const result = await this.prisma.withTenant(tenantId, async (tx) => {
      const nextStatus =
        dto.action === 'WITHDRAW'
          ? EnrollmentStatus.WITHDRAWN
          : dto.action === 'TRANSFER'
            ? EnrollmentStatus.TRANSFERRED
            : EnrollmentStatus.PROMOTED;

      await tx.enrollment.updateMany({
        where: { tenantId, studentId: { in: dto.studentIds }, status: EnrollmentStatus.ACTIVE },
        data: { status: nextStatus },
      });

      if (dto.action !== 'WITHDRAW') {
        const targetSection = await tx.section.findFirstOrThrow({
          where: { id: dto.targetSectionId, tenantId },
        });
        const activeCampuses = await tx.campus.findFirstOrThrow({ where: { tenantId } });
        await tx.enrollment.createMany({
          data: dto.studentIds.map((studentId) => ({
            tenantId,
            studentId,
            academicYearId: dto.targetAcademicYearId,
            campusId: activeCampuses.id,
            classId: targetSection.classId,
            sectionId: dto.targetSectionId,
            status: EnrollmentStatus.ACTIVE,
          })),
        });
      }

      return { updatedCount: dto.studentIds.length, action: dto.action };
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: `STUDENTS_${dto.action}`,
      entityType: 'Enrollment',
      afterJson: dto,
    });
    return result;
  }

  /** Returns structured ID card data and QR verification payload for PDF rendering. */
  async getIdCardPayload(tenantId: string, studentId: string) {
    const student = await this.getStudentById(tenantId, studentId);
    const activeEnrollment = student.enrollments[0];
    return {
      studentId: student.id,
      admissionNo: student.admissionNo,
      rollNo: student.rollNo,
      fullName: student.fullName,
      fullNameUr: student.fullNameUr,
      classSection: activeEnrollment
        ? `${activeEnrollment.class.name} - ${activeEnrollment.section.name}`
        : 'Unassigned',
      campusName: activeEnrollment?.campus.name ?? 'Main Campus',
      qrVerificationPayload: `lms://verify-student/${tenantId}/${student.qrCodeToken}`,
    };
  }
}
