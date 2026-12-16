'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/lib/i18n-context';

interface ReportMessageDialogProps {
  open: boolean;
  targetPreview: string;
  onCancel: () => void;
  onConfirm: (reason: string) => void;
}

/**
 * Safeguarding confirmation dialog for reporting a chat message or thread with an optional reason.
 */
export function ReportMessageDialog({ open, targetPreview, onCancel, onConfirm }: ReportMessageDialogProps) {
  const { dict } = useI18n();
  const [reason, setReason] = useState('');

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-msg-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
    >
      <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 space-y-4 shadow-lg">
        <h2 id="report-msg-title" className="text-lg font-semibold text-ink">
          {dict.communication.reportConfirmTitle}
        </h2>
        <p className="rounded-lg border border-border bg-canvas p-3 text-xs text-muted line-clamp-3">
          {targetPreview}
        </p>

        <label className="block space-y-1.5 text-sm">
          <span className="font-medium text-ink">{dict.communication.reportOptionalReason}</span>
          <textarea
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full rounded-lg border border-border bg-canvas p-3 text-sm text-ink focus:border-primary focus:outline-none"
          />
        </label>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setReason('');
              onCancel();
            }}
          >
            {dict.fees.cancel}
          </Button>
          <Button
            type="button"
            onClick={() => {
              const trimmed = reason.trim();
              setReason('');
              onConfirm(trimmed);
            }}
          >
            {dict.communication.reportConfirmBtn}
          </Button>
        </div>
      </div>
    </div>
  );
}
