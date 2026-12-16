'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { Download, GraduationCap, Printer, QrCode } from 'lucide-react';
import { formatPaisaAsPkr, sumPaisa } from '@lms/shared';
import { FeeStatusBadge } from '@/components/fees/FeeStatusBadge';
import { Button } from '@/components/ui/Button';
import { DEMO_FEE_LINE_ITEMS } from '@/data/demo-milestone5a';
import { useI18n } from '@/lib/i18n-context';

export default function OfficialFeeReceiptPage() {
  const { id } = useParams<{ id: string }>();
  const { dict, locale } = useI18n();
  const [notice, setNotice] = useState<string | null>(null);
  const totalPaisa = sumPaisa(DEMO_FEE_LINE_ITEMS.map((i) => i.amountPaisa));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.fees} / {id}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.fees.receiptTitle}</h1>
        </div>

        <div className="flex items-center gap-2.5">
          <Button type="button" variant="secondary" onClick={() => setNotice('Print dialog prepared.')}>
            <Printer className="h-4 w-4" />
            <span>{dict.fees.printReceipt}</span>
          </Button>
          <Button type="button" onClick={() => setNotice(`PDF Receipt ready (/api/v1/fees/receipts/${id}/pdf).`)}>
            <Download className="h-4 w-4" />
            <span>{dict.fees.downloadPdfReceipt}</span>
          </Button>
        </div>
      </div>

      {notice ? (
        <p className="rounded-lg bg-blue-50 dark:bg-blue-500/15 px-4 py-2.5 text-sm text-blue-700 dark:text-blue-300">
          {notice}
        </p>
      ) : null}

      <article className="mx-auto max-w-3xl rounded-xl border border-border bg-surface p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-ink">Crescent Grammar School</h2>
              <p className="text-xs text-muted">Main Campus, Gulberg III, Lahore</p>
            </div>
          </div>

          <div className="text-end space-y-1.5">
            <p className="text-sm font-mono font-bold text-ink">{id}</p>
            <FeeStatusBadge status="PAID" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 rounded-xl border border-border bg-canvas p-4 text-sm">
          <div>
            <p className="text-xs text-muted">{dict.fees.studentLabel}</p>
            <p className="font-semibold text-ink">Ali Raza • 10A-018</p>
          </div>
          <div>
            <p className="text-xs text-muted">Guardian</p>
            <p className="font-semibold text-ink">Fatima Raza</p>
          </div>
          <div>
            <p className="text-xs text-muted">Invoice</p>
            <p className="font-mono font-semibold text-ink">INV-2026-0412</p>
          </div>
        </div>

        <table className="w-full text-sm text-start">
          <thead className="border-b border-border text-xs font-medium text-muted">
            <tr>
              <th className="py-2.5 text-start">Fee Description</th>
              <th className="py-2.5 text-end">{dict.fees.amountLabel}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {DEMO_FEE_LINE_ITEMS.map((item) => (
              <tr key={item.id}>
                <td className="py-3 text-ink">{locale === 'ur' ? item.titleUr : item.title}</td>
                <td className="py-3 text-end font-mono text-ink">{formatPaisaAsPkr(item.amountPaisa)}</td>
              </tr>
            ))}
            <tr className="font-bold">
              <td className="py-3 text-ink">Total Paid</td>
              <td className="py-3 text-end font-mono text-primary">{formatPaisaAsPkr(totalPaisa)}</td>
            </tr>
          </tbody>
        </table>

        <div className="flex items-center justify-between pt-4 border-t border-border text-xs text-muted">
          <div className="flex items-center gap-2">
            <QrCode className="h-8 w-8 text-ink" />
            <span className="font-mono">Token: CGS-8914-PF</span>
          </div>
          <span>Authorized Digital Receipt</span>
        </div>
      </article>
    </div>
  );
}
