import React from 'react';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 space-y-6">
        <div className="rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-sm font-medium text-amber-900 dark:text-amber-200">
          Draft — review with a lawyer before launch.
        </div>
        <h1 className="text-3xl font-bold text-ink">Privacy Policy</h1>
        <p className="text-sm text-muted">
          IlmCloud LMS separates institution billing records (`billing_db`) from academic and student records (`lms_db`). We never store or share LMS user passwords on the billing website.
        </p>
        <p className="text-sm text-muted">
          Each subscribing school or college owns its student, guardian, staff, and financial data, which is isolated per tenant and backed up with AES-256-GCM encryption.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
