'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Save } from 'lucide-react';
import { formatPaisaAsPkr } from '@lms/shared';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { ConfirmBillingActionDialog } from '@/components/ConfirmBillingActionDialog';

interface EditablePlan {
  code: string;
  name: string;
  monthlyPricePaisa: number;
  annualPricePaisa: number;
  maxStudents: number;
  maxTeachers: number;
  trialDays: number;
  activeSubscribers: number;
}

export default function SuperAdminPlansPage() {
  const [plans, setPlans] = useState<EditablePlan[]>([
    { code: 'STARTER', name: 'Starter', monthlyPricePaisa: 1200000, annualPricePaisa: 12240000, maxStudents: 300, maxTeachers: 25, trialDays: 14, activeSubscribers: 18 },
    { code: 'GROWTH', name: 'Growth', monthlyPricePaisa: 2400000, annualPricePaisa: 24480000, maxStudents: 1000, maxTeachers: 80, trialDays: 14, activeSubscribers: 34 },
    { code: 'CAMPUS_PRO', name: 'Campus Pro', monthlyPricePaisa: 4500000, annualPricePaisa: 45900000, maxStudents: 2500, maxTeachers: 200, trialDays: 14, activeSubscribers: 12 },
  ]);
  const [selectedCode, setSelectedCode] = useState('GROWTH');
  const selected = plans.find((p) => p.code === selectedCode) ?? plans[0];

  const [monthlyPricePkr, setMonthlyPricePkr] = useState(String(selected.monthlyPricePaisa / 100));
  const [maxStudents, setMaxStudents] = useState(String(selected.maxStudents));
  const [trialDays, setTrialDays] = useState(String(selected.trialDays));
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const selectPlan = (plan: EditablePlan) => {
    setSelectedCode(plan.code);
    setMonthlyPricePkr(String(plan.monthlyPricePaisa / 100));
    setMaxStudents(String(plan.maxStudents));
    setTrialDays(String(plan.trialDays));
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader hidePrimaryCta />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 lg:flex-row">
        <aside className="w-full shrink-0 space-y-1 rounded-xl border border-border bg-surface p-3 lg:w-60 h-fit">
          <Link href="/admin" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted hover:bg-subtle hover:text-ink">
            Overview & Customers
          </Link>
          <Link href="/admin/challans" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted hover:bg-subtle hover:text-ink">
            Challan Queue & Provisioning
          </Link>
          <Link href="/admin/plans" className="block rounded-lg bg-primary/10 px-3 py-2.5 text-sm font-medium text-primary">
            Plan Editor & Limits
          </Link>
        </aside>

        <main className="min-w-0 flex-1 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-2xl font-bold text-ink">Subscription Plans & Entitlements</h1>
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover whitespace-nowrap"
            >
              <Save className="h-4 w-4" />
              <span>Save Plan Changes</span>
            </button>
          </div>

          {notice && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
              {notice}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              {plans.map((p) => (
                <button
                  key={p.code}
                  type="button"
                  onClick={() => selectPlan(p)}
                  className={`w-full rounded-xl border p-4 text-start transition-colors ${
                    p.code === selectedCode ? 'border-primary bg-primary/5' : 'border-border bg-surface'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-ink">{p.name}</span>
                    <span className="text-xs text-muted">{p.activeSubscribers} active</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    {formatPaisaAsPkr(p.monthlyPricePaisa)}/mo • {p.maxStudents} students
                  </p>
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-border bg-surface p-6 space-y-4 lg:col-span-8">
              <h2 className="text-lg font-semibold text-ink">{selected.name} Plan</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">
                    Monthly Price (PKR)
                  </label>
                  <input
                    type="number"
                    value={monthlyPricePkr}
                    onChange={(e) => setMonthlyPricePkr(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Max Students</label>
                  <input
                    type="number"
                    value={maxStudents}
                    onChange={(e) => setMaxStudents(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Trial Days</label>
                  <input
                    type="number"
                    value={trialDays}
                    onChange={(e) => setTrialDays(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                  />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <ConfirmBillingActionDialog
        open={confirmOpen}
        title="Confirm Plan Update"
        description={`Updating ${selected.name} affects ${selected.activeSubscribers} active subscribers if you choose to apply price changes to existing subscriptions. By default, existing customers keep their locked-in price.`}
        targetSummary={`${selected.name} • ${selected.activeSubscribers} Active Subscribers`}
        confirmLabel="Confirm Save Plan"
        extraCheckboxLabel={`Apply new price to ${selected.activeSubscribers} existing subscriptions (default: keep locked-in prices)`}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={(reason, applyToExisting) => {
          const newPaisa = Math.round(Number(monthlyPricePkr) * 100);
          setPlans((prev) =>
            prev.map((p) =>
              p.code === selected.code
                ? {
                    ...p,
                    monthlyPricePaisa: newPaisa,
                    maxStudents: Number(maxStudents),
                    trialDays: Number(trialDays),
                  }
                : p,
            ),
          );
          setConfirmOpen(false);
          setNotice(
            `Saved ${selected.name} plan (existing prices ${applyToExisting ? 'updated' : 'preserved'}) — audit logged ("${reason}").`,
          );
        }}
      />

      <SiteFooter />
    </div>
  );
}
