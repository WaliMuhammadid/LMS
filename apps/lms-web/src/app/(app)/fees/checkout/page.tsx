'use client';

import React, { useState } from 'react';
import { CreditCard, Download, Lock, Smartphone, UploadCloud, Wallet } from 'lucide-react';
import { formatPaisaAsPkr, sumPaisa } from '@lms/shared';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DEMO_FEE_LINE_ITEMS } from '@/data/demo-milestone5a';
import { useI18n } from '@/lib/i18n-context';

type CheckoutMethod = 'PAYFAST' | 'JAZZCASH' | 'EASYPAISA' | 'BANK_CHALLAN';

export default function ParentFeeCheckoutPage() {
  const { dict, locale, format } = useI18n();
  const [method, setMethod] = useState<CheckoutMethod>('PAYFAST');
  const [notice, setNotice] = useState<string | null>(null);

  const totalPaisa = sumPaisa(DEMO_FEE_LINE_ITEMS.map((i) => i.amountPaisa));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.fees} / INV-2026-0412
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-ink">{dict.fees.checkoutTitle}</h1>
            <Badge tone="primary">{dict.fees.sandboxBadge}</Badge>
          </div>
        </div>

        <Button
          type="button"
          variant="secondary"
          onClick={() => setNotice('Printable Bank Challan PDF ready (/api/v1/fees/invoices/inv-1/challan-pdf).')}
        >
          <Download className="h-4 w-4" />
          <span>{dict.fees.downloadChallanPdf}</span>
        </Button>
      </div>

      {notice ? (
        <p className="rounded-lg bg-green-50 dark:bg-green-500/15 px-4 py-2.5 text-sm text-green-700 dark:text-green-300">
          {notice}
        </p>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-xl border border-border bg-surface p-6 space-y-4">
          <h2 className="text-base font-semibold text-ink">{dict.fees.chooseMethod}</h2>

          <div className="space-y-3">
            {(
              [
                ['PAYFAST', 'PayFast (Cards / Bank Transfer)', 'Visa, Mastercard, UnionPay, or 1Link', CreditCard],
                ['JAZZCASH', 'JazzCash Mobile Account', 'Instant mobile wallet via MPIN (Sandbox)', Smartphone],
                ['EASYPAISA', 'EasyPaisa Mobile Account', 'Pay directly from EasyPaisa app (Sandbox)', Wallet],
                ['BANK_CHALLAN', 'Upload Paid Bank Challan Slip', 'Upload stamped HBL/Meezan receipt for verification', UploadCloud],
              ] as const
            ).map(([key, title, desc, Icon]) => {
              const selected = method === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setMethod(key)}
                  className={`w-full rounded-xl border p-4 text-start flex items-center justify-between gap-4 transition-colors ${
                    selected ? 'border-2 border-primary bg-primary/5' : 'border-border bg-canvas hover:bg-subtle/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface border border-border text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink">{title}</p>
                      <p className="text-xs text-muted">{desc}</p>
                    </div>
                  </div>
                  <span
                    className={`h-4 w-4 rounded-full border-2 ${
                      selected ? 'border-primary bg-primary' : 'border-border'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <aside className="lg:col-span-5 rounded-xl border border-border bg-surface p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="text-base font-semibold text-ink">{dict.fees.invoiceSummary}</h2>
            <span className="text-xs font-mono text-muted">INV-2026-0412</span>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">{dict.fees.studentLabel}</span>
              <span className="font-semibold text-ink">Ali Raza (Grade 10-A)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Due Date</span>
              <span className="text-ink">Nov 10, 2026</span>
            </div>
          </div>

          <div className="space-y-2 border-t border-border pt-3 text-sm">
            {DEMO_FEE_LINE_ITEMS.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span className="text-muted">{locale === 'ur' ? item.titleUr : item.title}</span>
                <span className="font-mono text-ink">{formatPaisaAsPkr(item.amountPaisa)}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-ink">Total Payable</span>
            <span className="text-xl font-bold font-mono text-primary">{formatPaisaAsPkr(totalPaisa)}</span>
          </div>

          <Button
            type="button"
            fullWidth
            onClick={() =>
              setNotice(
                method === 'BANK_CHALLAN'
                  ? 'Bank challan submitted! Invoice marked Pending Verification.'
                  : `Sandbox ${method} checkout initiated for ${formatPaisaAsPkr(totalPaisa)}.`,
              )
            }
          >
            <Lock className="h-4 w-4" />
            <span>
              {method === 'BANK_CHALLAN'
                ? dict.fees.submitChallan
                : format(dict.fees.payNow, { amount: formatPaisaAsPkr(totalPaisa) })}
            </span>
          </Button>
        </aside>
      </div>
    </div>
  );
}
