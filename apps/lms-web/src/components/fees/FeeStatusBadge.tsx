'use client';

import React from 'react';
import { AlertTriangle, CheckCircle2, Clock, FileText, RotateCcw, XCircle } from 'lucide-react';
import type { FeeInvoiceStatusValue } from '@lms/shared';
import { useI18n } from '@/lib/i18n-context';

const TONE_MAP: Record<FeeInvoiceStatusValue, string> = {
  PAID: 'bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-300',
  PENDING_VERIFICATION: 'bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  OVERDUE: 'bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300',
  REJECTED: 'bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300',
  PARTIAL: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
  ISSUED: 'bg-subtle text-ink',
  REVERSED: 'bg-subtle text-muted dark:text-slate-200',
};

/**
 * Renders fee invoice/payment status with both an explicit icon and localized text (never color only).
 */
export function FeeStatusBadge({ status }: { status: FeeInvoiceStatusValue }) {
  const { dict } = useI18n();

  const labelMap: Record<FeeInvoiceStatusValue, string> = {
    PAID: dict.fees.statusPaid,
    PENDING_VERIFICATION: dict.fees.statusPendingVerification,
    OVERDUE: dict.fees.statusOverdue,
    REJECTED: dict.fees.statusRejected,
    PARTIAL: dict.fees.statusIssued,
    ISSUED: dict.fees.statusIssued,
    REVERSED: dict.fees.statusReversed,
  };

  const Icon =
    status === 'PAID'
      ? CheckCircle2
      : status === 'PENDING_VERIFICATION'
        ? Clock
        : status === 'OVERDUE'
          ? AlertTriangle
          : status === 'REJECTED'
            ? XCircle
            : status === 'REVERSED'
              ? RotateCcw
              : FileText;

  return (
    <span
      data-fee-status={status}
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${TONE_MAP[status]}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{labelMap[status]}</span>
    </span>
  );
}
