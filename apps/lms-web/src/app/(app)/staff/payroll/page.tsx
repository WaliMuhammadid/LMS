'use client';

import React, { useState } from 'react';
import { Download, History, Lock, Play, Send } from 'lucide-react';
import { formatPaisaAsPkr } from '@lms/shared';
import { useI18n } from '@/lib/i18n-context';
import { DEMO_STAFF } from '@/data/demo-milestone6a';
import { HrStatusBadge } from '@/components/hr/HrStatusBadge';
import { ConfirmHrActionDialog } from '@/components/hr/ConfirmHrActionDialog';

export default function StaffPayrollPage() {
  const { dict, locale } = useI18n();
  const [viewerRole, setViewerRole] = useState<'FINANCE_ADMIN' | 'TEACHER_SELF'>('FINANCE_ADMIN');
  const [selectedStaffId, setSelectedStaffId] = useState(DEMO_STAFF[0].id);
  const [selectedMonth, setSelectedMonth] = useState('2026-11');
  const [runStatus, setRunStatus] = useState<'PROCESSED' | 'RELEASED'>('RELEASED');
  const [confirmAction, setConfirmAction] = useState<'RUN_PAYROLL' | 'RELEASE_PAYSLIPS' | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const visibleStaff =
    viewerRole === 'FINANCE_ADMIN' ? DEMO_STAFF : [DEMO_STAFF[0]];

  const activeStaff =
    visibleStaff.find((s) => s.id === selectedStaffId) ?? visibleStaff[0];

  const grossPaisa =
    activeStaff.basicSalaryPaisa +
    activeStaff.houseRentPaisa +
    activeStaff.medicalAllowancePaisa;
  const totalDeductionsPaisa = activeStaff.incomeTaxPaisa + activeStaff.eobiPaisa;
  const netPayPaisa = grossPaisa - totalDeductionsPaisa;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink">
            {dict.staffHr.payrollTitle} — {selectedMonth}
          </h1>
          <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-border bg-surface p-1">
            <button
              type="button"
              onClick={() => setViewerRole('FINANCE_ADMIN')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                viewerRole === 'FINANCE_ADMIN' ? 'bg-primary/10 text-primary' : 'text-muted'
              }`}
            >
              Finance / Admin View
            </button>
            <button
              type="button"
              onClick={() => {
                setViewerRole('TEACHER_SELF');
                setSelectedStaffId(DEMO_STAFF[0].id);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                viewerRole === 'TEACHER_SELF' ? 'bg-primary/10 text-primary' : 'text-muted'
              }`}
            >
              Teacher Self-Only View
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {viewerRole === 'FINANCE_ADMIN' && (
            <>
              <button
                type="button"
                onClick={() => setConfirmAction('RUN_PAYROLL')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink hover:bg-subtle whitespace-nowrap"
              >
                <Play className="h-4 w-4" />
                <span>{dict.staffHr.runPayroll}</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmAction('RELEASE_PAYSLIPS')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink hover:bg-subtle whitespace-nowrap"
              >
                <Send className="h-4 w-4" />
                <span>{dict.staffHr.releasePayslips}</span>
              </button>
            </>
          )}
          <button
            type="button"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink hover:bg-subtle whitespace-nowrap"
          >
            <History className="h-4 w-4" />
            <span>{dict.staffHr.auditHistory}</span>
          </button>
          <button
            type="button"
            onClick={() => setStatusNotice(`Payslip PDF prepared for ${activeStaff.staffCode} (${selectedMonth}).`)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            <span>{dict.staffHr.downloadPayslipPdf}</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-ink">
        <Lock className="h-4 w-4 shrink-0 text-primary" />
        <span>{dict.staffHr.privacyBanner}</span>
      </div>

      {statusNotice && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
          {statusNotice}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-xl border border-border bg-surface p-4 space-y-3">
            <h2 className="text-sm font-semibold text-ink">{dict.staffHr.payrollRuns}</h2>
            {(['2026-11', '2026-10', '2026-09'] as const).map((month) => (
              <button
                key={month}
                type="button"
                onClick={() => setSelectedMonth(month)}
                className={`flex w-full items-center justify-between rounded-lg border p-3 text-start transition-colors ${
                  selectedMonth === month
                    ? 'border-primary bg-primary/5'
                    : 'border-border bg-canvas hover:bg-subtle'
                }`}
              >
                <div>
                  <p className="text-sm font-medium text-ink">{month}</p>
                  <p className="text-xs text-muted">FY 2026-27</p>
                </div>
                <HrStatusBadge status={runStatus} label={dict.staffHr.statusPaid} />
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-border bg-surface p-4 space-y-2">
            <h2 className="text-sm font-semibold text-ink">
              {viewerRole === 'FINANCE_ADMIN' ? 'Staff Payslips (All)' : 'My Payslip Only'}
            </h2>
            {visibleStaff.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedStaffId(s.id)}
                className={`flex w-full items-center justify-between rounded-lg border p-3 text-start ${
                  activeStaff.id === s.id ? 'border-primary bg-primary/5' : 'border-border bg-canvas'
                }`}
              >
                <div>
                  <p className="text-sm font-medium text-ink">
                    {locale === 'ur' ? s.fullNameUr : s.fullName}
                  </p>
                  <p className="text-xs text-muted">{s.staffCode}</p>
                </div>
                <span className="text-xs text-muted">{s.bankAccountMasked}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="rounded-xl border border-border bg-surface p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                  PAYSLIP • {selectedMonth}
                </p>
                <h2 className="mt-1 text-xl font-semibold text-ink">
                  {locale === 'ur' ? activeStaff.fullNameUr : activeStaff.fullName} — {activeStaff.designation}
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Staff ID: {activeStaff.staffCode} • {activeStaff.bankName} {activeStaff.bankAccountMasked} ({dict.staffHr.encryptedBankLabel})
                </p>
              </div>
              <HrStatusBadge status={runStatus} label={dict.staffHr.statusPaid} />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-3 rounded-lg border border-border bg-canvas p-4">
                <h3 className="text-sm font-semibold text-ink">{dict.staffHr.earnings}</h3>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Basic Salary</span>
                  <span className="font-medium text-ink tabular-nums">
                    {formatPaisaAsPkr(activeStaff.basicSalaryPaisa)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">House Rent Allowance</span>
                  <span className="font-medium text-ink tabular-nums">
                    {formatPaisaAsPkr(activeStaff.houseRentPaisa)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Medical Allowance</span>
                  <span className="font-medium text-ink tabular-nums">
                    {formatPaisaAsPkr(activeStaff.medicalAllowancePaisa)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-border pt-2 text-sm font-semibold">
                  <span className="text-ink">{dict.staffHr.grossEarnings}</span>
                  <span className="text-primary tabular-nums">{formatPaisaAsPkr(grossPaisa)}</span>
                </div>
              </div>

              <div className="space-y-3 rounded-lg border border-border bg-canvas p-4">
                <h3 className="text-sm font-semibold text-ink">{dict.staffHr.deductions}</h3>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Income Tax</span>
                  <span className="font-medium text-rose-600 dark:text-rose-400 tabular-nums">
                    {formatPaisaAsPkr(activeStaff.incomeTaxPaisa)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">EOBI</span>
                  <span className="font-medium text-rose-600 dark:text-rose-400 tabular-nums">
                    {formatPaisaAsPkr(activeStaff.eobiPaisa)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-border pt-2 text-sm font-semibold">
                  <span className="text-ink">{dict.staffHr.totalDeductions}</span>
                  <span className="text-rose-600 dark:text-rose-400 tabular-nums">
                    {formatPaisaAsPkr(totalDeductionsPaisa)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-canvas border border-border p-4">
              <div>
                <p className="text-xs text-muted">{dict.staffHr.netPay}</p>
                <p className="text-xs text-muted">
                  Direct deposit to {activeStaff.bankName} {activeStaff.bankAccountMasked}
                </p>
              </div>
              <p className="text-2xl font-bold text-ink tabular-nums">
                {formatPaisaAsPkr(netPayPaisa)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <ConfirmHrActionDialog
        open={confirmAction !== null}
        title={
          confirmAction === 'RUN_PAYROLL'
            ? 'Confirm Monthly Payroll Run'
            : 'Confirm Release of Payslips'
        }
        description={
          confirmAction === 'RUN_PAYROLL'
            ? 'Generates integer-paisa payslips for all active staff and writes an immutable audit log.'
            : 'Releases payslips to staff members and locks figures from further edits.'
        }
        targetSummary={`Pay Period: ${selectedMonth} • ${DEMO_STAFF.length} Staff Members`}
        confirmLabel={
          confirmAction === 'RUN_PAYROLL' ? 'Confirm Run Payroll' : 'Confirm Release'
        }
        onCancel={() => setConfirmAction(null)}
        onConfirm={(reason) => {
          if (confirmAction === 'RELEASE_PAYSLIPS') {
            setRunStatus('RELEASED');
          }
          setStatusNotice(`Payroll action (${confirmAction}) recorded in audit log: "${reason}"`);
          setConfirmAction(null);
        }}
      />
    </div>
  );
}
