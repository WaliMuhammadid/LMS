'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bell, Lock, ShieldAlert } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { DEMO_AT_RISK_STUDENTS } from '@/data/demo-milestone6a';
import { AtRiskTriggerBadge } from '@/components/hr/HrStatusBadge';
import { ConfirmHrActionDialog } from '@/components/hr/ConfirmHrActionDialog';

export default function PrincipalAnalyticsPage() {
  const { dict } = useI18n();
  const [roleScope, setRoleScope] = useState<'PRINCIPAL_ADMIN' | 'CLASS_TEACHER' | 'STUDENT_PARENT'>(
    'PRINCIPAL_ADMIN',
  );
  const [confirmNotify, setConfirmNotify] = useState(false);
  const [notifiedMessage, setNotifiedMessage] = useState<string | null>(null);

  const visibleAtRisk =
    roleScope === 'PRINCIPAL_ADMIN'
      ? DEMO_AT_RISK_STUDENTS
      : roleScope === 'CLASS_TEACHER'
        ? DEMO_AT_RISK_STUDENTS.filter((s) => s.section === 'Grade 10-A')
        : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink">{dict.analytics.title}</h1>
          <p className="mt-1 text-sm text-muted">{dict.analytics.subtitle}</p>
          <div className="mt-2 inline-flex flex-wrap gap-1 rounded-lg border border-border bg-surface p-1">
            <button
              type="button"
              onClick={() => setRoleScope('PRINCIPAL_ADMIN')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                roleScope === 'PRINCIPAL_ADMIN' ? 'bg-primary/10 text-primary' : 'text-muted'
              }`}
            >
              Principal / HOD / Admin
            </button>
            <button
              type="button"
              onClick={() => setRoleScope('CLASS_TEACHER')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                roleScope === 'CLASS_TEACHER' ? 'bg-primary/10 text-primary' : 'text-muted'
              }`}
            >
              Class Teacher (Grade 10-A)
            </button>
            <button
              type="button"
              onClick={() => setRoleScope('STUDENT_PARENT')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                roleScope === 'STUDENT_PARENT' ? 'bg-primary/10 text-primary' : 'text-muted'
              }`}
            >
              Student / Parent (Restricted)
            </button>
          </div>
        </div>

        {roleScope === 'PRINCIPAL_ADMIN' && (
          <button
            type="button"
            onClick={() => setConfirmNotify(true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 whitespace-nowrap"
          >
            <Bell className="h-4 w-4" />
            <span>{dict.analytics.notifyAdvisors}</span>
          </button>
        )}
      </div>

      {notifiedMessage && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
          {notifiedMessage}
        </div>
      )}

      {roleScope === 'STUDENT_PARENT' ? (
        <div className="rounded-xl border border-rose-300 bg-rose-50 dark:bg-rose-950/30 p-6 flex items-start gap-3">
          <Lock className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
          <div>
            <h2 className="text-base font-semibold text-ink">
              Access Restricted (AT_RISK_ACCESS_DENIED)
            </h2>
            <p className="mt-1 text-sm text-muted">
              At-risk student lists and institutional analytics are visible only to Principal, HOD, Institution Admin, and the relevant class teacher — never to students or other parents.
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-border bg-surface p-5">
              <p className="text-xs font-medium text-muted">{dict.analytics.totalEnrollment}</p>
              <p className="mt-2 text-2xl font-semibold text-ink">1,240</p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-5">
              <p className="text-xs font-medium text-muted">{dict.analytics.avgAttendance}</p>
              <p className="mt-2 text-2xl font-semibold text-ink">91.4%</p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-5">
              <p className="text-xs font-medium text-muted">{dict.analytics.passRate}</p>
              <p className="mt-2 text-2xl font-semibold text-ink">94.2%</p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-5">
              <p className="text-xs font-medium text-muted">{dict.analytics.feeCollection}</p>
              <p className="mt-2 text-2xl font-semibold text-ink">88.5%</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-5">
              <h2 className="text-sm font-semibold text-ink">{dict.analytics.attendanceTrend}</h2>
              <div className="mt-4 grid grid-cols-6 items-end gap-3 h-36 pt-4">
                {[89, 90, 92, 91, 93, 94].map((val, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1 h-full justify-end">
                    <span className="text-[11px] text-muted">{val}%</span>
                    <div
                      className="w-full rounded-t-md bg-primary/80"
                      style={{ height: `${Math.max(25, val - 40)}%` }}
                    />
                    <span className="text-[11px] text-muted">W{idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-surface p-5">
              <h2 className="text-sm font-semibold text-ink">{dict.analytics.gradeDistribution}</h2>
              <div className="mt-4 grid grid-cols-6 items-end gap-3 h-36 pt-4">
                {[
                  { g: 'A+', c: 210, h: 65 },
                  { g: 'A', c: 345, h: 88 },
                  { g: 'B', c: 380, h: 95 },
                  { g: 'C', c: 175, h: 52 },
                  { g: 'D', c: 58, h: 25 },
                  { g: 'F', c: 72, h: 28 },
                ].map((bar) => (
                  <div key={bar.g} className="flex flex-col items-center gap-1 h-full justify-end">
                    <span className="text-[11px] text-muted">{bar.c}</span>
                    <div
                      className={`w-full rounded-t-md ${bar.g === 'F' ? 'bg-rose-500' : 'bg-primary'}`}
                      style={{ height: `${bar.h}%` }}
                    />
                    <span className="text-[11px] text-muted">{bar.g}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-4">
              <div>
                <h2 className="text-base font-semibold text-ink">{dict.analytics.atRiskTitle}</h2>
                <p className="text-xs text-muted">{dict.analytics.atRiskSubtitle}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-950/40 px-3 py-1 text-xs font-medium text-rose-700 dark:text-rose-300">
                <ShieldAlert className="h-3.5 w-3.5" />
                {visibleAtRisk.length} Flagged Students
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead className="border-b border-border bg-canvas text-xs uppercase text-muted">
                  <tr>
                    <th className="px-4 py-3 text-start">Student & Class</th>
                    <th className="px-4 py-3 text-start">Risk Triggers</th>
                    <th className="px-4 py-3 text-start">Attendance</th>
                    <th className="px-4 py-3 text-start">GPA</th>
                    <th className="px-4 py-3 text-end">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {visibleAtRisk.map((stu) => (
                    <tr key={stu.id}>
                      <td className="px-4 py-3">
                        <p className="font-medium text-ink">{stu.name}</p>
                        <p className="text-xs text-muted">{stu.section}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1.5">
                          {stu.triggers.map((tr) => (
                            <AtRiskTriggerBadge key={tr.code} trigger={tr} />
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium text-ink tabular-nums">
                        {stu.attendancePct}%
                      </td>
                      <td className="px-4 py-3 font-medium text-ink tabular-nums">
                        {stu.gpa.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-end whitespace-nowrap">
                        <Link
                          href="/students"
                          className="inline-flex min-h-[36px] items-center rounded-lg border border-border px-3 text-xs font-medium text-ink hover:bg-subtle"
                        >
                          {dict.analytics.viewStudentProfile}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      <ConfirmHrActionDialog
        open={confirmNotify}
        title="Confirm Advisor Early-Warning Notification"
        description="Sends intervention alerts to assigned class advisors for the flagged students and records the action in the audit log."
        targetSummary={`${visibleAtRisk.length} Flagged At-Risk Students`}
        confirmLabel="Send Advisor Alerts"
        onCancel={() => setConfirmNotify(false)}
        onConfirm={(reason) => {
          setNotifiedMessage(
            `Notified advisors for ${visibleAtRisk.length} flagged students (Audit note: "${reason}").`,
          );
          setConfirmNotify(false);
        }}
      />
    </div>
  );
}
