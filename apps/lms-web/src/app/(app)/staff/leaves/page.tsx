'use client';

import React, { useState } from 'react';
import { Calendar, Plus } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { DEMO_LEAVES, type DemoLeaveRequest } from '@/data/demo-milestone6a';
import { HrStatusBadge } from '@/components/hr/HrStatusBadge';
import { ConfirmHrActionDialog } from '@/components/hr/ConfirmHrActionDialog';

export default function StaffLeavesPage() {
  const { dict } = useI18n();
  const [tab, setTab] = useState<'PENDING' | 'APPROVED' | 'REJECTED'>('PENDING');
  const [leaves, setLeaves] = useState<DemoLeaveRequest[]>(DEMO_LEAVES);
  const [confirmState, setConfirmState] = useState<{
    leave: DemoLeaveRequest;
    decision: 'APPROVED' | 'REJECTED';
  } | null>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [leaveType, setLeaveType] = useState<'ANNUAL' | 'SICK' | 'CASUAL'>('CASUAL');
  const [leaveReason, setLeaveReason] = useState('');

  const visible = leaves.filter((l) => l.status === tab);

  const handleReviewConfirm = () => {
    if (!confirmState) return;
    setLeaves((prev) =>
      prev.map((item) =>
        item.id === confirmState.leave.id ? { ...item, status: confirmState.decision } : item,
      ),
    );
    setConfirmState(null);
  };

  const handleApplyLeave = (e: React.FormEvent) => {
    e.preventDefault();
    if (leaveReason.trim().length < 5) return;
    setLeaves((prev) => [
      {
        id: `lv-${Date.now()}`,
        staffName: 'Tariq Mahmood',
        designation: 'Institution Admin',
        leaveType,
        dates: '2026-12-02 to 2026-12-03',
        daysCount: 2,
        reason: leaveReason.trim(),
        status: 'PENDING',
      },
      ...prev,
    ]);
    setLeaveReason('');
    setShowApplyModal(false);
    setTab('PENDING');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-ink">{dict.staffHr.leavesTitle}</h1>
        <button
          type="button"
          onClick={() => setShowApplyModal(true)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>{dict.staffHr.applyLeave.replace(/^\+\s*/, '')}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.staffHr.annualLeave}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">
            12/15 <span className="text-sm font-normal text-muted">{dict.staffHr.daysLeft}</span>
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.staffHr.sickLeave}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">
            7/10 <span className="text-sm font-normal text-muted">{dict.staffHr.daysLeft}</span>
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.staffHr.casualLeave}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">
            4/5 <span className="text-sm font-normal text-muted">{dict.staffHr.daysLeft}</span>
          </p>
        </div>
      </div>

      <div className="flex gap-2 border-b border-border pb-2">
        {(['PENDING', 'APPROVED', 'REJECTED'] as const).map((statusKey) => {
          const count = leaves.filter((l) => l.status === statusKey).length;
          const label =
            statusKey === 'PENDING'
              ? dict.staffHr.pendingReview
              : statusKey === 'APPROVED'
                ? dict.staffHr.approvedTab
                : dict.staffHr.rejectedTab;
          return (
            <button
              key={statusKey}
              type="button"
              onClick={() => setTab(statusKey)}
              className={`min-h-[40px] rounded-lg px-4 text-sm font-medium transition-colors ${
                tab === statusKey
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted hover:bg-subtle hover:text-ink'
              }`}
            >
              {label} ({count})
            </button>
          );
        })}
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full text-start text-sm">
          <thead className="border-b border-border bg-canvas text-xs uppercase text-muted">
            <tr>
              <th className="px-4 py-3 text-start">Staff Member</th>
              <th className="px-4 py-3 text-start">Type</th>
              <th className="px-4 py-3 text-start">Dates & Duration</th>
              <th className="px-4 py-3 text-start">Reason</th>
              <th className="px-4 py-3 text-start">Status</th>
              <th className="px-4 py-3 text-end">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {visible.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-3">
                  <p className="font-medium text-ink">{item.staffName}</p>
                  <p className="text-xs text-muted">{item.designation}</p>
                </td>
                <td className="px-4 py-3 text-ink">{item.leaveType}</td>
                <td className="px-4 py-3 text-muted whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.dates} ({item.daysCount}d)
                  </span>
                </td>
                <td className="px-4 py-3 text-muted max-w-xs truncate">{item.reason}</td>
                <td className="px-4 py-3">
                  <HrStatusBadge
                    status={item.status}
                    label={
                      item.status === 'PENDING'
                        ? dict.staffHr.statusPending
                        : item.status === 'APPROVED'
                          ? dict.staffHr.statusApproved
                          : dict.staffHr.statusRejected
                    }
                  />
                </td>
                <td className="px-4 py-3 text-end whitespace-nowrap">
                  {item.status === 'PENDING' ? (
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmState({ leave: item, decision: 'REJECTED' })}
                        className="min-h-[44px] rounded-lg border border-border bg-surface px-4 text-xs font-medium text-ink hover:bg-subtle"
                      >
                        {dict.staffHr.reject}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmState({ leave: item, decision: 'APPROVED' })}
                        className="min-h-[44px] rounded-lg bg-primary/10 px-4 text-xs font-medium text-primary hover:bg-primary/20"
                      >
                        {dict.staffHr.approve}
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-muted">Reviewed</span>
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
            ? 'Confirm Leave Approval'
            : 'Confirm Leave Rejection'
        }
        description="This leave decision updates the staff leave balance and is recorded in the immutable audit log."
        targetSummary={
          confirmState
            ? `${confirmState.leave.staffName} • ${confirmState.leave.leaveType} (${confirmState.leave.daysCount} days)`
            : ''
        }
        confirmLabel={
          confirmState?.decision === 'APPROVED' ? 'Confirm Approve' : 'Confirm Reject'
        }
        destructive={confirmState?.decision === 'REJECTED'}
        onCancel={() => setConfirmState(null)}
        onConfirm={handleReviewConfirm}
      />

      {showApplyModal && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <form onSubmit={handleApplyLeave} className="w-full max-w-md rounded-xl border border-border bg-surface p-6 space-y-4 shadow-xl">
            <h2 className="text-lg font-semibold text-ink">Apply for Leave</h2>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Leave Type</label>
              <select
                value={leaveType}
                onChange={(e) => setLeaveType(e.target.value as 'ANNUAL' | 'SICK' | 'CASUAL')}
                className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
              >
                <option value="ANNUAL">Annual Leave</option>
                <option value="SICK">Sick Leave</option>
                <option value="CASUAL">Casual Leave</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Reason</label>
              <textarea
                required
                minLength={5}
                rows={3}
                value={leaveReason}
                onChange={(e) => setLeaveReason(e.target.value)}
                className="w-full rounded-lg border border-border bg-canvas p-3 text-sm text-ink"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowApplyModal(false)}
                className="min-h-[44px] rounded-lg border border-border px-4 text-sm font-medium text-ink"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] rounded-lg bg-primary px-4 text-sm font-medium text-white"
              >
                Submit Request
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
