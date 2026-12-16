import { z } from 'zod';

export const gradingScaleBandSchema = z.object({
  letterGrade: z.string().trim().min(1).max(8),
  minPercentage: z.number().min(0).max(100),
  maxPercentage: z.number().min(0).max(100),
  gradePoint: z.number().min(0).max(5),
  statusLabel: z.enum(['DISTINCTION', 'HONORS', 'PASS', 'NEEDS_IMPROVEMENT', 'FAIL']),
  remark: z.string().trim().max(120).optional(),
});

export const createGradingScaleSchema = z.object({
  name: z.string().trim().min(2).max(80),
  scaleType: z.enum(['PERCENTAGE', 'GPA_4', 'GPA_5', 'LETTER']).default('GPA_4'),
  isDefault: z.boolean().default(false),
  bands: z.array(gradingScaleBandSchema).min(1),
});

export const upsertGradebookEntriesSchema = z.object({
  courseOfferingId: z.string().uuid(),
  assessmentKey: z.string().trim().min(1).max(40),
  assessmentTitle: z.string().trim().min(1).max(120),
  weightPercent: z.number().min(0).max(100),
  maxScore: z.number().positive().max(1000),
  entries: z
    .array(
      z.object({
        studentId: z.string().uuid(),
        score: z.number().min(0).max(1000),
        remark: z.string().trim().max(200).optional(),
      }),
    )
    .min(1),
});

export const releaseTermResultsSchema = z.object({
  termId: z.string().uuid(),
  courseOfferingId: z.string().uuid().optional(),
  gradingScaleId: z.string().uuid().optional(),
});

export type GradingScaleBandDto = z.infer<typeof gradingScaleBandSchema>;
export type CreateGradingScaleDto = z.infer<typeof createGradingScaleSchema>;
export type UpsertGradebookEntriesDto = z.infer<typeof upsertGradebookEntriesSchema>;
export type ReleaseTermResultsDto = z.infer<typeof releaseTermResultsSchema>;
