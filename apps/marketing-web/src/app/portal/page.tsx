'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Download, RefreshCw, Upload } from 'lucide-react';
import { formatPaisaAsPkr } from '@lms/shared';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { useSite } from '@/lib/site-context';
import { PortalStatusBadge } from '@/components/PortalStatusBadge';
import { ConfirmBillingActionDialog } from '@/components/ConfirmBillingActionDialog';

export default function CustomerBillingPortalPage() {
  const { locale } = useSite();
  const isUr = locale === 'ur';

  const [planName, setPlanName] = useState('Growth Plan');
  const [pricePaisa, setPricePaisa] = useState(2400000);
  const [status, setStatus] = useState<'ACTIVE' | 'CANCELLED'>('ACTIVE');
  const [cancelScheduled, setCancelScheduled] = useState(false);
  const [confirmCancelOpen, setConfirmCancelOpen] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const invoices = [
    {
      id: 'inv-1',
      ref: 'PAY-2026-0412',
      period: '2026-11-01 to 2026-11-30',
      amountPaisa: pricePaisa,
      method: 'Bank Challan (HBL)',
      status: 'PENDING_VERIFICATION',
    },
    {
      id: 'inv-2',
      ref: 'PAY-2026-0301',
      period: '2026-10-01 to 2026-10-31',
      amountPaisa: pricePaisa,
      method: 'PayFast',
      status: 'PAID',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader hidePrimaryCta />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-ink">
              {isUr ? 'سبسکرپشن اور بلنگ پورٹل' : 'Subscription & Billing Portal'}
            </h1>
            <p className="text-sm text-muted">
              Crescent Grammar School • Live usage synced from LMS daily usage report
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {cancelScheduled || status === 'CANCELLED' ? (
              <button
                type="button"
                onClick={() => {
                  setCancelScheduled(false);
                  setStatus('ACTIVE');
                  setNotice('Subscription reactivated and LMS access confirmed.');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink hover:bg-subtle whitespace-nowrap"
              >
                <RefreshCw className="h-4 w-4" />
                <span>{isUr ? 'دوبارہ فعال کریں' : 'Reactivate Subscription'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmCancelOpen(true)}
                className="min-h-[44px] rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink hover:bg-subtle whitespace-nowrap"
              >
                {isUr ? 'سبسکرپشن منسوخ کریں' : 'Cancel Subscription'}
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowUpgradeModal(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover whitespace-nowrap"
            >
              <ArrowUpRight className="h-4 w-4" />
              <span>{isUr ? 'پلان اپ گریڈ کریں' : 'Upgrade Plan'}</span>
            </button>
          </div>
        </div>

        {notice && (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
            {notice}
          </div>
        )}

        {cancelScheduled && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-sm text-amber-900 dark:text-amber-200">
            Cancellation scheduled for period end. Your data is retained for 90 days for export before deletion, and you can reactivate anytime before then.
          </div>
        )}

        <div className="rounded-2xl border border-border bg-surface p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold text-ink">
                {planName} — {formatPaisaAsPkr(pricePaisa)}/mo
              </h2>
              <PortalStatusBadge
                status={cancelScheduled ? 'GRACE_PERIOD' : status}
                label={
                  cancelScheduled
                    ? isUr
                      ? 'مدت کے اختتام پر منسوخ'
                      : 'Cancels at Period End'
                    : isUr
                      ? 'فعال'
                      : 'Active'
                }
              />
            </div>
            <span className="text-xs text-muted">
              Synced from LMS Daily Usage Webhook
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: isUr ? 'طلبہ' : 'Students', value: '840 / 1,000', pct: 84 },
              { label: isUr ? 'اساتذہ' : 'Teachers', value: '64 / 80', pct: 80 },
              { label: isUr ? 'اسٹوریج' : 'Storage', value: '14.2 GB / 25 GB', pct: 57 },
            ].map((m) => (
              <div key={m.label} className="rounded-xl border border-border bg-canvas p-4">
                <p className="text-xs font-medium text-muted">{m.label}</p>
                <p className="mt-1 text-lg font-semibold text-ink">
                  <span dir="ltr" className="inline-block">
                    {m.value}
                  </span>
                </p>
                <div className="mt-2 h-2 rounded-full bg-subtle overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${m.pct}%` }} />
                </div>
              </div>
            ))}

            <div className="rounded-xl border border-border bg-canvas p-4">
              <p className="text-xs font-medium text-muted">
                {isUr ? 'فعال ماڈیولز' : 'Enabled Modules'}
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">
                {isUr ? 'لائبریری (فعال)' : 'Library (Active)'}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface">
          <div className="border-b border-border px-6 py-4">
            <h2 className="text-base font-semibold text-ink">
              {isUr ? 'بلنگ انوائسز اور چالان' : 'Billing Invoices & Challans'}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-start text-sm">
              <thead className="border-b border-border bg-canvas text-xs uppercase text-muted">
                <tr>
                  <th className="px-4 py-3 text-start">Reference</th>
                  <th className="px-4 py-3 text-start">Billing Period</th>
                  <th className="px-4 py-3 text-start">Amount</th>
                  <th className="px-4 py-3 text-start">Method</th>
                  <th className="px-4 py-3 text-start">Status</th>
                  <th className="px-4 py-3 text-end">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {invoices.map((inv) => (
                  <tr key={inv.id}>
                    <td className="px-4 py-3 font-mono text-ink">{inv.ref}</td>
                    <td className="px-4 py-3 text-muted">{inv.period}</td>
                    <td className="px-4 py-3 font-medium text-ink tabular-nums">
                      {formatPaisaAsPkr(inv.amountPaisa)}
                    </td>
                    <td className="px-4 py-3 text-muted">{inv.method}</td>
                    <td className="px-4 py-3">
                      <PortalStatusBadge
                        status={inv.status}
                        label={
                          inv.status === 'PAID'
                            ? isUr
                              ? 'ادا شدہ'
                              : 'Paid'
                            : isUr
                              ? 'تصدیق کے منتظر'
                              : 'Pending Verification'
                        }
                      />
                    </td>
                    <td className="px-4 py-3 text-end whitespace-nowrap">
                      {inv.status === 'PAID' ? (
                        <button
                          type="button"
                          onClick={() => setNotice(`Downloaded receipt for ${inv.ref}.`)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium text-ink hover:bg-subtle whitespace-nowrap"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>{isUr ? 'رسید ڈاؤن لوڈ کریں' : 'Download Receipt'}</span>
                        </button>
                      ) : (
                        <Link
                          href={`/checkout?ref=${inv.ref}&amount=${inv.amountPaisa}`}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium text-primary hover:bg-primary/5 whitespace-nowrap"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          <span>{isUr ? 'چالان اپ لوڈ کریں' : 'Upload Challan Proof'}</span>
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <ConfirmBillingActionDialog
        open={confirmCancelOpen}
        title="Confirm Subscription Cancellation"
        description="Your cancellation will take effect at the end of the current billing period. Your institution data is kept for 90 days for export before deletion, and you can reactivate anytime until then."
        targetSummary={`${planName} (${formatPaisaAsPkr(pricePaisa)}/mo)`}
        confirmLabel="Schedule Cancellation"
        destructive
        requireReason={false}
        onCancel={() => setConfirmCancelOpen(false)}
        onConfirm={() => {
          setCancelScheduled(true);
          setConfirmCancelOpen(false);
          setNotice('Cancellation scheduled for period end. Data retained for 90 days.');
        }}
      />

      {showUpgradeModal && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 space-y-4 shadow-xl">
            <h2 className="text-lg font-semibold text-ink">Upgrade / Change Plan</h2>
            <div className="space-y-2">
              {[
                { name: 'Starter Plan', price: 1200000 },
                { name: 'Growth Plan', price: 2400000 },
                { name: 'Campus Pro Plan', price: 4500000 },
              ].map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => {
                    setPlanName(p.name);
                    setPricePaisa(p.price);
                    setShowUpgradeModal(false);
                    setNotice(`Switched to ${p.name} and synced entitlements to LMS.`);
                  }}
                  className="flex w-full items-center justify-between rounded-lg border border-border bg-canvas p-3 text-sm hover:border-primary"
                >
                  <span className="font-medium text-ink">{p.name}</span>
                  <span className="text-muted tabular-nums">{formatPaisaAsPkr(p.price)}/mo</span>
                </button>
              ))}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowUpgradeModal(false)}
                className="min-h-[40px] rounded-lg border border-border px-4 text-sm text-ink"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
