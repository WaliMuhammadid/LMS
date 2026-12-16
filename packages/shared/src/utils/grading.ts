import type { GradingScaleBandDto } from '../schemas/gradebook.schema';

export const DEFAULT_GRADING_BANDS: GradingScaleBandDto[] = [
  { letterGrade: 'A+', minPercentage: 90, maxPercentage: 100, gradePoint: 4.0, statusLabel: 'DISTINCTION', remark: 'Outstanding performance' },
  { letterGrade: 'A', minPercentage: 85, maxPercentage: 89.99, gradePoint: 3.8, statusLabel: 'DISTINCTION', remark: 'Excellent mastery' },
  { letterGrade: 'A-', minPercentage: 80, maxPercentage: 84.99, gradePoint: 3.6, statusLabel: 'HONORS', remark: 'Very good work' },
  { letterGrade: 'B+', minPercentage: 75, maxPercentage: 79.99, gradePoint: 3.3, statusLabel: 'HONORS', remark: 'Strong understanding' },
  { letterGrade: 'B', minPercentage: 70, maxPercentage: 74.99, gradePoint: 3.0, statusLabel: 'PASS', remark: 'Consistent progress' },
  { letterGrade: 'C', minPercentage: 60, maxPercentage: 69.99, gradePoint: 2.3, statusLabel: 'PASS', remark: 'Meets expectations' },
  { letterGrade: 'D', minPercentage: 50, maxPercentage: 59.99, gradePoint: 1.5, statusLabel: 'NEEDS_IMPROVEMENT', remark: 'Requires extra practice' },
  { letterGrade: 'F', minPercentage: 0, maxPercentage: 49.99, gradePoint: 0.0, statusLabel: 'FAIL', remark: 'Below passing threshold' },
];

/**
 * Resolves letter grade, GPA grade points, and accessible status label for a percentage.
 */
export function resolveGradeBand(
  percentage: number,
  bands: GradingScaleBandDto[] = DEFAULT_GRADING_BANDS,
): GradingScaleBandDto {
  const clamped = Math.max(0, Math.min(100, Number(percentage.toFixed(2))));
  const sorted = [...bands].sort((a, b) => b.minPercentage - a.minPercentage);
  for (const band of sorted) {
    if (clamped >= band.minPercentage && clamped <= band.maxPercentage + 0.001) {
      return band;
    }
  }
  return sorted[sorted.length - 1] ?? DEFAULT_GRADING_BANDS[DEFAULT_GRADING_BANDS.length - 1];
}

export interface WeightedScoreComponent {
  score: number;
  maxScore: number;
  weightPercent: number;
}

/**
 * Computes weighted percentage (0-100) from graded assessment components.
 */
export function computeWeightedPercentage(components: WeightedScoreComponent[]): number {
  const totalWeight = components.reduce((sum, c) => sum + c.weightPercent, 0);
  if (totalWeight <= 0) return 0;

  const earnedWeighted = components.reduce((sum, c) => {
    const ratio = c.maxScore > 0 ? Math.max(0, Math.min(1, c.score / c.maxScore)) : 0;
    return sum + ratio * c.weightPercent;
  }, 0);

  return Number(((earnedWeighted / totalWeight) * 100).toFixed(2));
}
