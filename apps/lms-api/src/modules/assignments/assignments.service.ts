import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { LatePolicy, SubmissionStatus } from '@prisma/client';
import type { CreateAssignmentDto, GradeSubmissionDto, SubmitAssignmentDto } from '@lms/shared';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

/**
 * Evaluates late status and penalty deduction based on assignment deadline policy.
 */
export function evaluateSubmissionTiming(params: {
  dueAt: Date;
  cutoffAt: Date | null;
  latePolicy: LatePolicy;
  latePenaltyPct: number;
  now: Date;
}): { isLate: boolean; penaltyPct: number } {
  const { dueAt, cutoffAt, latePolicy, latePenaltyPct, now } = params;
  if (cutoffAt && now > cutoffAt) {
    throw new ForbiddenException({
      code: 'SUBMISSION_CUTOFF_PASSED',
      message: `Submission cutoff (${cutoffAt.toISOString()}) has passed.`,
    });
  }

  if (now <= dueAt) {
    return { isLate: false, penaltyPct: 0 };
  }

  if (latePolicy === LatePolicy.NO_LATE) {
    throw new ForbiddenException({
      code: 'LATE_SUBMISSION_DISABLED',
      message: 'This assignment does not accept late submissions.',
    });
  }

  if (latePolicy === LatePolicy.PENALTY_PER_DAY) {
    const msPerDay = 24 * 60 * 60 * 1000;
    const daysLate = Math.max(1, Math.ceil((now.getTime() - dueAt.getTime()) / msPerDay));
    return { isLate: true, penaltyPct: Math.min(100, daysLate * latePenaltyPct) };
  }

  return { isLate: true, penaltyPct: 0 };
}

@Injectable()
export class AssignmentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  /** Lists assignments for a course offering. */
  async listByCourse(tenantId: string, courseOfferingId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.assignment.findMany({
        where: { tenantId, courseOfferingId },
        orderBy: { dueAt: 'asc' },
      }),
    );
  }

  /** Creates a new assignment inside a course offering. */
  async createAssignment(tenantId: string, courseOfferingId: string, dto: CreateAssignmentDto) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.assignment.create({
        data: {
          tenantId,
          courseOfferingId,
          title: dto.title,
          instructionsHtml: dto.instructionsHtml,
          maxScore: dto.maxScore,
          weightPercent: dto.weightPercent,
          dueAt: new Date(dto.dueAt),
          cutoffAt: dto.cutoffAt ? new Date(dto.cutoffAt) : null,
          latePolicy: dto.latePolicy as LatePolicy,
          latePenaltyPct: dto.latePenaltyPct,
          allowResubmit: dto.allowResubmit,
          rubricJson: dto.rubricJson,
          isPublished: dto.isPublished,
        },
      }),
    );
  }

  /** Submits or resubmits a student's assignment work. */
  async submit(
    tenantId: string,
    assignmentId: string,
    studentId: string,
    dto: SubmitAssignmentDto,
  ) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const assignment = await tx.assignment.findFirst({ where: { id: assignmentId, tenantId } });
      if (!assignment) {
        throw new NotFoundException({ code: 'ASSIGNMENT_NOT_FOUND', message: 'Assignment not found.' });
      }

      const previousAttempts = await tx.assignmentSubmission.count({
        where: { tenantId, assignmentId, studentId },
      });
      if (previousAttempts > 0 && !assignment.allowResubmit) {
        throw new ForbiddenException({
          code: 'RESUBMISSION_NOT_ALLOWED',
          message: 'Resubmissions are disabled for this assignment.',
        });
      }

      const { isLate } = evaluateSubmissionTiming({
        dueAt: assignment.dueAt,
        cutoffAt: assignment.cutoffAt,
        latePolicy: assignment.latePolicy,
        latePenaltyPct: Number(assignment.latePenaltyPct),
        now: new Date(),
      });

      return tx.assignmentSubmission.create({
        data: {
          tenantId,
          assignmentId,
          studentId,
          attemptNo: previousAttempts + 1,
          textBody: dto.textBody ?? null,
          filesJson: dto.filesJson,
          isLate,
          status: isLate ? SubmissionStatus.LATE : SubmissionStatus.SUBMITTED,
        },
      });
    });
  }

  /** Lists all submissions for an assignment. */
  async listSubmissions(tenantId: string, assignmentId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.assignmentSubmission.findMany({
        where: { tenantId, assignmentId },
        orderBy: [{ submittedAt: 'desc' }],
      }),
    );
  }

  /** Grades a submission, applies late penalty if configured, or requests resubmission. */
  async gradeSubmission(
    tenantId: string,
    submissionId: string,
    graderId: string,
    dto: GradeSubmissionDto,
  ) {
    const updated = await this.prisma.withTenant(tenantId, async (tx) => {
      const sub = await tx.assignmentSubmission.findFirst({
        where: { id: submissionId, tenantId },
        include: { assignment: true },
      });
      if (!sub) {
        throw new NotFoundException({ code: 'SUBMISSION_NOT_FOUND', message: 'Submission not found.' });
      }

      let finalScore = dto.score;
      if (sub.isLate && sub.assignment.latePolicy === LatePolicy.PENALTY_PER_DAY) {
        const timing = evaluateSubmissionTiming({
          dueAt: sub.assignment.dueAt,
          cutoffAt: null,
          latePolicy: sub.assignment.latePolicy,
          latePenaltyPct: Number(sub.assignment.latePenaltyPct),
          now: sub.submittedAt,
        });
        finalScore = Math.max(0, Number((dto.score * (1 - timing.penaltyPct / 100)).toFixed(2)));
      }

      return tx.assignmentSubmission.update({
        where: { id: submissionId },
        data: {
          score: dto.requestResubmission ? null : finalScore,
          feedbackHtml: dto.feedbackHtml ?? null,
          rubricScoresJson: dto.rubricScoresJson ?? undefined,
          gradedBy: graderId,
          gradedAt: new Date(),
          status: dto.requestResubmission
            ? SubmissionStatus.RESUBMIT_REQUESTED
            : SubmissionStatus.GRADED,
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId: graderId,
      action: dto.requestResubmission ? 'SUBMISSION_RESUBMIT_REQUESTED' : 'SUBMISSION_GRADED',
      entityType: 'AssignmentSubmission',
      entityId: submissionId,
      afterJson: { score: updated.score, status: updated.status },
    });

    return updated;
  }
}
