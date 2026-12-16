'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { formatPaisaAsPkr } from '@lms/shared';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { BILLING_API_URL, type BillingPlanDto, useSite } from '@/lib/site-context';

export default function PricingPage() {
  const { locale } = useSite();
  const isUr = locale === 'ur';
  const [plans, setPlans] = useState<BillingPlanDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cycle, setCycle] = useState<'MONTHLY' | 'ANNUAL'>('MONTHLY');

  useEffect(() => {
    let active = true;
    fetch(`${BILLING_API_URL}/api/v1/plans`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Failed to load plans');
        const json = (await res.json()) as { data: BillingPlanDto[] };
        if (active) setPlans(json.data);
      })
      .catch(() => {
        if (active) {
          setError(
            isUr
              ? 'پلانز لوڈ نہیں ہو سکے۔ براہ کرم بلنگ API سرور چلائیں۔'
              : 'Unable to load plans from billing_db. Ensure the Billing API is running.',
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isUr]);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>
              {isUr
                ? 'ہر پلان میں مفت ٹرائل شامل ہے'
                : 'Trial length, limits, and prices loaded directly from billing_db'}
            </span>
          </span>
          <h1 className="mt-4 text-3xl font-bold text-ink sm:text-4xl">
            {isUr ? 'ہر کیمپس کے لیے سادہ اور شفاف قیمتیں' : 'Simple, Transparent Pricing for Every Campus'}
          </h1>

          <div className="mt-6 inline-flex rounded-lg border border-border bg-surface p-1">
            <button
              type="button"
              onClick={() => setCycle('MONTHLY')}
              className={`min-h-[40px] rounded-md px-4 text-sm font-medium ${
                cycle === 'MONTHLY' ? 'bg-primary text-white' : 'text-muted hover:text-ink'
              }`}
            >
              {isUr ? 'ماہانہ' : 'Monthly'}
            </button>
            <button
              type="button"
              onClick={() => setCycle('ANNUAL')}
              className={`min-h-[40px] rounded-md px-4 text-sm font-medium ${
                cycle === 'ANNUAL' ? 'bg-primary text-white' : 'text-muted hover:text-ink'
              }`}
            >
              {isUr ? 'سالانہ (15% بچت)' : 'Annual (Save 15%)'}
            </button>
          </div>
        </div>

        {loading && (
          <div className="mt-12 flex items-center justify-center gap-2 text-sm text-muted">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Loading plans from billing database...</span>
          </div>
        )}

        {error && (
          <div className="mx-auto mt-10 max-w-xl rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-950/30 p-4 flex items-center gap-3 text-sm text-amber-900 dark:text-amber-200">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {!loading && !error && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => {
              const pricePaisa =
                cycle === 'ANNUAL' ? Math.round(plan.annualPricePaisa / 12) : plan.monthlyPricePaisa;
              const storageGb = Math.round(plan.maxStorageBytes / 1_000_000_000);
              return (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-2xl border bg-surface p-6 ${
                    plan.isRecommended ? 'border-primary ring-1 ring-primary' : 'border-border'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-lg font-semibold text-ink">
                        {isUr ? plan.nameUr : plan.name}
                      </h2>
                      {plan.isRecommended && (
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                          {isUr ? 'تجویز کردہ' : 'Recommended'}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-xs text-muted">
                      {isUr ? plan.descriptionUr : plan.description}
                    </p>

                    <div className="mt-5">
                      {plan.isCustomPricing ? (
                        <p className="text-2xl font-bold text-ink">
                          {isUr ? 'کسٹم قیمت' : 'Custom Pricing'}
                        </p>
                      ) : (
                        <p className="text-2xl font-bold text-ink tabular-nums">
                          {formatPaisaAsPkr(pricePaisa)}
                          <span className="text-xs font-normal text-muted">/mo</span>
                        </p>
                      )}
                      <p className="mt-1 text-xs text-muted">
                        {plan.trialDays}-day free trial included
                      </p>
                    </div>

                    <ul className="mt-5 space-y-2.5 border-t border-border pt-4 text-xs text-ink">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                        <span>Up to {plan.maxStudents.toLocaleString()} Students</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                        <span>Up to {plan.maxTeachers.toLocaleString()} Teachers</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                        <span>{storageGb} GB Cloud Storage</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                        <span>
                          {plan.enabledModules.length > 0
                            ? `Modules: ${plan.enabledModules.join(', ')}`
                            : 'Core LMS Suite'}
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6">
                    {plan.isCustomPricing ? (
                      <Link
                        href="/#demo"
                        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-border bg-canvas px-4 text-sm font-medium text-ink hover:bg-subtle"
                      >
                        {isUr ? 'سیلز سے رابطہ کریں' : 'Contact Sales'}
                      </Link>
                    ) : (
                      <Link
                        href={`/signup?plan=${plan.code}&cycle=${cycle}&trial=1`}
                        className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-lg px-4 text-sm font-medium ${
                          plan.isRecommended
                            ? 'bg-primary text-white hover:bg-primary-hover'
                            : 'border border-border bg-canvas text-ink hover:bg-subtle'
                        }`}
                      >
                        {isUr ? `${plan.trialDays} دن کا مفت ٹرائل` : `Start ${plan.trialDays}-Day Free Trial`}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
