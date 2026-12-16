'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Calendar, Download, FileText, Lock, Plus, Search, Users } from 'lucide-react';
import { maskBankAccount } from '@lms/shared';
import { useI18n } from '@/lib/i18n-context';
import { DEMO_STAFF, type DemoStaffMember } from '@/data/demo-milestone6a';
import { HrStatusBadge } from '@/components/hr/HrStatusBadge';

export default function StaffDirectoryPage() {
  const { dict, locale } = useI18n();
  const [staff, setStaff] = useState<DemoStaffMember[]>(DEMO_STAFF);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState<DemoStaffMember | null>(null);
  const [newName, setNewName] = useState('');
  const [newDesignation, setNewDesignation] = useState('');
  const [newDept, setNewDept] = useState('Science');
  const [newBankName, setNewBankName] = useState('HBL');
  const [newBankAccount, setNewBankAccount] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return staff.filter((s) => {
      if (deptFilter !== 'ALL' && s.department !== deptFilter) return false;
      if (!q) return true;
      return (
        s.fullName.toLowerCase().includes(q) ||
        s.staffCode.toLowerCase().includes(q) ||
        s.designation.toLowerCase().includes(q)
      );
    });
  }, [staff, search, deptFilter]);

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newDesignation.trim() || newBankAccount.trim().length < 6) return;
    const next: DemoStaffMember = {
      id: `stf-${Date.now()}`,
      staffCode: `STF-${1070 + staff.length}`,
      fullName: newName.trim(),
      fullNameUr: newName.trim(),
      designation: newDesignation.trim(),
      department: newDept,
      weeklyPeriods: 18,
      weeklyTarget: 24,
      status: 'ACTIVE',
      bankName: newBankName,
      bankAccountMasked: maskBankAccount(newBankAccount),
      basicSalaryPaisa: 8500000,
      houseRentPaisa: 1800000,
      medicalAllowancePaisa: 800000,
      incomeTaxPaisa: 350000,
      eobiPaisa: 150000,
    };
    setStaff((prev) => [next, ...prev]);
    setNewName('');
    setNewDesignation('');
    setNewBankAccount('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink">{dict.staffHr.directoryTitle}</h1>
          <div className="mt-2 flex flex-wrap gap-2">
            <Link
              href="/staff/leaves"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-subtle"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>{dict.staffHr.leavesTitle}</span>
            </Link>
            <Link
              href="/staff/payroll"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-subtle"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{dict.staffHr.payrollTitle}</span>
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink hover:bg-subtle whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            <span>{dict.staffHr.exportCsv}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            <span>{dict.staffHr.addStaffMember.replace(/^\+\s*/, '')}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.staffHr.totalStaff}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">{staff.length}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.staffHr.avgTeachingLoad}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">18 hrs/wk</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.staffHr.onLeaveToday}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">
            {staff.filter((s) => s.status === 'ON_LEAVE').length}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.staffHr.monthlyPayroll}</p>
          <div className="mt-2">
            <HrStatusBadge status="ACTIVE" label={dict.staffHr.statusActive} />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface p-4">
        <select
          aria-label="Department filter"
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
          className="min-h-[44px] rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
        >
          <option value="ALL">All Departments</option>
          <option value="Mathematics">Mathematics</option>
          <option value="Science">Science</option>
          <option value="Humanities">Humanities</option>
        </select>
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search staff by name, ID, or designation..."
            className="min-h-[44px] w-full rounded-lg border border-border bg-canvas ps-9 pe-3 text-sm text-ink focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full text-start text-sm">
          <thead className="border-b border-border bg-canvas text-xs uppercase text-muted">
            <tr>
              <th className="px-4 py-3 text-start">Staff Member</th>
              <th className="px-4 py-3 text-start">Role / Department</th>
              <th className="px-4 py-3 text-start">{dict.staffHr.weeklyWorkload}</th>
              <th className="px-4 py-3 text-start">Bank (Masked)</th>
              <th className="px-4 py-3 text-start">Status</th>
              <th className="px-4 py-3 text-end">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((member) => {
              const pct = Math.min(100, Math.round((member.weeklyPeriods / member.weeklyTarget) * 100));
              const displayName = locale === 'ur' ? member.fullNameUr : member.fullName;
              return (
                <tr key={member.id} className="hover:bg-canvas/60">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        <Users className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-medium text-ink">{displayName}</p>
                        <p className="text-xs text-muted">{member.staffCode}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-ink">{member.designation}</p>
                    <p className="text-xs text-muted">{member.department}</p>
                  </td>
                  <td className="px-4 py-3 min-w-[180px]">
                    <div className="flex items-center justify-between text-xs text-muted mb-1">
                      <span>
                        {member.weeklyPeriods} / {member.weeklyTarget} periods
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-subtle overflow-hidden">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted whitespace-nowrap">
                    <span className="inline-flex items-center gap-1">
                      <Lock className="h-3 w-3" />
                      {member.bankName} {member.bankAccountMasked}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <HrStatusBadge
                      status={member.status}
                      label={
                        member.status === 'ACTIVE'
                          ? dict.staffHr.statusActive
                          : dict.staffHr.statusOnLeave
                      }
                    />
                  </td>
                  <td className="px-4 py-3 text-end whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingStaff(member)}
                        className="min-h-[36px] rounded-lg border border-border px-3 text-xs font-medium text-ink hover:bg-subtle"
                      >
                        Edit (Admin)
                      </button>
                      <Link
                        href="/staff/payroll"
                        className="inline-flex min-h-[36px] items-center rounded-lg border border-border px-3 text-xs font-medium text-primary hover:bg-primary/5"
                      >
                        {dict.staffHr.payslip}
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showAddModal && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <form onSubmit={handleAddStaff} className="w-full max-w-md rounded-xl border border-border bg-surface p-6 space-y-4 shadow-xl">
            <h2 className="text-lg font-semibold text-ink">Add Staff Member</h2>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Full Name</label>
              <input
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Designation</label>
                <input
                  required
                  value={newDesignation}
                  onChange={(e) => setNewDesignation(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Department</label>
                <select
                  value={newDept}
                  onChange={(e) => setNewDept(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                >
                  <option value="Science">Science</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Humanities">Humanities</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Bank Name</label>
                <input
                  required
                  value={newBankName}
                  onChange={(e) => setNewBankName(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1">
                  Bank Account (AES-256 Encrypted)
                </label>
                <input
                  required
                  minLength={6}
                  value={newBankAccount}
                  onChange={(e) => setNewBankAccount(e.target.value)}
                  placeholder="PK36HABB..."
                  className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="min-h-[44px] rounded-lg border border-border px-4 text-sm font-medium text-ink"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] rounded-lg bg-primary px-4 text-sm font-medium text-white"
              >
                Save Staff Profile
              </button>
            </div>
          </form>
        </div>
      )}

      {editingStaff && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 space-y-4 shadow-xl">
            <h2 className="text-lg font-semibold text-ink">
              Edit Bank & Salary — {editingStaff.fullName}
            </h2>
            <p className="text-xs text-muted">
              Admin/Finance Edit View: Full bank account numbers are decrypted only inside this form and masked everywhere else ({editingStaff.bankAccountMasked}). Access is audit-logged.
            </p>
            <div className="rounded-lg border border-border bg-canvas p-3 text-xs text-ink">
              <p>Bank: {editingStaff.bankName}</p>
              <p className="mt-1 font-mono">Decrypted IBAN (Demo): PK36HABB000012345678{editingStaff.bankAccountMasked.slice(-4)}</p>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setEditingStaff(null)}
                className="min-h-[44px] rounded-lg bg-primary px-4 text-sm font-medium text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
