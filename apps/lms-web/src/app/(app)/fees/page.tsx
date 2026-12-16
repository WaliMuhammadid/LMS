'use client';

import React from 'react';
import Link from 'next/link';
import { Banknote, CheckCircle2, Clock, CreditCard, FileWarning, TrendingUp, Wallet } from 'lucide-react';
import { formatPaisaAsPkr } from '@lms/shared';
import { FeeStatusBadge } from '@/components/fees/FeeStatusBadge';
import { Badge } from '@/components/ui/Badge';
import { DEMO_CHALLAN_QUEUE, DEMO_RECENT_PAYMENTS } from '@/data/demo-milestone5a';
import { useI18n } from '@/lib/i18n-context';

export default function AccountantDashboardPage() {
  const { dict } = useI18n();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.fees}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.fees.dashboardTitle}</h1>
          <p className="text-sm text-muted">{dict.fees.dashboardSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/fees/checkout"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 min-h-[44px] text-sm font-medium text-ink hover:bg-subtle transition-colors"
          >
            <CreditCard className="h-4 w-4 text-muted" />
            <span>{dict.fees.checkoutTitle}</span>
          </Link>
          <Link
            href="/fees/defaulters"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 min-h-[44px] text-sm font-medium text-ink hover:bg-subtle transition-colors"
          >
            <FileWarning className="h-4 w-4 text-muted" />
            <span>{dict.fees.defaultersReport}</span>
          </Link>
          <Link
            href="/fees/structures"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 min-h-[44px] text-sm font-medium text-white hover:bg-primary-hover transition-colors"
          >
            <span>{dict.fees.generateBulkInvoices}</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-border bg-surface p-5 flex items-start justify-between">
          <div>
            <p className="text-xs text-muted">{dict.fees.collectedThisTerm}</p>
            <p className="mt-2 text-2xl font-bold font-mono text-ink">{formatPaisaAsPkr(482000000)}</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
            <Wallet className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 flex items-start justify-between">
          <div>
            <p className="text-xs text-muted">{dict.fees.pendingDues}</p>
            <p className="mt-2 text-2xl font-bold font-mono text-ink">{formatPaisaAsPkr(64500000)}</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300">
            <Banknote className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 flex items-start justify-between">
          <div>
            <p className="text-xs text-muted">{dict.fees.pendingChallans}</p>
            <p className="mt-2 text-2xl font-bold font-mono text-ink">8</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
            <Clock className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 flex items-start justify-between">
          <div>
            <p className="text-xs text-muted">{dict.fees.collectionRate}</p>
            <p className="mt-2 text-2xl font-bold font-mono text-ink">88.2%</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-300">
            <TrendingUp className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-xl border border-border bg-surface overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <h2 className="text-base font-semibold text-ink">{dict.fees.recentPayments}</h2>
            <Link href="/fees/receipts/RCP-2026-00014" className="text-xs font-medium text-primary hover:underline">
              {dict.fees.receiptTitle}
            </Link>
          </div>

          <div className="overflow-x-auto" data-testid="payments-scroll-container">
            <table className="w-full text-sm text-start">
              <thead className="bg-subtle/60 border-b border-border text-xs font-medium text-muted">
                <tr>
                  <th className="px-4 py-3 text-start whitespace-nowrap">Receipt No</th>
                  <th className="px-4 py-3 text-start whitespace-nowrap">{dict.fees.studentLabel}</th>
                  <th className="px-4 py-3 text-start whitespace-nowrap">Method</th>
                  <th className="px-4 py-3 text-end whitespace-nowrap">{dict.fees.amountLabel}</th>
                  <th className="px-4 py-3 text-end whitespace-nowrap">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {DEMO_RECENT_PAYMENTS.map((row) => (
                  <tr key={row.receiptNo} className="hover:bg-subtle/20">
                    <td className="px-4 py-3 font-mono text-xs font-medium text-primary whitespace-nowrap">
                      <Link href={`/fees/receipts/${row.receiptNo}`} className="hover:underline">
                        {row.receiptNo}
                      </Link>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <p className="font-medium text-ink">{row.studentName}</p>
                      <p className="text-xs text-muted">{row.classLabel}</p>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <Badge tone="neutral">{row.provider}</Badge>
                    </td>
                    <td className="px-4 py-3 text-end font-mono font-semibold text-ink whitespace-nowrap">
                      {formatPaisaAsPkr(row.amountPaisa)}
                    </td>
                    <td className="px-4 py-3 text-end whitespace-nowrap">
                      <FeeStatusBadge status={row.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-border bg-surface overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <h2 className="text-base font-semibold text-ink">{dict.fees.challanQueuePreview}</h2>
            <Link href="/fees/challans" className="text-xs font-medium text-primary hover:underline">
              {dict.fees.reviewQueue}
            </Link>
          </div>
          <div className="divide-y divide-border">
            {DEMO_CHALLAN_QUEUE.map((ch) => (
              <div key={ch.id} className="px-5 py-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-ink">{ch.studentName}</p>
                  <p className="text-xs text-muted">
                    Ref: {ch.referenceNo} • {ch.bankName}
                  </p>
                </div>
                <div className="text-end">
                  <p className="text-sm font-mono font-semibold text-ink">{formatPaisaAsPkr(ch.amountPaisa)}</p>
                  <span className="inline-flex items-center gap-1 text-[11px] text-amber-700 dark:text-amber-300">
                    <CheckCircle2 className="h-3 w-3" /> Pending
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
