'use client';

import React, { useState } from 'react';
import { Bell, CheckCircle2, Clock, Plus } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { DEMO_GATE_PASSES, type DemoGatePass } from '@/data/demo-milestone6b';
import { HrStatusBadge } from '@/components/hr/HrStatusBadge';
import { ConfirmHrActionDialog } from '@/components/hr/ConfirmHrActionDialog';
import { ModuleUpgradeCard } from '@/components/hr/ModuleUpgradeCard';

export default function HostelGatePassPage() {
  const { dict } = useI18n();
  const [moduleEnabled, setModuleEnabled] = useState(true);
  const [viewerRole, setViewerRole] = useState<'ADMIN_WARDEN' | 'STUDENT'>('ADMIN_WARDEN');
  const [passes, setPasses] = useState<DemoGatePass[]>(DEMO_GATE_PASSES);
  const [confirmState, setConfirmState] = useState<{
    pass: DemoGatePass;
    decision: 'APPROVED' | 'REJECTED';
  } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const visiblePasses =
    viewerRole === 'STUDENT'
      ? passes.filter((p) => p.studentId === 'stu-ali')
      : passes;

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
          moduleName="Hostel & Gate Pass Management"
          currentPlanName="Starter Plan"
          description="Upgrade to the Growth or Enterprise plan to unlock Hostel Buildings, Room Allocations, and Gate Passes with Parent Alerts."
          features={[
            'Hostel Buildings & Room Bed Tracking',
            'Student Room Allocations',
            'Gate Pass Workflow with Idempotent Parent Alerts',
          ]}
          isInstitutionAdmin={viewerRole === 'ADMIN_WARDEN'}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink">{dict.optionalModules.hostelTitle}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-border bg-surface p-1">
              <button
                type="button"
                onClick={() => setViewerRole('ADMIN_WARDEN')}
                className={`rounded-md px-3 py-1 text-xs font-medium ${
                  viewerRole === 'ADMIN_WARDEN' ? 'bg-primary/10 text-primary' : 'text-muted'
                }`}
              >
                Admin / Warden
              </button>
              <button
                type="button"
                onClick={() => setViewerRole('STUDENT')}
                className={`rounded-md px-3 py-1 text-xs font-medium ${
                  viewerRole === 'STUDENT' ? 'bg-primary/10 text-primary' : 'text-muted'
                }`}
              >
                Student (Own Room & Passes)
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

        <button
          type="button"
          onClick={() =>
            setPasses((prev) => [
              {
                id: `gp-${Date.now()}`,
                studentId: 'stu-ali',
                studentName: 'Ali Raza',
                roomLabel: 'Iqbal Hall Rm 204',
                leaveWindow: 'Sat 10:00 – Sun 18:00',
                reason: 'Family visit',
                status: 'PENDING',
                parentNotifiedAt: null,
                decidedByName: null,
                decidedAt: null,
              },
              ...prev,
            ])
          }
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>{dict.optionalModules.requestGatePass.replace(/^\+\s*/, '')}</span>
        </button>
      </div>

      {notice && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
          {notice}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.optionalModules.hostelBuildings}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">3</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.optionalModules.occupiedBeds}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">
            <span dir="ltr" className="inline-block">
              184 / 210
            </span>
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.optionalModules.pendingPasses}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">
            {passes.filter((p) => p.status === 'PENDING').length}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.optionalModules.passesToday}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">{passes.length}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[880px] text-start text-sm">
          <thead className="border-b border-border bg-canvas text-xs uppercase text-muted">
            <tr>
              <th className="px-4 py-3 text-start">Student & Room</th>
              <th className="px-4 py-3 text-start">Leave Window</th>
              <th className="px-4 py-3 text-start">Reason</th>
              <th className="px-4 py-3 text-start">Parent Notification</th>
              <th className="px-4 py-3 text-start">Status</th>
              <th className="px-4 py-3 text-end">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {visiblePasses.map((pass) => (
              <tr key={pass.id}>
                <td className="px-4 py-3">
                  <p className="font-medium text-ink">{pass.studentName}</p>
                  <p className="text-xs text-muted">{pass.roomLabel}</p>
                </td>
                <td className="px-4 py-3 text-muted whitespace-nowrap">{pass.leaveWindow}</td>
                <td className="px-4 py-3 text-muted max-w-xs truncate">{pass.reason}</td>
                <td className="px-4 py-3">
                  {pass.status === 'PENDING' ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                      <Clock className="h-3.5 w-3.5 shrink-0" />
                      <span>{dict.optionalModules.parentWillNotify}</span>
                    </span>
                  ) : (
                    <div className="text-xs">
                      <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-300">
                        <Bell className="h-3.5 w-3.5 shrink-0" />
                        <span>{dict.optionalModules.parentNotified}</span>
                      </span>
                      <p className="text-muted mt-0.5">
                        {pass.decidedByName} • {pass.decidedAt}
                      </p>
                    </div>
                  )}
                </td>
                <td className="px-4 py-3">
                  <HrStatusBadge
                    status={pass.status}
                    label={
                      pass.status === 'PENDING'
                        ? dict.staffHr.statusPending
                        : pass.status === 'APPROVED'
                          ? dict.staffHr.statusApproved
                          : dict.staffHr.statusRejected
                    }
                  />
                </td>
                <td className="px-4 py-3 text-end whitespace-nowrap">
                  {pass.status === 'PENDING' && viewerRole === 'ADMIN_WARDEN' ? (
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmState({ pass, decision: 'REJECTED' })}
                        className="min-h-[40px] rounded-lg border border-border bg-surface px-3 text-xs font-medium text-ink hover:bg-subtle whitespace-nowrap"
                      >
                        {dict.optionalModules.rejectPass}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmState({ pass, decision: 'APPROVED' })}
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-lg bg-primary/10 px-3 text-xs font-medium text-primary hover:bg-primary/20 whitespace-nowrap"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>{dict.optionalModules.approvePass}</span>
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-muted">Decided</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmHrActionDialog
        open={confirmState !== null}
        title={
          confirmState?.decision === 'APPROVED'
            ? 'Confirm Gate Pass Approval & Parent Alert'
            : 'Confirm Gate Pass Rejection & Parent Alert'
        }
        description="This decision triggers a one-time parent notification and is recorded in the immutable audit log."
        targetSummary={
          confirmState ? `${confirmState.pass.studentName} • ${confirmState.pass.leaveWindow}` : ''
        }
        confirmLabel={
          confirmState?.decision === 'APPROVED' ? 'Approve & Notify Parent' : 'Reject & Notify Parent'
        }
        destructive={confirmState?.decision === 'REJECTED'}
        onCancel={() => setConfirmState(null)}
        onConfirm={(reason) => {
          if (!confirmState) return;
          const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
          setPasses((prev) =>
            prev.map((p) =>
              p.id === confirmState.pass.id
                ? {
                    ...p,
                    status: confirmState.decision,
                    parentNotifiedAt: p.parentNotifiedAt ?? nowStr,
                    decidedByName: 'Tariq Mahmood',
                    decidedAt: nowStr,
                  }
                : p,
            ),
          );
          setNotice(
            `Gate pass ${confirmState.decision.toLowerCase()} for ${confirmState.pass.studentName}; parent notified once and audit-logged ("${reason}").`,
          );
          setConfirmState(null);
        }}
      />
    </div>
  );
}
