import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import {
  DEFAULT_GRADING_BANDS,
  computeWeightedPercentage,
  resolveGradeBand,
  type CreateGradingScaleDto,
  type GradingScaleBandDto,
  type ReleaseTermResultsDto,
  type UpsertGradebookEntriesDto,
} from '@lms/shared';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { buildReportCardPdfBuffer } from './report-card-pdf';

@Injectable()
export class GradebookService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async listScales(tenantId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.gradingScale.findMany({ where: { tenantId }, orderBy: { createdAt: 'asc' } }),
    );
  }

  async createScale(tenantId: string, actorUserId: string, dto: CreateGradingScaleDto) {
    const created = await this.prisma.withTenant(tenantId, async (tx) => {
      if (dto.isDefault) {
        await tx.gradingScale.updateMany({ where: { tenantId }, data: { isDefault: false } });
      }
      return tx.gradingScale.create({
        data: {
          tenantId,
          name: dto.name,
          scaleType: dto.scaleType,
          isDefault: dto.isDefault,
          bandsJson: dto.bands,
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'GRADING_SCALE_CREATED',
      entityType: 'GradingScale',
      entityId: created.id,
      afterJson: { name: created.name, scaleType: created.scaleType },
    });

    return created;
  }

  private async getActiveBands(
    tx: Parameters<Parameters<PrismaService['withTenant']>[1]>[0],
    tenantId: string,
    gradingScaleId?: string,
  ): Promise<GradingScaleBandDto[]> {
    const scale = gradingScaleId
      ? await tx.gradingScale.findFirst({ where: { id: gradingScaleId, tenantId } })
      : await tx.gradingScale.findFirst({ where: { tenantId, isDefault: true } });

    if (scale && Array.isArray(scale.bandsJson) && scale.bandsJson.length > 0) {
      return scale.bandsJson as unknown as GradingScaleBandDto[];
    }
    return DEFAULT_GRADING_BANDS;
  }

  /**
   * Returns spreadsheet-ready course gradebook rows with weighted %, letter grade, status label, and GPA.
   */
  async getCourseGradebook(tenantId: string, courseOfferingId: string) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const offering = await tx.courseOffering.findFirst({
        where: { id: courseOfferingId, tenantId },
        include: { subject: true, section: true, term: true },
      });
      if (!offering) {
        throw new NotFoundException({ code: 'OFFERING_NOT_FOUND', message: 'Course offering not found.' });
      }

      const bands = await this.getActiveBands(tx, tenantId);
      const enrollments = await tx.enrollment.findMany({
        where: { tenantId, sectionId: offering.sectionId, status: 'ACTIVE' },
        include: { student: true },
        orderBy: { student: { rollNo: 'asc' } },
      });

      const entries = await tx.gradebookEntry.findMany({
        where: { tenantId, courseOfferingId },
        orderBy: { assessmentKey: 'asc' },
      });

      const assessmentsMap = new Map<string, { key: string; title: string; weightPercent: number; maxScore: number }>();
      for (const e of entries) {
        if (!assessmentsMap.has(e.assessmentKey)) {
          assessmentsMap.set(e.assessmentKey, {
            key: e.assessmentKey,
            title: e.assessmentTitle,
            weightPercent: Number(e.weightPercent),
            maxScore: Number(e.maxScore),
          });
        }
      }

      const rows = enrollments.map((enr) => {
        const studentEntries = entries.filter((e) => e.studentId === enr.studentId);
        const weightedPct = computeWeightedPercentage(
          studentEntries.map((e) => ({
            score: Number(e.score),
            maxScore: Number(e.maxScore),
            weightPercent: Number(e.weightPercent),
          })),
        );
        const band = resolveGradeBand(weightedPct, bands);

        const scores: Record<string, number> = {};
        for (const e of studentEntries) {
          scores[e.assessmentKey] = Number(e.score);
        }

        return {
          studentId: enr.studentId,
          rollNo: enr.student.rollNo ?? enr.student.admissionNo,
          fullName: enr.student.fullName,
          fullNameUr: enr.student.fullNameUr,
          scores,
          weightedPercentage: weightedPct,
          letterGrade: band.letterGrade,
          gradePoint: band.gradePoint,
          statusLabel: band.statusLabel,
        };
      });

      return {
        courseOffering: {
          id: offering.id,
          termId: offering.termId,
          termName: offering.term.name,
          subjectCode: offering.subject.code,
          subjectName: offering.subject.name,
          sectionName: offering.section.name,
        },
        assessments: Array.from(assessmentsMap.values()),
        rows,
      };
    });
  }

  /**
   * Saves inline assessment scores after validating score <= maxScore.
   */
  async upsertEntries(tenantId: string, actorUserId: string, dto: UpsertGradebookEntriesDto) {
    for (const item of dto.entries) {
      if (item.score > dto.maxScore) {
        throw new BadRequestException({
          code: 'SCORE_EXCEEDS_MAX',
          message: `Score ${item.score} exceeds max score ${dto.maxScore}.`,
        });
      }
    }

    const saved = await this.prisma.withTenant(tenantId, async (tx) => {
      const results = [];
      for (const item of dto.entries) {
        const row = await tx.gradebookEntry.upsert({
          where: {
            tenantId_courseOfferingId_studentId_assessmentKey: {
              tenantId,
              courseOfferingId: dto.courseOfferingId,
              studentId: item.studentId,
              assessmentKey: dto.assessmentKey,
            },
          },
          update: {
            assessmentTitle: dto.assessmentTitle,
            weightPercent: dto.weightPercent,
            maxScore: dto.maxScore,
            score: item.score,
            remark: item.remark ?? null,
            gradedBy: actorUserId,
          },
          create: {
            tenantId,
            courseOfferingId: dto.courseOfferingId,
            studentId: item.studentId,
            assessmentKey: dto.assessmentKey,
            assessmentTitle: dto.assessmentTitle,
            weightPercent: dto.weightPercent,
            maxScore: dto.maxScore,
            score: item.score,
            remark: item.remark ?? null,
            gradedBy: actorUserId,
          },
        });
        results.push(row);
      }
      return results;
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'GRADEBOOK_ENTRIES_SAVED',
      entityType: 'CourseOffering',
      entityId: dto.courseOfferingId,
      afterJson: { assessmentKey: dto.assessmentKey, updatedCount: saved.length },
    });

    return { updatedCount: saved.length };
  }

  /**
   * Computes weighted TermResults and publishes ReportCards for the term.
   */
  async releaseTermResults(tenantId: string, actorUserId: string, dto: ReleaseTermResultsDto) {
    const summary = await this.prisma.withTenant(tenantId, async (tx) => {
      const bands = await this.getActiveBands(tx, tenantId, dto.gradingScaleId);
      const offerings = await tx.courseOffering.findMany({
        where: {
          tenantId,
          termId: dto.termId,
          ...(dto.courseOfferingId ? { id: dto.courseOfferingId } : {}),
        },
        include: { subject: true },
      });

      const now = new Date();
      let termResultsCount = 0;

      for (const offering of offerings) {
        const enrollments = await tx.enrollment.findMany({
          where: { tenantId, sectionId: offering.sectionId, status: 'ACTIVE' },
        });
        const entries = await tx.gradebookEntry.findMany({
          where: { tenantId, courseOfferingId: offering.id },
        });

        for (const enr of enrollments) {
          const studentEntries = entries.filter((e) => e.studentId === enr.studentId);
          const weightedPct = computeWeightedPercentage(
            studentEntries.map((e) => ({
              score: Number(e.score),
              maxScore: Number(e.maxScore),
              weightPercent: Number(e.weightPercent),
            })),
          );
          const band = resolveGradeBand(weightedPct, bands);

          await tx.termResult.upsert({
            where: {
              tenantId_termId_courseOfferingId_studentId: {
                tenantId,
                termId: dto.termId,
                courseOfferingId: offering.id,
                studentId: enr.studentId,
              },
            },
            update: {
              weightedPercentage: weightedPct,
              letterGrade: band.letterGrade,
              gradePoint: band.gradePoint,
              statusLabel: band.statusLabel,
              remark: band.remark ?? null,
              isReleased: true,
              releasedAt: now,
            },
            create: {
              tenantId,
              termId: dto.termId,
              courseOfferingId: offering.id,
              studentId: enr.studentId,
              weightedPercentage: weightedPct,
              letterGrade: band.letterGrade,
              gradePoint: band.gradePoint,
              statusLabel: band.statusLabel,
              remark: band.remark ?? null,
              isReleased: true,
              releasedAt: now,
            },
          });
          termResultsCount += 1;
        }
      }

      const releasedResults = await tx.termResult.findMany({
        where: { tenantId, termId: dto.termId, isReleased: true },
        include: { courseOffering: { include: { subject: true } } },
      });

      const byStudent = new Map<string, typeof releasedResults>();
      for (const r of releasedResults) {
        const list = byStudent.get(r.studentId) ?? [];
        list.push(r);
        byStudent.set(r.studentId, list);
      }

      const ranked = Array.from(byStudent.entries())
        .map(([studentId, list]) => {
          const avgPct = list.reduce((s, x) => s + Number(x.weightedPercentage), 0) / list.length;
          const totalCredits = list.reduce((s, x) => s + Number(x.courseOffering.subject.creditHours), 0);
          const gpa =
            totalCredits > 0
              ? list.reduce((s, x) => s + Number(x.gradePoint) * Number(x.courseOffering.subject.creditHours), 0) /
                totalCredits
              : 0;
          return {
            studentId,
            overallPercentage: Number(avgPct.toFixed(2)),
            termGpa: Number(gpa.toFixed(2)),
          };
        })
        .sort((a, b) => b.overallPercentage - a.overallPercentage);

      let reportCardsCount = 0;
      for (let i = 0; i < ranked.length; i++) {
        const item = ranked[i];
        const promotionStatus = item.overallPercentage >= 50 ? 'PROMOTED' : 'NEEDS_REVIEW';
        await tx.reportCard.upsert({
          where: { tenantId_termId_studentId: { tenantId, termId: dto.termId, studentId: item.studentId } },
          update: {
            overallPercentage: item.overallPercentage,
            termGpa: item.termGpa,
            cumulativeGpa: item.termGpa,
            classRank: i + 1,
            classTotal: ranked.length,
            promotionStatus,
            isPublished: true,
            generatedAt: now,
          },
          create: {
            tenantId,
            termId: dto.termId,
            studentId: item.studentId,
            overallPercentage: item.overallPercentage,
            termGpa: item.termGpa,
            cumulativeGpa: item.termGpa,
            classRank: i + 1,
            classTotal: ranked.length,
            promotionStatus,
            isPublished: true,
            generatedAt: now,
          },
        });
        reportCardsCount += 1;
      }

      return { termResultsCount, reportCardsCount };
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'TERM_RESULTS_RELEASED',
      entityType: 'Term',
      entityId: dto.termId,
      afterJson: summary,
    });

    return summary;
  }

  /**
   * Retrieves a student's official report card and subject breakdown for a term.
   */
  async getReportCard(tenantId: string, termId: string, studentId: string) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const reportCard = await tx.reportCard.findFirst({
        where: { tenantId, termId, studentId },
        include: { student: true, term: { include: { academicYear: true } } },
      });
      if (!reportCard) {
        throw new NotFoundException({ code: 'REPORT_CARD_NOT_FOUND', message: 'Report card not found.' });
      }

      const subjectResults = await tx.termResult.findMany({
        where: { tenantId, termId, studentId },
        include: { courseOffering: { include: { subject: true } } },
        orderBy: { courseOffering: { subject: { code: 'asc' } } },
      });

      const tenant = await tx.tenant.findUniqueOrThrow({ where: { id: tenantId } });

      return {
        institutionName: tenant.name,
        academicMode: tenant.academicMode,
        termName: reportCard.term.name,
        academicYear: reportCard.term.academicYear.name,
        student: {
          id: reportCard.student.id,
          fullName: reportCard.student.fullName,
          rollNo: reportCard.student.rollNo ?? reportCard.student.admissionNo,
        },
        overallPercentage: Number(reportCard.overallPercentage),
        termGpa: Number(reportCard.termGpa),
        cumulativeGpa: Number(reportCard.cumulativeGpa),
        classRank: reportCard.classRank,
        classTotal: reportCard.classTotal,
        attendancePct: Number(reportCard.attendancePct),
        promotionStatus: reportCard.promotionStatus,
        subjects: subjectResults.map((r) => ({
          subjectCode: r.courseOffering.subject.code,
          name: r.courseOffering.subject.name,
          creditHours: Number(r.courseOffering.subject.creditHours),
          weightedPercentage: Number(r.weightedPercentage),
          letterGrade: r.letterGrade,
          gradePoint: Number(r.gradePoint),
          statusLabel: r.statusLabel,
          remark: r.remark ?? '',
        })),
      };
    });
  }

  async exportReportCardPdf(tenantId: string, termId: string, studentId: string): Promise<Buffer> {
    const data = await this.getReportCard(tenantId, termId, studentId);
    return buildReportCardPdfBuffer({
      institutionName: data.institutionName,
      termName: `${data.termName} (${data.academicYear})`,
      studentName: data.student.fullName,
      rollNo: data.student.rollNo,
      className: 'Enrolled Section',
      overallPercentage: data.overallPercentage,
      cumulativeGpa: data.cumulativeGpa,
      promotionStatus: data.promotionStatus,
      subjects: data.subjects,
    });
  }
}
