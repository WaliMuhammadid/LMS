import React from 'react';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';

export default function RefundPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 space-y-6">
        <div className="rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-sm font-medium text-amber-900 dark:text-amber-200">
          Draft — review with a lawyer before launch.
        </div>
        <h1 className="text-3xl font-bold text-ink">Refund & Cancellation Policy</h1>
        <p className="text-sm text-muted">
          You may cancel your subscription at any time during the free trial without any charge. Paid monthly or annual subscriptions may be cancelled prior to the next renewal date to avoid future charges.
        </p>
        <p className="text-sm text-muted">
          If a bank challan payment is rejected or duplicated, contact support with your payment reference number (`PAY-...`) for verification and refund processing.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
