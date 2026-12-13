import { z } from 'zod';

export const createModuleSchema = z.object({
  title: z.string().min(2).max(150),
  sortOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().optional().default(false),
});

export const createLessonSchema = z.object({
  title: z.string().min(2).max(150),
  contentType: z.enum(['TEXT', 'VIDEO', 'FILE', 'LINK']),
  bodyHtml: z.string().optional(),
  mediaUrl: z.string().max(500).optional(),
  fileSizeBytes: z.number().int().nonnegative().optional().default(0),
  durationSec: z.number().int().nonnegative().optional().default(0),
  sortOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().optional().default(false),
});

export const createAssignmentSchema = z.object({
  title: z.string().min(2).max(150),
  instructionsHtml: z.string().min(1),
  maxScore: z.number().positive().max(1000).default(100),
  weightPercent: z.number().min(0).max(100).default(20),
  dueAt: z.string().datetime(),
  cutoffAt: z.string().datetime().optional().nullable(),
  latePolicy: z.enum(['NO_LATE', 'PENALTY_PER_DAY', 'ALLOW_WITH_TAG']).default('ALLOW_WITH_TAG'),
  latePenaltyPct: z.number().min(0).max(100).default(0),
  allowResubmit: z.boolean().optional().default(true),
  rubricJson: z.array(z.object({ criterion: z.string(), maxPoints: z.number().positive() })).optional().default([]),
  isPublished: z.boolean().optional().default(true),
});

export const submitAssignmentSchema = z.object({
  textBody: z.string().optional(),
  filesJson: z.array(z.object({ name: z.string(), url: z.string(), sizeBytes: z.number().int().nonnegative() })).optional().default([]),
});

export const gradeSubmissionSchema = z.object({
  score: z.number().min(0).max(1000),
  feedbackHtml: z.string().optional(),
  rubricScoresJson: z.record(z.string(), z.number().min(0)).optional(),
  requestResubmission: z.boolean().optional().default(false),
});

export const createQuestionSchema = z.object({
  subjectId: z.string().uuid(),
  questionType: z.enum(['MCQ_SINGLE', 'MCQ_MULTI', 'TRUE_FALSE', 'SHORT_ANSWER', 'LONG_ESSAY']),
  difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']).default('MEDIUM'),
  promptHtml: z.string().min(2),
  optionsJson: z.array(z.object({ id: z.string(), text: z.string() })).optional().default([]),
  correctAnswerJson: z.unknown().optional(),
  defaultMarks: z.number().positive().max(100).default(1),
  tags: z.array(z.string()).optional().default([]),
});

export const createQuizSchema = z.object({
  title: z.string().min(2).max(150),
  durationMinutes: z.number().int().min(1).max(300).default(30),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime(),
  maxAttempts: z.number().int().min(1).max(10).default(1),
  shuffleQuestions: z.boolean().optional().default(false),
  negativeMarkingPct: z.number().min(0).max(100).default(0),
  publishResultsMode: z.enum(['IMMEDIATE', 'MANUAL']).default('MANUAL'),
  questionIds: z.array(z.object({ questionId: z.string().uuid(), marks: z.number().positive() })).min(1),
});

export const autosaveQuizAttemptSchema = z.object({
  answersJson: z.record(z.string(), z.unknown()),
  tabSwitches: z.number().int().min(0).optional().default(0),
});

export const gradeQuizAttemptSchema = z.object({
  manualScore: z.number().min(0).max(1000),
});

export const createLiveSessionSchema = z.object({
  title: z.string().min(2).max(150),
  provider: z.enum(['ZOOM', 'GOOGLE_MEET', 'JITSI']).default('JITSI'),
  joinUrl: z.string().url(),
  hostUrl: z.string().url().optional(),
  startsAt: z.string().datetime(),
  durationMin: z.number().int().min(5).max(360).default(45),
});

export const attachRecordingSchema = z.object({
  recordingUrl: z.string().url(),
});

export type CreateModuleDto = z.infer<typeof createModuleSchema>;
export type CreateLessonDto = z.infer<typeof createLessonSchema>;
export type CreateAssignmentDto = z.infer<typeof createAssignmentSchema>;
export type SubmitAssignmentDto = z.infer<typeof submitAssignmentSchema>;
export type GradeSubmissionDto = z.infer<typeof gradeSubmissionSchema>;
export type CreateQuestionDto = z.infer<typeof createQuestionSchema>;
export type CreateQuizDto = z.infer<typeof createQuizSchema>;
export type AutosaveQuizAttemptDto = z.infer<typeof autosaveQuizAttemptSchema>;
export type GradeQuizAttemptDto = z.infer<typeof gradeQuizAttemptSchema>;
export type CreateLiveSessionDto = z.infer<typeof createLiveSessionSchema>;
export type AttachRecordingDto = z.infer<typeof attachRecordingSchema>;
