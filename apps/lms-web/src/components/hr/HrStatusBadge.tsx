'use client';

import React from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  TrendingDown,
  XCircle,
} from 'lucide-react';
import type { AtRiskTrigger } from '@lms/shared';

export function HrStatusBadge({ status, label }: { status: string; label?: string }) {
  const s = status.toUpperCase();
  const display = label ?? status;

  if (s === 'ACTIVE' || s === 'APPROVED' || s === 'PAID' || s === 'RELEASED' || s === 'READY' || s === 'COMPLETED' || s === 'SYNCED') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300 whitespace-nowrap">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        <span>{display}</span>
      </span>
    );
  }

  if (s === 'ON_LEAVE') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 text-xs font-medium text-amber-700 dark:text-amber-300 whitespace-nowrap">
        <Calendar className="h-3.5 w-3.5 shrink-0" />
        <span>{display}</span>
      </span>
    );
  }

  if (s === 'GENERATING' || s === 'QUEUED') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 px-2.5 py-1 text-xs font-medium text-blue-700 dark:text-blue-300 whitespace-nowrap">
        <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
        <span>{display}</span>
      </span>
    );
  }

  if (s === 'REJECTED' || s === 'FAILED' || s === 'INACTIVE') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-950/40 px-2.5 py-1 text-xs font-medium text-rose-700 dark:text-rose-300 whitespace-nowrap">
        <XCircle className="h-3.5 w-3.5 shrink-0" />
        <span>{display}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 text-xs font-medium text-amber-700 dark:text-amber-300 whitespace-nowrap">
      <Clock className="h-3.5 w-3.5 shrink-0" />
      <span>{display}</span>
    </span>
  );
}

export function AtRiskTriggerBadge({ trigger }: { trigger: AtRiskTrigger }) {
  if (trigger.code === 'FAILING_SUBJECTS') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-950/50 px-2.5 py-1 text-xs font-medium text-rose-700 dark:text-rose-300 whitespace-nowrap">
        <TrendingDown className="h-3.5 w-3.5 shrink-0" />
        <span>{trigger.label}</span>
      </span>
    );
  }

  if (trigger.code === 'OVERDUE_FEES') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-950/50 px-2.5 py-1 text-xs font-medium text-amber-700 dark:text-amber-300 whitespace-nowrap">
        <Clock className="h-3.5 w-3.5 shrink-0" />
        <span>{trigger.label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-950/50 px-2.5 py-1 text-xs font-medium text-amber-700 dark:text-amber-300 whitespace-nowrap">
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
      <span>{trigger.label}</span>
    </span>
  );
}
