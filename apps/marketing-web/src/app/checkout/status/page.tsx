'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Clock, MailCheck } from 'lucide-react';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { BILLING_API_URL, useSite } from '@/lib/site-context';

interface CheckoutStatusDto {
  id: string;
  status: string;
  trialEndsAt: string | null;
  portalUrl: string | null;
  plan: { code: string; name: string; nameUr: string; trialDays: number };
  customer: { institutionName: string; slug: string; email: string };
  provisioningJob?: { status: string; portalUrl: string | null } | null;
}

function StatusContent() {
  const { locale } = useSite();
  const isUr = locale === 'ur';
  const params = useSearchParams();
  const subscriptionId = params.get('subscriptionId') ?? '';
  const [data, setData] = useState<CheckoutStatusDto | null>(null);

  useEffect(() => {
    if (!subscriptionId) return;
    fetch(`${BILLING_API_URL}/api/v1/checkout/${subscriptionId}/status`)
      .then((r) => r.json())
      .then((json: { data?: CheckoutStatusDto }) => {
        if (json.data) setData(json.data);
      })
      .catch(() => undefined);
  }, [subscriptionId]);

  const isPendingVerification = data?.status === 'PENDING_VERIFICATION';
  const isTrial = data?.status === 'TRIALING';
  const portalUrl = data?.portalUrl ?? data?.provisioningJob?.portalUrl ?? '#';

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 items-center justify-center px-4 py-14">
      <div className="w-full rounded-2xl border border-border bg-surface p-8 text-center shadow-sm space-y-6">
        <div
          className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${
            isPendingVerification
              ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
              : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
          }`}
        >
          {isPendingVerification ? (
            <Clock className="h-6 w-6" />
          ) : (
            <CheckCircle2 className="h-6 w-6" />
          )}
        </div>

        <div>
          <h1 className="text-2xl font-bold text-ink">
            {isPendingVerification
              ? isUr
                ? 'ادائیگی کی تصدیق زیر التواء ہے'
                : 'Payment Proof Submitted — Pending Verification'
              : isUr
                ? 'آپ کا تعلیمی پورٹل تیار ہو گیا ہے!'
                : 'Your Institution Portal Is Ready!'}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {isPendingVerification
              ? 'Our super-admin will verify your bank challan. Your LMS portal will be provisioned immediately once approved.'
              : data?.customer.institutionName
                ? `Provisioned for ${data.customer.institutionName}.`
                : 'Your LMS tenant has been provisioned.'}
          </p>
        </div>

        <div className="space-y-3 text-start">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-canvas px-4 py-3">
            <span className="inline-flex items-center gap-2 text-sm text-ink">
              {isPendingVerification ? (
                <Clock className="h-4 w-4 text-amber-600 shrink-0" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              )}
              <span>
                {isUr
                  ? isPendingVerification
                    ? 'چالان جمع ہو گیا (تصدیق کے منتظر)'
                    : 'ادائیگی / ٹرائل کی تصدیق ہو گئی'
                  : isPendingVerification
                    ? 'Bank challan proof received'
                    : isTrial
                      ? 'Free trial activated'
                      : 'Payment confirmed'}
              </span>
            </span>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary whitespace-nowrap">
              {isPendingVerification
                ? isUr
                  ? 'تصدیق کے منتظر'
                  : 'Pending verification'
                : isUr
                  ? 'مکمل'
                  : 'Completed'}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-canvas px-4 py-3">
            <span className="inline-flex items-center gap-2 text-sm text-ink">
              {isPendingVerification ? (
                <Clock className="h-4 w-4 text-muted shrink-0" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              )}
              <span>{isUr ? 'LMS پورٹل اور ڈیٹا بیس تیار' : 'LMS portal & isolated database provisioned'}</span>
            </span>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary whitespace-nowrap">
              {isPendingVerification
                ? isUr
                  ? 'منظوری کے بعد'
                  : 'Queued'
                : isUr
                  ? 'مکمل'
                  : 'Completed'}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-canvas px-4 py-3">
            <span className="inline-flex items-center gap-2 text-sm text-ink">
              <MailCheck className="h-4 w-4 text-primary shrink-0" />
              <span>
                {isUr
                  ? 'ایڈمن کو پاس ورڈ سیٹ کرنے کی ای میل بھیج دی گئی'
                  : 'Set-password email sent to institution admin'}
              </span>
            </span>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary whitespace-nowrap">
              {isPendingVerification
                ? isUr
                  ? 'منظوری کے بعد'
                  : 'After approval'
                : isUr
                  ? 'بھیج دی گئی'
                  : 'Sent'}
            </span>
          </div>
        </div>

        {isTrial && (
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-start text-xs text-ink">
            <strong>What happens when your trial ends:</strong> Your{' '}
            {data?.plan.trialDays ?? 14}-day free trial runs until{' '}
            {data?.trialEndsAt ? data.trialEndsAt.slice(0, 10) : 'the end of the trial period'}.
            To keep your portal active afterward, complete payment in your Customer Billing Portal;
            otherwise your account enters a 7-day grace period before suspension.
          </div>
        )}

        <div className="flex flex-col items-center gap-3 pt-2">
          {!isPendingVerification ? (
            <a
              href={portalUrl}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-white hover:bg-primary-hover"
            >
              {isUr ? 'LMS پورٹل پر جائیں' : 'Go to LMS Portal'}
            </a>
          ) : (
            <Link
              href="/"
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-white hover:bg-primary-hover"
            >
              {isUr ? 'ہوم پیج پر واپس جائیں' : 'Return to Home'}
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}

export default function CheckoutStatusPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader hidePrimaryCta />
      <Suspense fallback={<div className="p-12 text-center text-sm text-muted">Loading...</div>}>
        <StatusContent />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
