'use client';

import React from 'react';
import { AlertTriangle, Award, CheckCircle2, Star, XCircle } from 'lucide-react';
import type { GradingScaleBandDto } from '@lms/shared';
import { useI18n } from '@/lib/i18n-context';

type StatusLabel = GradingScaleBandDto['statusLabel'];

const STYLE_MAP: Record<StatusLabel, string> = {
  DISTINCTION: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
  HONORS: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
  PASS: 'bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-300',
  NEEDS_IMPROVEMENT: 'bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  FAIL: 'bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300',
};

/**
 * Renders grade status with both an explicit semantic icon and localized label (never color only).
 */
export function GradeStatusBadge({ statusLabel }: { statusLabel: StatusLabel }) {
  const { dict } = useI18n();

  const labelMap: Record<StatusLabel, string> = {
    DISTINCTION: dict.gradebook.statusDistinction,
    HONORS: dict.gradebook.statusHonors,
    PASS: dict.gradebook.statusPass,
    NEEDS_IMPROVEMENT: dict.gradebook.statusNeedsImprovement,
    FAIL: dict.gradebook.statusFail,
  };

  const Icon =
    statusLabel === 'DISTINCTION'
      ? Award
      : statusLabel === 'HONORS'
        ? Star
        : statusLabel === 'PASS'
          ? CheckCircle2
          : statusLabel === 'NEEDS_IMPROVEMENT'
            ? AlertTriangle
            : XCircle;

  return (
    <span
      data-grade-status={statusLabel}
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${STYLE_MAP[statusLabel]}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{labelMap[statusLabel]}</span>
    </span>
  );
}
