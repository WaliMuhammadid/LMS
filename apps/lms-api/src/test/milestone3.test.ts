import 'reflect-metadata';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { ForbiddenException } from '@nestjs/common';
import { LatePolicy, QuestionType } from '@prisma/client';
import { decryptField } from '@lms/shared/server';
import { evaluateSubmissionTiming } from '../modules/assignments/assignments.service';
import { gradeObjectiveQuizAttempt } from '../modules/quizzes/quizzes.service';
import { LiveClassesService } from '../modules/live-classes/live-classes.service';

describe('Assignment Deadline & Late Policy Engine', () => {
  const dueAt = new Date('2026-10-15T12:00:00Z');
  const cutoffAt = new Date('2026-10-18T12:00:00Z');

  it('marks on-time submissions with zero penalty and blocks submissions past cutoffAt', () => {
    const onTime = evaluateSubmissionTiming({
      dueAt,
      cutoffAt,
      latePolicy: LatePolicy.PENALTY_PER_DAY,
      latePenaltyPct: 10,
      now: new Date('2026-10-15T11:00:00Z'),
    });
    expect(onTime).toEqual({ isLate: false, penaltyPct: 0 });

    expect(() =>
      evaluateSubmissionTiming({
        dueAt,
        cutoffAt,
        latePolicy: LatePolicy.ALLOW_WITH_TAG,
        latePenaltyPct: 0,
        now: new Date('2026-10-18T13:00:00Z'),
      }),
    ).toThrow(ForbiddenException);
  });

  it('computes per-day late penalty and blocks NO_LATE policy', () => {
    const twoDaysLate = evaluateSubmissionTiming({
      dueAt,
      cutoffAt,
      latePolicy: LatePolicy.PENALTY_PER_DAY,
      latePenaltyPct: 10,
      now: new Date('2026-10-17T10:00:00Z'),
    });
    expect(twoDaysLate).toEqual({ isLate: true, penaltyPct: 20 });

    expect(() =>
      evaluateSubmissionTiming({
        dueAt,
        cutoffAt: null,
        latePolicy: LatePolicy.NO_LATE,
        latePenaltyPct: 0,
        now: new Date('2026-10-15T12:05:00Z'),
      }),
    ).toThrow(ForbiddenException);
  });
});

describe('Quiz Auto-Grading Engine', () => {
  it('auto-grades MCQ_SINGLE, MCQ_MULTI, TRUE_FALSE with negative marking and flags subjective items', () => {
    const result = gradeObjectiveQuizAttempt({
      questions: [
        { questionId: 'q1', questionType: QuestionType.MCQ_SINGLE, marks: 4, correctAnswer: 'B' },
        { questionId: 'q2', questionType: QuestionType.MCQ_MULTI, marks: 4, correctAnswer: ['A', 'C'] },
        { questionId: 'q3', questionType: QuestionType.TRUE_FALSE, marks: 2, correctAnswer: 'true' },
        { questionId: 'q4', questionType: QuestionType.SHORT_ANSWER, marks: 5, correctAnswer: null },
      ],
      answers: {
        q1: 'B',           // +4
        q2: ['C', 'A'],    // +4 (order-independent set match)
        q3: 'false',       // wrong -> -2 * 25% = -0.5
        q4: 'Newton law',  // manual grading required
      },
      negativeMarkingPct: 25,
    });

    expect(result.autoScore).toBe(7.5);
    expect(result.needsManualGrading).toBe(true);
  });
});

describe('Live Classes Encryption & Migration 0004 RLS Verification', () => {
  it('encrypts host URL with AES-256-GCM and records attendance on join', async () => {
    let savedHostEnc = '';
    const prismaMock = {
      withTenant: vi.fn(async (_tid: string, fn: (tx: unknown) => Promise<unknown>) =>
        fn({
          liveSession: {
            create: vi.fn(async ({ data }: { data: { hostUrlEnc: string } }) => {
              savedHostEnc = data.hostUrlEnc;
              return { id: 'ls-1', ...data };
            }),
            findFirst: vi.fn().mockResolvedValue({
              id: 'ls-1',
              joinUrl: 'https://meet.jit.si/math-101',
              provider: 'JITSI',
              attendeeIdsJson: [],
            }),
            update: vi.fn().mockResolvedValue({}),
          },
        }),
      ),
    } as never;

    const service = new LiveClassesService(prismaMock);
    await service.schedule('ten-1', 'off-1', {
      title: 'Live Review',
      provider: 'ZOOM',
      joinUrl: 'https://zoom.us/j/12345',
      hostUrl: 'https://zoom.us/s/12345?zak=secret',
      startsAt: new Date().toISOString(),
      durationMin: 45,
    });

    const key = process.env.FIELD_ENCRYPTION_KEY ?? '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';
    expect(decryptField(savedHostEnc, key)).toBe('https://zoom.us/s/12345?zak=secret');

    const joined = await service.joinSession('ten-1', 'ls-1', 'stu-1');
    expect(joined.attendanceRecorded).toBe(true);
  });

  it('verifies FORCE ROW LEVEL SECURITY and lms_app grants exist on all Milestone 3 tables', () => {
    const sql = readFileSync(
      join(__dirname, '../../prisma/migrations/0004_courses_lms_rls/migration.sql'),
      'utf8',
    );
    for (const tbl of [
      'course_modules',
      'lessons',
      'lesson_progress',
      'assignments',
      'assignment_submissions',
      'question_bank',
      'quizzes',
      'quiz_questions',
      'quiz_attempts',
      'live_sessions',
    ]) {
      expect(sql).toContain(`'${tbl}'`);
    }
    expect(sql).toContain('FORCE ROW LEVEL SECURITY');
    expect(sql).toContain('TO lms_app');
  });
});
