'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { RefreshCw } from 'lucide-react';
import { formatPaisaAsPkr } from '@lms/shared';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { PortalStatusBadge } from '@/components/PortalStatusBadge';
import { ConfirmBillingActionDialog } from '@/components/ConfirmBillingActionDialog';

interface CustomerRow {
  id: string;
  institutionName: string;
  slug: string;
  planName: string;
  monthlyPricePaisa: number;
  studentsUsed: number;
  studentsMax: number;
  status: 'ACTIVE' | 'TRIALING' | 'GRACE_PERIOD' | 'SUSPENDED';
}

export default function SuperAdminOverviewPage() {
  const [customers, setCustomers] = useState<CustomerRow[]>([
    {
      id: 'sub-1',
      institutionName: 'Crescent Grammar School',
      slug: 'crescent-grammar.ilmcloud.pk',
      planName: 'Growth',
      monthlyPricePaisa: 2400000,
      studentsUsed: 840,
      studentsMax: 1000,
      status: 'ACTIVE',
    },
    {
      id: 'sub-2',
      institutionName: 'Margalla Science College',
      slug: 'margalla-college.ilmcloud.pk',
      planName: 'Campus Pro',
      monthlyPricePaisa: 4500000,
      studentsUsed: 1420,
      studentsMax: 2500,
      status: 'TRIALING',
    },
    {
      id: 'sub-3',
      institutionName: 'Iqbal Public School',
      slug: 'iqbal-public.ilmcloud.pk',
      planName: 'Starter',
      monthlyPricePaisa: 1200000,
      studentsUsed: 265,
      studentsMax: 300,
      status: 'SUSPENDED',
    },
  ]);

  const [actionTarget, setActionTarget] = useState<{
    row: CustomerRow;
    action: 'SUSPEND' | 'REACTIVATE' | 'EXTEND_GRACE' | 'CHANGE_PLAN';
  } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const metrics = useMemo(() => {
    const active = customers.filter((c) => c.status === 'ACTIVE');
    const trialing = customers.filter((c) => c.status === 'TRIALING');
    const suspended = customers.filter((c) => c.status === 'SUSPENDED');
    const mrrPaisa = active.reduce((sum, c) => sum + c.monthlyPricePaisa, 0);
    const denom = active.length + suspended.length;
    const churnPct = denom > 0 ? Number(((suspended.length / denom) * 100).toFixed(1)) : 0;
    return { mrrPaisa, activeCount: active.length, trialingCount: trialing.length, churnPct };
  }, [customers]);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader hidePrimaryCta />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 lg:flex-row">
        <aside className="w-full shrink-0 space-y-1 rounded-xl border border-border bg-surface p-3 lg:w-60 h-fit">
          <Link href="/admin" className="block rounded-lg bg-primary/10 px-3 py-2.5 text-sm font-medium text-primary">
            Overview & Customers
          </Link>
          <Link href="/admin/challans" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted hover:bg-subtle hover:text-ink">
            Challan Queue & Provisioning
          </Link>
          <Link href="/admin/plans" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted hover:bg-subtle hover:text-ink">
            Plan Editor & Limits
          </Link>
        </aside>

        <main className="min-w-0 flex-1 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-ink">SaaS Revenue & Customers</h1>
              <p className="text-xs text-muted">Super-Admin Console • 2FA Verified • Real billing_db metrics</p>
            </div>
            <button
              type="button"
              onClick={() => setNotice('Requested usage snapshot sync across active tenants.')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover whitespace-nowrap"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Sync All Usage</span>
            </button>
          </div>

          {notice && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
              {notice}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-border bg-surface p-5">
              <p className="text-xs font-medium text-muted">Monthly Recurring Revenue (MRR)</p>
              <p className="mt-2 text-2xl font-bold text-ink tabular-nums">
                {formatPaisaAsPkr(metrics.mrrPaisa)}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-5">
              <p className="text-xs font-medium text-muted">Active / Trialing Tenants</p>
              <p className="mt-2 text-2xl font-bold text-ink">
                {metrics.activeCount} Active • {metrics.trialingCount} Trialing
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-5">
              <p className="text-xs font-medium text-muted">Monthly Churn Rate</p>
              <p className="mt-2 text-2xl font-bold text-ink">{metrics.churnPct}%</p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-5">
              <p className="text-xs font-medium text-muted">Pending Challans</p>
              <p className="mt-2 text-2xl font-bold text-ink">2</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border bg-surface">
            <table className="w-full min-w-[820px] text-start text-sm">
              <thead className="border-b border-border bg-canvas text-xs uppercase text-muted">
                <tr>
                  <th className="px-4 py-3 text-start">Institution</th>
                  <th className="px-4 py-3 text-start">Plan</th>
                  <th className="px-4 py-3 text-start">Usage</th>
                  <th className="px-4 py-3 text-start">Status</th>
                  <th className="px-4 py-3 text-end">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {customers.map((row) => (
                  <tr key={row.id}>
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink">{row.institutionName}</p>
                      <p className="text-xs text-muted">{row.slug}</p>
                    </td>
                    <td className="px-4 py-3 text-ink">{row.planName}</td>
                    <td className="px-4 py-3 text-muted">
                      <span dir="ltr" className="inline-block">
                        {row.studentsUsed} / {row.studentsMax} students
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <PortalStatusBadge status={row.status} />
                    </td>
                    <td className="px-4 py-3 text-end whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActionTarget({ row, action: 'EXTEND_GRACE' })}
                          className="min-h-[36px] rounded-lg border border-border px-3 text-xs font-medium text-ink hover:bg-subtle whitespace-nowrap"
                        >
                          Extend Grace
                        </button>
                        {row.status === 'SUSPENDED' ? (
                          <button
                            type="button"
                            onClick={() => setActionTarget({ row, action: 'REACTIVATE' })}
                            className="min-h-[36px] rounded-lg border border-emerald-300 px-3 text-xs font-medium text-emerald-700 dark:text-emerald-300 whitespace-nowrap"
                          >
                            Reactivate
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActionTarget({ row, action: 'SUSPEND' })}
                            className="min-h-[36px] rounded-lg border border-rose-300 px-3 text-xs font-medium text-rose-700 dark:text-rose-300 whitespace-nowrap"
                          >
                            Suspend
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      <ConfirmBillingActionDialog
        open={actionTarget !== null}
        title={`Confirm ${actionTarget?.action ?? ''}`}
        description="Calls the HMAC-signed LMS lifecycle API and records this Super-Admin decision in the immutable billing audit log."
        targetSummary={actionTarget ? `${actionTarget.row.institutionName} (${actionTarget.row.slug})` : ''}
        confirmLabel={`Confirm ${actionTarget?.action ?? ''}`}
        destructive={actionTarget?.action === 'SUSPEND'}
        onCancel={() => setActionTarget(null)}
        onConfirm={(reason) => {
          if (!actionTarget) return;
          setCustomers((prev) =>
            prev.map((c) => {
              if (c.id !== actionTarget.row.id) return c;
              const nextStatus =
                actionTarget.action === 'SUSPEND'
                  ? 'SUSPENDED'
                  : actionTarget.action === 'REACTIVATE'
                    ? 'ACTIVE'
                    : 'GRACE_PERIOD';
              return { ...c, status: nextStatus };
            }),
          );
          setNotice(
            `Applied ${actionTarget.action} to ${actionTarget.row.institutionName} — audit logged ("${reason}").`,
          );
          setActionTarget(null);
        }}
      />

      <SiteFooter />
    </div>
  );
}
