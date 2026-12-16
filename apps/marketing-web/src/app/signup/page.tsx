'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle2, Lock } from 'lucide-react';
import { formatPaisaAsPkr } from '@lms/shared';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { BILLING_API_URL, type BillingPlanDto, useSite } from '@/lib/site-context';

function SignupFormContent() {
  const { locale } = useSite();
  const isUr = locale === 'ur';
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialPlan = searchParams.get('plan') ?? 'GROWTH';
  const initialCycle = searchParams.get('cycle') === 'ANNUAL' ? 'ANNUAL' : 'MONTHLY';
  const initialTrial = searchParams.get('trial') !== '0';

  const [plans, setPlans] = useState<BillingPlanDto[]>([]);
  const [planCode, setPlanCode] = useState(initialPlan);
  const [billingCycle, setBillingCycle] = useState<'MONTHLY' | 'ANNUAL'>(initialCycle);
  const [startTrial, setStartTrial] = useState(initialTrial);
  const [institutionName, setInstitutionName] = useState('');
  const [slug, setSlug] = useState('');
  const [academicMode, setAcademicMode] = useState<'K12_SCHOOL' | 'COLLEGE_UNIVERSITY' | 'HYBRID'>('K12_SCHOOL');
  const [adminFullName, setAdminFullName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPhone, setAdminPhone] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`${BILLING_API_URL}/api/v1/plans`)
      .then((r) => r.json())
      .then((json: { data?: BillingPlanDto[] }) => {
        if (json.data) setPlans(json.data.filter((p) => !p.isCustomPricing));
      })
      .catch(() => undefined);
  }, []);

  const selectedPlan = plans.find((p) => p.code === planCode);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedTerms) {
      setError('You must agree to the Terms of Service, Privacy Policy, and Refund Policy.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`${BILLING_API_URL}/api/v1/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planCode,
          billingCycle,
          startTrial,
          institutionName,
          slug: slug.toLowerCase(),
          academicMode,
          defaultLocale: locale,
          adminFullName,
          adminEmail,
          ...(adminPhone.trim() ? { adminPhone: adminPhone.trim() } : {}),
          acceptedTerms: true,
        }),
      });
      const json = (await res.json()) as {
        success: boolean;
        code?: string;
        data?: { subscriptionId: string; payment?: { id: string; referenceNo: string; amountPaisa: number } };
      };
      if (!res.ok || !json.success || !json.data) {
        setError(json.code ?? 'Could not complete signup.');
        return;
      }

      if (startTrial) {
        router.push(`/checkout/status?subscriptionId=${json.data.subscriptionId}`);
      } else {
        const pay = json.data.payment;
        router.push(
          `/checkout?subscriptionId=${json.data.subscriptionId}&paymentId=${pay?.id ?? ''}&ref=${pay?.referenceNo ?? ''}&amount=${pay?.amountPaisa ?? 0}`,
        );
      }
    } catch {
      setError('Could not connect to Billing API.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-border bg-surface p-6 lg:col-span-7"
        >
          <h1 className="text-2xl font-bold text-ink">
            {isUr ? 'اپنا تعلیمی پورٹل بنائیں' : 'Create Your Institution Portal'}
          </h1>

          {error && (
            <div className="rounded-lg border border-rose-300 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 text-sm text-rose-800 dark:text-rose-200">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">
                {isUr ? 'ادارے کا نام' : 'Institution / School Name'}
              </label>
              <input
                required
                value={institutionName}
                onChange={(e) => {
                  setInstitutionName(e.target.value);
                  if (!slug) {
                    setSlug(
                      e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/^-|-$/g, ''),
                    );
                  }
                }}
                placeholder="Crescent Grammar School"
                className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">
                {isUr ? 'ادارے کی قسم' : 'Institution Type'}
              </label>
              <select
                value={academicMode}
                onChange={(e) =>
                  setAcademicMode(e.target.value as 'K12_SCHOOL' | 'COLLEGE_UNIVERSITY' | 'HYBRID')
                }
                className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
              >
                <option value="K12_SCHOOL">K-12 School</option>
                <option value="COLLEGE_UNIVERSITY">College / University</option>
                <option value="HYBRID">Hybrid Campus</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-muted mb-1">
              {isUr ? 'پورٹل لنک' : 'Preferred Portal Link'}
            </label>
            <div className="flex items-center rounded-lg border border-border bg-canvas overflow-hidden">
              <input
                required
                pattern="[a-z0-9-]{3,50}"
                value={slug}
                onChange={(e) => setSlug(e.target.value.toLowerCase())}
                placeholder="crescent-grammar"
                className="min-h-[44px] flex-1 bg-transparent px-3 text-sm text-ink focus:outline-none"
              />
              <span className="border-s border-border bg-subtle px-3 py-2.5 text-xs text-muted">
                .ilmcloud.pk
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">
                {isUr ? 'ایڈمن کا پورا نام' : 'Institution Admin Full Name'}
              </label>
              <input
                required
                value={adminFullName}
                onChange={(e) => setAdminFullName(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">
                {isUr ? 'ایڈمن ای میل' : 'Admin Email Address'}
              </label>
              <input
                required
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">
                {isUr ? 'موبائل / واٹس ایپ' : 'Admin Mobile / WhatsApp'}
              </label>
              <input
                value={adminPhone}
                onChange={(e) => setAdminPhone(e.target.value)}
                placeholder="+92 300 1234567"
                className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">
                {isUr ? 'پلان' : 'Selected Plan'}
              </label>
              <select
                value={planCode}
                onChange={(e) => setPlanCode(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
              >
                {plans.length > 0 ? (
                  plans.map((p) => (
                    <option key={p.code} value={p.code}>
                      {p.name} ({formatPaisaAsPkr(p.monthlyPricePaisa)}/mo)
                    </option>
                  ))
                ) : (
                  <option value={planCode}>{planCode}</option>
                )}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-border bg-canvas p-3">
            <input
              id="start-trial-toggle"
              type="checkbox"
              checked={startTrial}
              onChange={(e) => setStartTrial(e.target.checked)}
              className="h-4 w-4 accent-primary"
            />
            <label htmlFor="start-trial-toggle" className="text-sm text-ink">
              {isUr
                ? `${selectedPlan?.trialDays ?? 14} دن کا مفت ٹرائل شروع کریں (ابھی ادائیگی کی ضرورت نہیں)`
                : `Start ${selectedPlan?.trialDays ?? 14}-Day Free Trial immediately (no payment today)`}
            </label>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs text-ink">
            <Lock className="h-4 w-4 shrink-0 text-primary mt-0.5" />
            <span>
              {isUr
                ? 'یہاں پاس ورڈ درج کرنے کی ضرورت نہیں — پورٹل بننے کے بعد LMS آپ کے ایڈمن کو محفوظ Set Password لنک ای میل کرے گا۔'
                : 'No password needed here — no LMS passwords are stored on the billing website. Once provisioned, the LMS emails your admin a secure Set Password link.'}
            </span>
          </div>

          <div className="flex items-start gap-3">
            <input
              id="accept-terms"
              type="checkbox"
              required
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-1 h-4 w-4 accent-primary"
            />
            <label htmlFor="accept-terms" className="text-xs text-muted">
              I agree to the{' '}
              <Link href="/legal/terms" className="text-primary underline">
                Terms of Service
              </Link>
              ,{' '}
              <Link href="/legal/privacy" className="text-primary underline">
                Privacy Policy
              </Link>
              , and{' '}
              <Link href="/legal/refund-policy" className="text-primary underline">
                Refund & Cancellation Policy
              </Link>
              .
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="min-h-[44px] w-full rounded-lg bg-primary px-6 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-60"
          >
            {startTrial
              ? isUr
                ? 'مفت ٹرائل شروع کریں اور پورٹل بنائیں'
                : 'Start Free Trial & Provision Portal'
              : isUr
                ? 'چیک آؤٹ پر جائیں'
                : 'Continue to Checkout'}
          </button>
        </form>

        <aside className="space-y-4 rounded-2xl border border-border bg-surface p-6 lg:col-span-5 h-fit">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            {startTrial ? 'Free Trial Summary' : 'Subscription Summary'}
          </p>
          <h2 className="text-xl font-bold text-ink">
            {selectedPlan ? `${selectedPlan.name} Plan` : planCode}
          </h2>
          {selectedPlan && (
            <>
              <p className="text-sm text-muted">
                {formatPaisaAsPkr(
                  billingCycle === 'ANNUAL'
                    ? selectedPlan.annualPricePaisa
                    : selectedPlan.monthlyPricePaisa,
                )}{' '}
                / {billingCycle === 'ANNUAL' ? 'year' : 'month'}
              </p>
              <ul className="space-y-2 border-t border-border pt-4 text-sm text-ink">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>Up to {selectedPlan.maxStudents.toLocaleString()} Students</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>Up to {selectedPlan.maxTeachers.toLocaleString()} Teachers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>{selectedPlan.trialDays}-Day Free Trial</span>
                </li>
              </ul>
            </>
          )}
          {startTrial && (
            <div className="rounded-lg border border-border bg-canvas p-3 text-xs text-muted">
              What happens when your trial ends: After {selectedPlan?.trialDays ?? 14} days, pick a payment method in your Billing Portal to stay active, or your institution enters a 7-day grace period before suspension.
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader hidePrimaryCta />
      <Suspense fallback={<div className="p-12 text-center text-sm text-muted">Loading...</div>}>
        <SignupFormContent />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
