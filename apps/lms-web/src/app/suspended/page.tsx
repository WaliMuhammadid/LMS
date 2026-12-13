import React from 'react';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';

export default function SuspendedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-canvas px-4">
      <div className="max-w-md w-full rounded-xl border border-border bg-surface p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-semibold text-ink">Institution Access Paused</h1>
        <p className="mt-2 text-sm text-muted">
          This institution&apos;s subscription is currently suspended. No data has been lost.
          Administrators can restore access immediately from the Billing Portal.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-primary px-5 min-h-[44px] text-sm font-medium text-white hover:bg-primary-hover"
        >
          Return to Sign In
        </Link>
      </div>
    </div>
  );
}
