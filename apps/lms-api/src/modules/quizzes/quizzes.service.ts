import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { QuestionType, QuizAttemptStatus } from '@prisma/client';
import type {
  AutosaveQuizAttemptDto,
  CreateQuestionDto,
  CreateQuizDto,
  GradeQuizAttemptDto,
} from '@lms/shared';
import { PrismaService } from '../../prisma/prisma.service';
import { RedisService } from '../../redis/redis.service';

export interface GradeableQuestion {
  questionId: string;
  questionType: QuestionType;
  marks: number;
  correctAnswer: unknown;
}

/**
 * Auto-grades objective questions (MCQ_SINGLE, MCQ_MULTI, TRUE_FALSE) with optional
 * negative marking and detects whether subjective questions still need manual review.
 */
export function gradeObjectiveQuizAttempt(params: {
  questions: GradeableQuestion[];
  answers: Record<string, unknown>;
  negativeMarkingPct: number;
}): { autoScore: number; needsManualGrading: boolean } {
  let autoScore = 0;
  let needsManualGrading = false;

  for (const q of params.questions) {
    if (q.questionType === QuestionType.SHORT_ANSWER || q.questionType === QuestionType.LONG_ESSAY) {
      needsManualGrading = true;
      continue;
    }

    const given = params.answers[q.questionId];
    if (given === undefined || given === null || given === '') {
      continue;
    }

    let isCorrect = false;
    if (q.questionType === QuestionType.MCQ_MULTI) {
      const expectedSet = new Set(Array.isArray(q.correctAnswer) ? q.correctAnswer.map(String) : []);
      const givenSet = new Set(Array.isArray(given) ? given.map(String) : []);
      isCorrect =
        expectedSet.size > 0 &&
        expectedSet.size === givenSet.size &&
        [...expectedSet].every((v) => givenSet.has(v));
    } else {
      isCorrect = String(given).toLowerCase() === String(q.correctAnswer).toLowerCase();
    }

    if (isCorrect) {
      autoScore += q.marks;
    } else if (params.negativeMarkingPct > 0) {
      autoScore -= q.marks * (params.negativeMarkingPct / 100);
    }
  }

  return {
    autoScore: Math.max(0, Number(autoScore.toFixed(2))),
    needsManualGrading,
  };
}

