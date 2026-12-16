'use client';

import React, { useState } from 'react';
import { formatPaisaAsPkr } from '@lms/shared';
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/lib/i18n-context';

interface ActionReasonDialogProps {
  open: boolean;
  actionTitle: string;
  studentName: string;
  amountPaisa: number;
  onCancel: () => void;
  onConfirm: (reason: string) => void;
}

/**
 * Confirmation dialog for irreversible financial actions (Reject Challan, Waive Fee, Cash Payment).
 * Displays student name, integer-paisa formatted amount, and a required audit reason.
 */
export function ActionReasonDialog({
  open,
  actionTitle,
  studentName,
  amountPaisa,
  onCancel,
  onConfirm,
}: ActionReasonDialogProps) {
  const { dict } = useI18n();
  const [reason, setReason] = useState('');

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="fee-confirm-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
    >
      <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 space-y-4 shadow-lg">
        <div>
          <h2 id="fee-confirm-title" className="text-lg font-semibold text-ink">
            {actionTitle}
          </h2>
          <p className="text-xs text-muted">{dict.fees.confirmTitle}</p>
        </div>

        <div className="rounded-lg border border-border bg-canvas p-3.5 space-y-1.5 text-sm">
          <div className="flex justify-between">
            <span className="text-muted">{dict.fees.studentLabel}:</span>
            <span className="font-semibold text-ink">{studentName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">{dict.fees.amountLabel}:</span>
            <span className="font-mono font-semibold text-ink">{formatPaisaAsPkr(amountPaisa)}</span>
          </div>
        </div>

        <label className="block space-y-1.5 text-sm">
          <span className="font-medium text-ink">{dict.fees.reasonLabel}</span>
          <textarea
            rows={3}
            required
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder={dict.fees.reasonPlaceholder}
            className="w-full rounded-lg border border-border bg-canvas p-3 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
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
            disabled={reason.trim().length < 3}
            onClick={() => {
              const trimmed = reason.trim();
              setReason('');
              onConfirm(trimmed);
            }}
          >
            {dict.fees.confirmProceed}
          </Button>
        </div>
      </div>
    </div>
  );
}
