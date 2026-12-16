'use client';

import React from 'react';
import { CheckCheck, CheckCircle2, Clock, Mail, XCircle } from 'lucide-react';
import type { NotificationDeliveryStatusValue } from '@lms/shared';
import { useI18n } from '@/lib/i18n-context';

const STYLE_MAP: Record<NotificationDeliveryStatusValue, string> = {
  SENT: 'bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-300',
  QUEUED: 'bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  FAILED: 'bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300',
  READ: 'bg-subtle text-muted dark:text-slate-200',
  UNREAD: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
};

/**
 * Renders notification delivery or read state with an explicit icon and localized text (never color only).
 */
export function NotificationStatusBadge({ status }: { status: NotificationDeliveryStatusValue }) {
  const { dict } = useI18n();

  const labelMap: Record<NotificationDeliveryStatusValue, string> = {
    SENT: dict.communication.statusSent,
    QUEUED: dict.communication.statusQueued,
    FAILED: dict.communication.statusFailed,
    READ: dict.communication.statusRead,
    UNREAD: dict.communication.statusUnread,
  };

  const Icon =
    status === 'SENT'
      ? CheckCircle2
      : status === 'QUEUED'
        ? Clock
        : status === 'FAILED'
          ? XCircle
          : status === 'READ'
            ? CheckCheck
            : Mail;

  return (
    <span
      data-notif-status={status}
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${STYLE_MAP[status]}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{labelMap[status]}</span>
    </span>
  );
}
