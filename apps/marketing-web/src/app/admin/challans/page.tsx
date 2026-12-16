'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, FileText, RefreshCw } from 'lucide-react';
import { formatPaisaAsPkr } from '@lms/shared';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { PortalStatusBadge } from '@/components/PortalStatusBadge';
import { ConfirmBillingActionDialog } from '@/components/ConfirmBillingActionDialog';

interface PendingChallanItem {
  id: string;
  institutionName: string;
  referenceNo: string;
  challanRefNo: string;
  expectedAmountPaisa: number;
  paidAmountPaisa: number;
  slipUrl: string;
  status: 'PENDING_VERIFICATION' | 'PAID' | 'REJECTED';
}

export default function SuperAdminChallansPage() {
  const [challans, setChallans] = useState<PendingChallanItem[]>([
    {
      id: 'ch-1',
      institutionName: 'Crescent Grammar School',
      referenceNo: 'PAY-2026-0412',
      challanRefNo: 'HBL-9920144',
      expectedAmountPaisa: 2400000,
      paidAmountPaisa: 2400000,
      slipUrl: 'https://r2.example.com/challan-0412.pdf',
      status: 'PENDING_VERIFICATION',
    },
    {
      id: 'ch-2',
      institutionName: 'Margalla Science College',
      referenceNo: 'PAY-2026-0415',
      challanRefNo: 'MBL-4419201',
      expectedAmountPaisa: 4500000,
      paidAmountPaisa: 2500000,
      slipUrl: 'https://r2.example.com/challan-0415.pdf',
      status: 'PENDING_VERIFICATION',
    },
  ]);

  const [reviewTarget, setReviewTarget] = useState<{
    item: PendingChallanItem;
    decision: 'APPROVED' | 'REJECTED';
  } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader hidePrimaryCta />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 lg:flex-row">
        <aside className="w-full shrink-0 space-y-1 rounded-xl border border-border bg-surface p-3 lg:w-60 h-fit">
          <Link href="/admin" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted hover:bg-subtle hover:text-ink">
            Overview & Customers
          </Link>
          <Link href="/admin/challans" className="block rounded-lg bg-primary/10 px-3 py-2.5 text-sm font-medium text-primary">
            Challan Queue & Provisioning
          </Link>
          <Link href="/admin/plans" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted hover:bg-subtle hover:text-ink">
            Plan Editor & Limits
          </Link>
        </aside>

        <main className="min-w-0 flex-1 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-2xl font-bold text-ink">Challan Verification & Provisioning Log</h1>
            <button
              type="button"
              onClick={() => setNotice('Processed pending provisioning retries idempotently.')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover whitespace-nowrap"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Process Pending Retries</span>
            </button>
          </div>

          {notice && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
              {notice}
            </div>
          )}

          <div className="space-y-4">
            {challans.map((ch) => {
              const amountMatches = ch.paidAmountPaisa === ch.expectedAmountPaisa;
              return (
                <div key={ch.id} className="rounded-xl border border-border bg-surface p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-base font-semibold text-ink">{ch.institutionName}</h2>
                      <p className="text-xs text-muted">
                        Ref: <span className="font-mono">{ch.referenceNo}</span> • Bank TXN: {ch.challanRefNo}
                      </p>
                    </div>
                    <PortalStatusBadge status={ch.status} />
                  </div>

                  {/* Side-by-side comparison required by Fix #2 */}
                  <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-canvas p-4 sm:grid-cols-4 text-sm">
                    <div>
                      <p className="text-xs text-muted">Uploaded Slip</p>
                      <a
                        href={ch.slipUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-primary underline"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>View Challan Slip</span>
                      </a>
                    </div>
                    <div>
                      <p className="text-xs text-muted">Amount Paid</p>
                      <p className="mt-1 font-semibold text-ink tabular-nums">
                        {formatPaisaAsPkr(ch.paidAmountPaisa)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted">Expected Amount</p>
                      <p className="mt-1 font-semibold text-ink tabular-nums">
                        {formatPaisaAsPkr(ch.expectedAmountPaisa)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted">Payment Reference</p>
                      <p className="mt-1 font-mono text-xs text-ink">{ch.referenceNo}</p>
                    </div>
                  </div>

                  {!amountMatches && ch.status === 'PENDING_VERIFICATION' && (
                    <div className="flex items-center gap-2 rounded-lg border border-rose-300 bg-rose-50 dark:bg-rose-950/30 px-3 py-2 text-xs text-rose-800 dark:text-rose-200">
                      <AlertTriangle className="h-4 w-4 shrink-0" />
                      <span>
                        Amount mismatch: Paid amount does not match expected invoice amount. Approve is disabled until resolved.
                      </span>
                    </div>
                  )}

                  {ch.status === 'PENDING_VERIFICATION' && (
                    <div className="flex flex-wrap justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setReviewTarget({ item: ch, decision: 'REJECTED' })}
                        className="min-h-[40px] rounded-lg border border-rose-300 px-4 text-xs font-medium text-rose-700 dark:text-rose-300"
                      >
                        Reject Challan
                      </button>
                      <button
                        type="button"
                        disabled={!amountMatches}
                        onClick={() => setReviewTarget({ item: ch, decision: 'APPROVED' })}
                        className="min-h-[40px] rounded-lg bg-primary/10 px-4 text-xs font-medium text-primary hover:bg-primary/20 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Approve & Provision
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </main>
      </div>

      <ConfirmBillingActionDialog
        open={reviewTarget !== null}
        title={
          reviewTarget?.decision === 'APPROVED'
            ? 'Confirm Challan Approval & LMS Provisioning'
            : 'Confirm Challan Rejection'
        }
        description="This Super-Admin decision is written to the immutable billing audit log."
        targetSummary={
          reviewTarget
            ? `${reviewTarget.item.institutionName} • ${reviewTarget.item.referenceNo} (${formatPaisaAsPkr(reviewTarget.item.expectedAmountPaisa)})`
            : ''
        }
        confirmLabel={
          reviewTarget?.decision === 'APPROVED' ? 'Approve & Provision' : 'Reject Challan'
        }
        destructive={reviewTarget?.decision === 'REJECTED'}
        onCancel={() => setReviewTarget(null)}
        onConfirm={(reason) => {
          if (!reviewTarget) return;
          setChallans((prev) =>
            prev.map((c) =>
              c.id === reviewTarget.item.id
                ? { ...c, status: reviewTarget.decision === 'APPROVED' ? 'PAID' : 'REJECTED' }
                : c,
            ),
          );
          setNotice(
            `Challan ${reviewTarget.item.referenceNo} ${reviewTarget.decision.toLowerCase()} — audit logged ("${reason}").`,
          );
          setReviewTarget(null);
        }}
      />

      <SiteFooter />
    </div>
  );
}