@Injectable()
export class QuizzesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  /** Lists question bank items for the tenant, optionally filtered by subjectId. */
  async listQuestionBank(tenantId: string, subjectId?: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.questionBankItem.findMany({
        where: { tenantId, ...(subjectId ? { subjectId } : {}) },
      }),
    );
  }

  /** Adds a question to the tenant's reusable question bank. */
  async createQuestion(tenantId: string, userId: string, dto: CreateQuestionDto) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.questionBankItem.create({
        data: {
          tenantId,
          subjectId: dto.subjectId,
          createdBy: userId,
          questionType: dto.questionType as QuestionType,
          difficulty: dto.difficulty,
          promptHtml: dto.promptHtml,
          optionsJson: dto.optionsJson,
          correctAnswerJson: dto.correctAnswerJson as object | undefined,
          defaultMarks: dto.defaultMarks,
          tags: dto.tags,
        },
      }),
    );
  }

  /** Creates a timed quiz linked to questions from the question bank. */
  async createQuiz(tenantId: string, courseOfferingId: string, dto: CreateQuizDto) {
    const totalMarks = dto.questionIds.reduce((sum, q) => sum + q.marks, 0);
    return this.prisma.withTenant(tenantId, async (tx) => {
      const quiz = await tx.quiz.create({
        data: {
          tenantId,
          courseOfferingId,
          title: dto.title,
          durationMinutes: dto.durationMinutes,
          startsAt: new Date(dto.startsAt),
          endsAt: new Date(dto.endsAt),
          maxAttempts: dto.maxAttempts,
          shuffleQuestions: dto.shuffleQuestions,
          negativeMarkingPct: dto.negativeMarkingPct,
          publishResultsMode: dto.publishResultsMode,
          totalMarks,
        },
      });

      await tx.quizQuestion.createMany({
        data: dto.questionIds.map((q, index) => ({
          tenantId,
          quizId: quiz.id,
          questionId: q.questionId,
          marks: q.marks,
          sortOrder: index + 1,
        })),
      });

      return quiz;
    });
  }

  /** Starts a timed quiz attempt and caches deadline state in Redis. */
  async startAttempt(tenantId: string, quizId: string, studentId: string) {
    const attempt = await this.prisma.withTenant(tenantId, async (tx) => {
      const quiz = await tx.quiz.findFirst({
        where: { id: quizId, tenantId },
        include: { questions: { include: { question: true }, orderBy: { sortOrder: 'asc' } } },
      });
      if (!quiz) {
        throw new NotFoundException({ code: 'QUIZ_NOT_FOUND', message: 'Quiz not found.' });
      }

      const existingCount = await tx.quizAttempt.count({
        where: { tenantId, quizId, studentId },
      });
      if (existingCount >= quiz.maxAttempts) {
        throw new ForbiddenException({
          code: 'MAX_ATTEMPTS_REACHED',
          message: `Maximum attempts (${quiz.maxAttempts}) reached for this quiz.`,
        });
      }

      const created = await tx.quizAttempt.create({
        data: { tenantId, quizId, studentId },
      });

      return { attempt: created, quiz };
    });

    const expiresAtMs = Date.now() + attempt.quiz.durationMinutes * 60 * 1000;
    await this.redis.setEx(
      `quiz:attempt:${attempt.attempt.id}`,
      attempt.quiz.durationMinutes * 60 + 300,
      JSON.stringify({ expiresAtMs, answersJson: {}, tabSwitches: 0 }),
    );

    return {
      attemptId: attempt.attempt.id,
      durationMinutes: attempt.quiz.durationMinutes,
      expiresAt: new Date(expiresAtMs).toISOString(),
      questions: attempt.quiz.questions.map((qq) => ({
        questionId: qq.questionId,
        questionType: qq.question.questionType,
        promptHtml: qq.question.promptHtml,
        options: qq.question.optionsJson,
        marks: Number(qq.marks),
      })),
    };
  }

  /** Buffers in-progress exam answers and tab-switch counts in Redis + DB. */
  async autosaveAttempt(tenantId: string, attemptId: string, dto: AutosaveQuizAttemptDto) {
    const cachedRaw = await this.redis.get(`quiz:attempt:${attemptId}`);
    if (cachedRaw) {
      const state = JSON.parse(cachedRaw) as { expiresAtMs: number };
      await this.redis.setEx(
        `quiz:attempt:${attemptId}`,
        3600,
        JSON.stringify({ ...state, answersJson: dto.answersJson, tabSwitches: dto.tabSwitches }),
      );
    }

    await this.prisma.withTenant(tenantId, (tx) =>
      tx.quizAttempt.updateMany({
        where: { id: attemptId, tenantId, status: QuizAttemptStatus.IN_PROGRESS },
        data: { answersJson: dto.answersJson as object, tabSwitches: dto.tabSwitches },
      }),
    );

    return { savedAt: new Date().toISOString() };
  }

  /** Submits an attempt and runs objective auto-grading. */
  async submitAttempt(tenantId: string, attemptId: string) {
    const cachedRaw = await this.redis.get(`quiz:attempt:${attemptId}`);
    const cachedAnswers = cachedRaw ? (JSON.parse(cachedRaw).answersJson as Record<string, unknown>) : null;

    return this.prisma.withTenant(tenantId, async (tx) => {
      const attempt = await tx.quizAttempt.findFirst({
        where: { id: attemptId, tenantId },
        include: {
          quiz: { include: { questions: { include: { question: true } } } },
        },
      });
      if (!attempt) {
        throw new NotFoundException({ code: 'ATTEMPT_NOT_FOUND', message: 'Quiz attempt not found.' });
      }

      const answers = cachedAnswers ?? (attempt.answersJson as Record<string, unknown>);
      const { autoScore, needsManualGrading } = gradeObjectiveQuizAttempt({
        questions: attempt.quiz.questions.map((qq) => ({
          questionId: qq.questionId,
          questionType: qq.question.questionType,
          marks: Number(qq.marks),
          correctAnswer: qq.question.correctAnswerJson,
        })),
        answers,
        negativeMarkingPct: Number(attempt.quiz.negativeMarkingPct),
      });

      const status = needsManualGrading ? QuizAttemptStatus.SUBMITTED : QuizAttemptStatus.GRADED;
      const updated = await tx.quizAttempt.update({
        where: { id: attemptId },
        data: {
          answersJson: answers as object,
          submittedAt: new Date(),
          autoScore,
          totalScore: autoScore + Number(attempt.manualScore),
          status,
        },
      });

      return {
        attemptId: updated.id,
        status: updated.status,
        resultsPublished: attempt.quiz.publishResultsMode === 'IMMEDIATE',
        ...(attempt.quiz.publishResultsMode === 'IMMEDIATE'
          ? { totalScore: Number(updated.totalScore) }
          : {}),
      };
    });
  }

  /** Adds manual score for subjective short/long answers. */
  async gradeSubjective(tenantId: string, attemptId: string, dto: GradeQuizAttemptDto) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const attempt = await tx.quizAttempt.findFirstOrThrow({ where: { id: attemptId, tenantId } });
      const totalScore = Number(attempt.autoScore) + dto.manualScore;
      return tx.quizAttempt.update({
        where: { id: attemptId },
        data: {
          manualScore: dto.manualScore,
          totalScore,
          status: QuizAttemptStatus.GRADED,
        },
      });
    });
  }
}
