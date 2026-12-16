import 'reflect-metadata';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { BadRequestException } from '@nestjs/common';
import { computeWeightedPercentage, resolveGradeBand } from '@lms/shared';
import { GradebookService } from '../modules/gradebook/gradebook.service';
import { buildReportCardPdfBuffer } from '../modules/gradebook/report-card-pdf';
import { AttendanceService, planParentAbsenceAlerts } from '../modules/attendance/attendance.service';

describe('Gradebook Weighted Calculation & Report Card PDF', () => {
  it('computes weighted percentage, resolves accessible status bands, and rejects score > maxScore', async () => {
    const pct = computeWeightedPercentage([
      { score: 88, maxScore: 100, weightPercent: 15 },
      { score: 92, maxScore: 100, weightPercent: 20 },
      { score: 85, maxScore: 100, weightPercent: 30 },
      { score: 90, maxScore: 100, weightPercent: 35 },
    ]);
    expect(pct).toBe(88.6);

    const band = resolveGradeBand(pct);
    expect(band.letterGrade).toBe('A');
    expect(band.gradePoint).toBe(3.8);
    expect(band.statusLabel).toBe('DISTINCTION');

    const failBand = resolveGradeBand(42);
    expect(failBand.letterGrade).toBe('F');
    expect(failBand.statusLabel).toBe('FAIL');

    const gradebookService = new GradebookService({} as never, { record: vi.fn() } as never);
    await expect(
      gradebookService.upsertEntries('ten-1', 'usr-1', {
        courseOfferingId: '11111111-1111-4111-8111-111111111111',
        assessmentKey: 'quiz_1',
        assessmentTitle: 'Quiz 1',
        weightPercent: 15,
        maxScore: 20,
        entries: [{ studentId: '22222222-2222-4222-8222-222222222222', score: 25 }],
      }),
    ).rejects.toThrow(BadRequestException);

    const pdf = buildReportCardPdfBuffer({
      institutionName: 'Crescent Grammar School',
      termName: 'Term 1 (2026-2027)',
      studentName: 'Ali Raza',
      rollNo: 'CGS-2026-0412',
      className: 'Grade 10 - Section A',
      overallPercentage: 88.6,
      cumulativeGpa: 3.8,
      promotionStatus: 'PROMOTED',
      subjects: [
        { name: 'Mathematics', weightedPercentage: 88.6, letterGrade: 'A', gradePoint: 3.8, statusLabel: 'DISTINCTION' },
      ],
    });
    expect(pdf.toString('utf8', 0, 8)).toBe('%PDF-1.4');
    expect(pdf.toString('utf8')).toContain('Ali Raza');
  });
});

describe('Idempotent Attendance Absence Alerting', () => {
  it('plans parent alerts only once per student per session across multiple saves', () => {
    const guardians = {
      'stu-1': ['g-1', 'g-2'],
      'stu-2': ['g-3'],
    };

    const firstPlan = planParentAbsenceAlerts(
      [],
      [
        { studentId: 'stu-1', status: 'ABSENT' },
        { studentId: 'stu-2', status: 'PRESENT' },
      ],
      guardians,
    );
    expect(firstPlan).toEqual({
      newlyAbsentStudentIds: ['stu-1'],
      alreadyAlertedStudentIds: [],
      parentsToNotifyCount: 2,
    });

    const secondPlan = planParentAbsenceAlerts(
      [{ studentId: 'stu-1', absenceAlertSentAt: new Date('2026-10-14T08:30:00Z') }],
      [
        { studentId: 'stu-1', status: 'ABSENT' },
        { studentId: 'stu-2', status: 'ABSENT' },
      ],
      guardians,
    );
    expect(secondPlan).toEqual({
      newlyAbsentStudentIds: ['stu-2'],
      alreadyAlertedStudentIds: ['stu-1'],
      parentsToNotifyCount: 1,
    });
  });

  it('stamps absenceAlertSentAt once and skips already-alerted students when AttendanceService.saveSession runs twice', async () => {
    const recordsStore = new Map<string, { studentId: string; status: string; absenceAlertSentAt: Date | null }>();
    const session = { id: 'sess-1', records: [] as Array<{ studentId: string; absenceAlertSentAt: Date | null }> };

    const prismaMock = {
      withTenant: vi.fn(async (_tid: string, fn: (tx: unknown) => Promise<unknown>) =>
        fn({
          attendanceSession: {
            findFirst: vi.fn(async () => ({
              id: session.id,
              records: Array.from(recordsStore.values()),
            })),
            update: vi.fn(async () => session),
            create: vi.fn(async () => session),
          },
          studentGuardian: {
            findMany: vi.fn(async () => [
              {
                studentId: 'stu-1',
                guardianId: 'g-1',
                guardian: { fullName: 'Fatima Raza', phone: '+923005550192', email: null },
                student: { fullName: 'Ali Raza' },
              },
            ]),
          },
          attendanceRecord: {
            upsert: vi.fn(async ({ where, create, update }: any) => {
              const sid = where.tenantId_sessionId_studentId.studentId;
              const prev = recordsStore.get(sid);
              recordsStore.set(sid, {
                studentId: sid,
                status: prev ? update.status : create.status,
                absenceAlertSentAt: prev
                  ? (update.absenceAlertSentAt ?? prev.absenceAlertSentAt)
                  : create.absenceAlertSentAt,
              });
            }),
          },
        }),
      ),
    } as never;

    const service = new AttendanceService(prismaMock, { record: vi.fn() } as never);
    const dto = {
      date: '2026-10-14',
      sectionId: '33333333-3333-4333-8333-333333333333',
      notifyParents: true,
      records: [{ studentId: 'stu-1', status: 'ABSENT' as const, note: 'Unexcused' }],
    };

    const first = await service.saveSession('ten-1', 'teacher-1', dto);
    expect(first.parentsNotifiedCount).toBe(1);
    expect(first.alreadyAlertedSkippedCount).toBe(0);

    const second = await service.saveSession('ten-1', 'teacher-1', dto);
    expect(second.parentsNotifiedCount).toBe(0);
    expect(second.alreadyAlertedSkippedCount).toBe(1);
  });
});

describe('Migration 0005 RLS & Grants Verification', () => {
  it('verifies FORCE ROW LEVEL SECURITY and lms_app grants exist on all Milestone 4 tables', () => {
    const sql = readFileSync(
      join(__dirname, '../../prisma/migrations/0005_gradebook_attendance_calendar_rls/migration.sql'),
      'utf8',
    );
    for (const tbl of [
      'grading_scales',
      'gradebook_entries',
      'term_results',
      'report_cards',
      'attendance_sessions',
      'attendance_records',
      'leave_requests',
      'calendar_events',
    ]) {
      expect(sql).toContain(`'${tbl}'`);
    }
    expect(sql).toContain('FORCE ROW LEVEL SECURITY');
    expect(sql).toContain('TO lms_app');
  });
});
