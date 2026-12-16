'use client';

import React, { useState } from 'react';
import { Bus, CheckCircle2, Plus, Wrench } from 'lucide-react';
import { formatPaisaAsPkr } from '@lms/shared';
import { useI18n } from '@/lib/i18n-context';
import {
  DEMO_TRANSPORT_ASSIGNMENTS,
  DEMO_TRANSPORT_ROUTES,
  type DemoTransportAssignment,
} from '@/data/demo-milestone6b';
import { ConfirmHrActionDialog } from '@/components/hr/ConfirmHrActionDialog';
import { ModuleUpgradeCard } from '@/components/hr/ModuleUpgradeCard';

export default function TransportPage() {
  const { dict } = useI18n();
  const [moduleEnabled, setModuleEnabled] = useState(true);
  const [viewerRole, setViewerRole] = useState<'ADMIN' | 'STUDENT'>('ADMIN');
  const [tab, setTab] = useState<'ROUTES' | 'ASSIGNMENTS'>('ROUTES');
  const [assignments, setAssignments] = useState<DemoTransportAssignment[]>(
    DEMO_TRANSPORT_ASSIGNMENTS,
  );
  const [removeTarget, setRemoveTarget] = useState<DemoTransportAssignment | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const visibleAssignments =
    viewerRole === 'STUDENT'
      ? assignments.filter((a) => a.riderId === 'stu-ali')
      : assignments;

  if (!moduleEnabled) {
    return (
      <div className="space-y-4">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setModuleEnabled(true)}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink"
          >
            Preview Enabled Plan
          </button>
        </div>
        <ModuleUpgradeCard
          moduleName="Transport & Fleet Management"
          currentPlanName="Starter Plan"
          description="Upgrade to the Growth or Enterprise plan to unlock Vehicle Tracking, Route Stops, and Student/Staff Rider Assignments."
          features={[
            'Vehicle & Driver Fleet Directory',
            'Route & Stop Capacity Management',
            'Student & Staff Rider Assignments',
          ]}
          isInstitutionAdmin={viewerRole === 'ADMIN'}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink">{dict.optionalModules.transportTitle}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-border bg-surface p-1">
              <button
                type="button"
                onClick={() => setViewerRole('ADMIN')}
                className={`rounded-md px-3 py-1 text-xs font-medium ${
                  viewerRole === 'ADMIN' ? 'bg-primary/10 text-primary' : 'text-muted'
                }`}
              >
                Admin View
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewerRole('STUDENT');
                  setTab('ASSIGNMENTS');
                }}
                className={`rounded-md px-3 py-1 text-xs font-medium ${
                  viewerRole === 'STUDENT' ? 'bg-primary/10 text-primary' : 'text-muted'
                }`}
              >
                Student (My Route)
              </button>
            </div>
            <button
              type="button"
              onClick={() => setModuleEnabled(false)}
              className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted hover:text-ink"
            >
              Preview Locked Plan
            </button>
          </div>
        </div>

        {viewerRole === 'ADMIN' && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink hover:bg-subtle whitespace-nowrap"
            >
              <span>{dict.optionalModules.addRoute}</span>
            </button>
            <button
              type="button"
              onClick={() => setNotice('Rider assignment saved and audit-logged.')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 whitespace-nowrap"
            >
              <Plus className="h-4 w-4" />
              <span>{dict.optionalModules.assignRider.replace(/^\+\s*/, '')}</span>
            </button>
          </div>
        )}
      </div>

      {notice && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
          {notice}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.optionalModules.activeVehicles}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">12</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.optionalModules.activeRoutes}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">{DEMO_TRANSPORT_ROUTES.length}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.optionalModules.assignedRiders}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">
            <span dir="ltr" className="inline-block">
              318 / 360
            </span>
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.optionalModules.monthlyFee}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">{formatPaisaAsPkr(350000)}</p>
        </div>
      </div>

      <div className="flex gap-2 border-b border-border pb-2">
        <button
          type="button"
          onClick={() => setTab('ROUTES')}
          className={`min-h-[40px] rounded-lg px-4 text-sm font-medium ${
            tab === 'ROUTES' ? 'bg-primary/10 text-primary' : 'text-muted hover:text-ink'
          }`}
        >
          Routes & Vehicles
        </button>
        <button
          type="button"
          onClick={() => setTab('ASSIGNMENTS')}
          className={`min-h-[40px] rounded-lg px-4 text-sm font-medium ${
            tab === 'ASSIGNMENTS' ? 'bg-primary/10 text-primary' : 'text-muted hover:text-ink'
          }`}
        >
          Student & Staff Assignments ({visibleAssignments.length})
        </button>
      </div>

      {tab === 'ROUTES' ? (
        <div className="overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="w-full min-w-[780px] text-start text-sm">
            <thead className="border-b border-border bg-canvas text-xs uppercase text-muted">
              <tr>
                <th className="px-4 py-3 text-start">Route</th>
                <th className="px-4 py-3 text-start">Vehicle & Driver</th>
                <th className="px-4 py-3 text-start">Seat Occupancy</th>
                <th className="px-4 py-3 text-start">Status</th>
                <th className="px-4 py-3 text-end">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {DEMO_TRANSPORT_ROUTES.map((rt) => {
                const pct = Math.round((rt.occupiedSeats / rt.totalSeats) * 100);
                return (
                  <tr key={rt.id}>
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink">
                        {rt.routeCode} {rt.name}
                      </p>
                      <p className="text-xs text-muted">{rt.stopsCount} stops</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-ink flex items-center gap-1.5">
                        <Bus className="h-3.5 w-3.5 text-muted" />
                        {rt.vehicleLabel}
                      </p>
                      <p className="text-xs text-muted">{rt.driverName}</p>
                    </td>
                    <td className="px-4 py-3 min-w-[180px]">
                      <div className="flex justify-between text-xs text-muted mb-1">
                        <span dir="ltr" className="inline-block">
                          {rt.occupiedSeats} / {rt.totalSeats} seats
                        </span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-subtle overflow-hidden">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {rt.status === 'ACTIVE' ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Active</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 text-xs font-medium text-amber-700 dark:text-amber-300">
                          <Wrench className="h-3.5 w-3.5" />
                          <span>Maintenance</span>
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-end whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setTab('ASSIGNMENTS')}
                        className="min-h-[36px] rounded-lg border border-border px-3 text-xs font-medium text-ink hover:bg-subtle whitespace-nowrap"
                      >
                        View Riders
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="w-full min-w-[700px] text-start text-sm">
            <thead className="border-b border-border bg-canvas text-xs uppercase text-muted">
              <tr>
                <th className="px-4 py-3 text-start">Rider</th>
                <th className="px-4 py-3 text-start">Role</th>
                <th className="px-4 py-3 text-start">Route</th>
                <th className="px-4 py-3 text-start">Pickup Stop</th>
                <th className="px-4 py-3 text-end">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {visibleAssignments.map((a) => (
                <tr key={a.id}>
                  <td className="px-4 py-3 font-medium text-ink">{a.riderName}</td>
                  <td className="px-4 py-3 text-xs text-muted">{a.riderRole}</td>
                  <td className="px-4 py-3 text-ink">
                    {a.routeCode} {a.routeName}
                  </td>
                  <td className="px-4 py-3 text-muted">{a.pickupStop}</td>
                  <td className="px-4 py-3 text-end whitespace-nowrap">
                    {viewerRole === 'ADMIN' ? (
                      <button
                        type="button"
                        onClick={() => setRemoveTarget(a)}
                        className="min-h-[36px] rounded-lg border border-rose-300 px-3 text-xs font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/30 whitespace-nowrap"
                      >
                        {dict.optionalModules.removeAssignment}
                      </button>
                    ) : (
                      <span className="text-xs text-muted">Assigned</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmHrActionDialog
        open={removeTarget !== null}
        title="Confirm Remove Transport Assignment"
        description="Removing a rider from this transport route frees their seat and records the change in the audit log."
        targetSummary={
          removeTarget ? `${removeTarget.riderName} • ${removeTarget.routeCode} ${removeTarget.routeName}` : ''
        }
        confirmLabel="Confirm Remove"
        destructive
        onCancel={() => setRemoveTarget(null)}
        onConfirm={(reason) => {
          if (!removeTarget) return;
          setAssignments((prev) => prev.filter((x) => x.id !== removeTarget.id));
          setNotice(`Removed ${removeTarget.riderName} from ${removeTarget.routeCode} — ${reason}`);
          setRemoveTarget(null);
        }}
      />
    </div>
  );
}
