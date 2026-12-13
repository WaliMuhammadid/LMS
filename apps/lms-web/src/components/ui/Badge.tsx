import React from 'react';

type BadgeTone = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';

const TONE_CLASSES: Record<BadgeTone, string> = {
  primary: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
  success: 'bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-300',
  warning: 'bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  danger: 'bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300',
  neutral: 'bg-subtle text-muted dark:text-slate-200',
};

export function Badge({ tone = 'neutral', children }: { tone?: BadgeTone; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${TONE_CLASSES[tone]}`}>
      {children}
    </span>
  );
}
