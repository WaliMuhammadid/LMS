'use client';

import React, { useState } from 'react';
import { ShieldAlert, X } from 'lucide-react';

interface ConfirmBillingActionDialogProps {
  open: boolean;
  title: string;
  description: string;
  targetSummary: string;
  confirmLabel: string;
  destructive?: boolean;
  requireReason?: boolean;
  extraCheckboxLabel?: string;
  onCancel: () => void;
  onConfirm: (reason: string, extraChecked: boolean) => void;
}

export function ConfirmBillingActionDialog({
  open,
  title,
  description,
  targetSummary,
  confirmLabel,
  destructive = false,
  requireReason = true,
  extraCheckboxLabel,
  onCancel,
  onConfirm,
}: ConfirmBillingActionDialogProps) {
  const [reason, setReason] = useState('');
  const [extraChecked, setExtraChecked] = useState(false);

  if (!open) return null;

  const canConfirm = !requireReason || reason.trim().length >= 3;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
    >
      <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                destructive
                  ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300'
                  : 'bg-primary/10 text-primary'
              }`}
            >
              <ShieldAlert className="h-5 w-5" />
            </div>
            <h2 className="text-base font-semibold text-ink">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted hover:bg-subtle hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm text-muted">{description}</p>
        <div className="mt-3 rounded-lg border border-border bg-canvas px-3 py-2 text-sm font-medium text-ink">
          {targetSummary}
        </div>

        {extraCheckboxLabel && (
          <label className="mt-4 flex items-start gap-2.5 rounded-lg border border-border bg-canvas p-3 text-xs text-ink cursor-pointer">
            <input
              type="checkbox"
              checked={extraChecked}
              onChange={(e) => setExtraChecked(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-primary"
            />
            <span>{extraCheckboxLabel}</span>
          </label>
        )}

        {requireReason && (
          <div className="mt-4">
            <label className="block text-xs font-medium text-muted mb-1.5">
              Audit Reason (Required)
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={2}
              placeholder="Enter audit reason..."
              className="w-full rounded-lg border border-border bg-canvas px-3 py-2 text-sm text-ink"
            />
          </div>
        )}

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink hover:bg-subtle"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!canConfirm}
            onClick={() => {
              onConfirm(reason.trim(), extraChecked);
              setReason('');
              setExtraChecked(false);
            }}
            className={`min-h-[44px] rounded-lg px-4 text-sm font-medium text-white disabled:opacity-50 ${
              destructive ? 'bg-rose-600 hover:bg-rose-700' : 'bg-primary hover:bg-primary-hover'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
