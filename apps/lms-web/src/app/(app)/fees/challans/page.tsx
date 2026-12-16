'use client';

import React, { useState } from 'react';
import { Banknote, CheckCircle2, FileCheck2, XCircle } from 'lucide-react';
import { formatPaisaAsPkr } from '@lms/shared';
import { ActionReasonDialog } from '@/components/fees/ActionReasonDialog';
import { FeeStatusBadge } from '@/components/fees/FeeStatusBadge';
import { Button } from '@/components/ui/Button';
import { DEMO_CHALLAN_QUEUE } from '@/data/demo-milestone5a';
import { useI18n } from '@/lib/i18n-context';

export default function ChallanVerificationQueuePage() {
  const { dict } = useI18n();
  const [queue, setQueue] = useState(DEMO_CHALLAN_QUEUE);
  const [tab, setTab] = useState<'PENDING' | 'VERIFIED' | 'REJECTED'>('PENDING');
  const [selectedId, setSelectedId] = useState(DEMO_CHALLAN_QUEUE[0].id);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [cashOpen, setCashOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const filtered = queue.filter((q) => q.status === tab);
  const selected = filtered.find((q) => q.id === selectedId) ?? filtered[0] ?? queue[0];

  const handleVerify = () => {
    setQueue((prev) => prev.map((q) => (q.id === selected.id ? { ...q, status: 'VERIFIED' } : q)));
    setNotice(`Verified challan ${selected.referenceNo} for ${selected.studentName}. Sequential receipt generated.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.fees} / {dict.fees.challanQueueTitle}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.fees.challanQueueTitle}</h1>
        </div>

        <Button type="button" variant="secondary" onClick={() => setCashOpen(true)}>
          <Banknote className="h-4 w-4" />
          <span>{dict.fees.recordCashPayment}</span>
        </Button>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-border pb-1">
        {(
          [
            ['PENDING', dict.fees.pendingReviewTab],
            ['VERIFIED', dict.fees.verifiedTab],
            ['REJECTED', dict.fees.rejectedTab],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`px-3 py-2.5 text-sm font-medium border-b-2 ${
              tab === key ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {label} ({queue.filter((x) => x.status === key).length})
          </button>
        ))}
      </div>

      {notice ? (
        <p className="rounded-lg bg-green-50 dark:bg-green-500/15 px-4 py-2.5 text-sm text-green-700 dark:text-green-300">
          {notice}
        </p>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-3">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-border bg-surface p-6 text-sm text-muted">
              No challans in this status tab.
            </div>
          ) : (
            filtered.map((item) => {
              const active = item.id === selected.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-start rounded-xl border p-4 transition-colors ${
                    active ? 'border-2 border-primary bg-primary/5' : 'border-border bg-surface hover:bg-subtle/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-ink">{item.studentName}</p>
                    <p className="font-mono text-sm font-bold text-ink">{formatPaisaAsPkr(item.amountPaisa)}</p>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    Roll No: {item.rollNo} • {item.invoiceNo}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {item.bankName} • {item.uploadedAgo}
                  </p>
                </button>
              );
            })
          )}
        </div>

        <div className="lg:col-span-7 rounded-xl border border-border bg-surface p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="text-base font-semibold text-ink">{dict.fees.selectedChallan}</h2>
            <FeeStatusBadge
              status={
                selected.status === 'VERIFIED'
                  ? 'PAID'
                  : selected.status === 'REJECTED'
                    ? 'REJECTED'
                    : 'PENDING_VERIFICATION'
              }
            />
          </div>

          <div className="rounded-xl border border-border bg-canvas p-6 text-center space-y-2">
            <FileCheck2 className="mx-auto h-8 w-8 text-primary" />
            <p className="text-sm font-medium text-ink">HBL / Meezan Bank Stamped Challan Slip</p>
            <p className="text-xs font-mono text-muted">
              {selected.bankName} • UTR: {selected.referenceNo} • Paid {selected.paidDate}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 rounded-xl border border-border bg-canvas p-4 text-sm">
            <div>
              <p className="text-xs text-muted">{dict.fees.studentLabel}</p>
              <p className="font-semibold text-ink">
                {selected.studentName} ({selected.rollNo})
              </p>
            </div>
            <div>
              <p className="text-xs text-muted">{dict.fees.amountLabel}</p>
              <p className="font-mono font-semibold text-ink">{formatPaisaAsPkr(selected.amountPaisa)}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              disabled={selected.status !== 'PENDING'}
              onClick={() => setRejectOpen(true)}
            >
              <XCircle className="h-4 w-4" />
              <span>{dict.fees.rejectChallan}</span>
            </Button>
            <Button type="button" disabled={selected.status !== 'PENDING'} onClick={handleVerify}>
              <CheckCircle2 className="h-4 w-4" />
              <span>{dict.fees.verifyMarkPaid}</span>
            </Button>
          </div>
        </div>
      </div>

      <ActionReasonDialog
        open={rejectOpen}
        actionTitle={dict.fees.rejectChallan}
        studentName={`${selected.studentName} (${selected.rollNo})`}
        amountPaisa={selected.amountPaisa}
        onCancel={() => setRejectOpen(false)}
        onConfirm={(reason) => {
          setQueue((prev) => prev.map((q) => (q.id === selected.id ? { ...q, status: 'REJECTED' } : q)));
          setRejectOpen(false);
          setNotice(`Rejected challan ${selected.referenceNo} for ${selected.studentName}. Reason: "${reason}".`);
        }}
      />

      <ActionReasonDialog
        open={cashOpen}
        actionTitle={dict.fees.recordCashPayment}
        studentName={`${selected.studentName} (${selected.rollNo})`}
        amountPaisa={selected.amountPaisa}
        onCancel={() => setCashOpen(false)}
        onConfirm={(reason) => {
          setQueue((prev) => prev.map((q) => (q.id === selected.id ? { ...q, status: 'VERIFIED' } : q)));
          setCashOpen(false);
          setNotice(`Cash payment recorded for ${selected.studentName} (${formatPaisaAsPkr(selected.amountPaisa)}). Audit: "${reason}".`);
        }}
      />
    </div>
  );
}
