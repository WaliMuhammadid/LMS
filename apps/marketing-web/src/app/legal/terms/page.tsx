import React from 'react';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';

export default function TermsOfServicePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 space-y-6">
        <div className="rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-sm font-medium text-amber-900 dark:text-amber-200">
          Draft — review with a lawyer before launch.
        </div>
        <h1 className="text-3xl font-bold text-ink">Terms of Service</h1>
        <p className="text-sm text-muted">
          Institutions subscribe to IlmCloud LMS under the selected plan limits (maximum students, teachers, storage, and enabled optional modules).
        </p>
        <p className="text-sm text-muted">
          After a free trial ends without payment, the portal enters a 7-day grace period before suspension. Suspended portals retain data for export during the retention window.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
