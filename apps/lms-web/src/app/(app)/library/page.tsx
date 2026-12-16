'use client';

import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Plus, Search } from 'lucide-react';
import { formatPaisaAsPkr } from '@lms/shared';
import { useI18n } from '@/lib/i18n-context';
import { DEMO_LIBRARY_ROWS, type DemoLibraryLoanRow } from '@/data/demo-milestone6b';
import { HrStatusBadge } from '@/components/hr/HrStatusBadge';
import { ConfirmHrActionDialog } from '@/components/hr/ConfirmHrActionDialog';
import { ModuleUpgradeCard } from '@/components/hr/ModuleUpgradeCard';

export default function LibraryDeskPage() {
  const { dict } = useI18n();
  const [moduleEnabled, setModuleEnabled] = useState(true);
  const [viewerRole, setViewerRole] = useState<'ADMIN_LIBRARIAN' | 'STUDENT'>('ADMIN_LIBRARIAN');
  const [rows, setRows] = useState<DemoLibraryLoanRow[]>(DEMO_LIBRARY_ROWS);
  const [search, setSearch] = useState('');
  const [returnTarget, setReturnTarget] = useState<DemoLibraryLoanRow | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const visibleRows = useMemo(() => {
    const base =
      viewerRole === 'STUDENT'
        ? rows.filter((r) => r.borrowerId === 'stu-ali' || r.status === 'AVAILABLE')
        : rows;
    const q = search.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.isbn.toLowerCase().includes(q) ||
        r.author.toLowerCase().includes(q),
    );
  }, [rows, viewerRole, search]);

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
          moduleName="Library Desk"
          currentPlanName="Starter Plan"
          description="Upgrade to the Growth or Enterprise plan to unlock Book Catalogs, Issue/Return Tracking, and Overdue Fines."
          features={[
            'ISBN & Title Catalog Management',
            'Student & Staff Issue/Return Desk',
            'Automated Overdue Fine Calculation (PKR)',
          ]}
          isInstitutionAdmin={viewerRole === 'ADMIN_LIBRARIAN'}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink">{dict.optionalModules.libraryTitle}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-border bg-surface p-1">
              <button
                type="button"
                onClick={() => setViewerRole('ADMIN_LIBRARIAN')}
                className={`rounded-md px-3 py-1 text-xs font-medium ${
                  viewerRole === 'ADMIN_LIBRARIAN' ? 'bg-primary/10 text-primary' : 'text-muted'
                }`}
              >
                Librarian / Admin
              </button>
              <button
                type="button"
                onClick={() => setViewerRole('STUDENT')}
                className={`rounded-md px-3 py-1 text-xs font-medium ${
                  viewerRole === 'STUDENT' ? 'bg-primary/10 text-primary' : 'text-muted'
                }`}
              >
                Student (Own Loans)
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

        {viewerRole === 'ADMIN_LIBRARIAN' && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-ink hover:bg-subtle whitespace-nowrap"
            >
              <span>{dict.optionalModules.addBook}</span>
            </button>
            <button
              type="button"
              onClick={() => setNotice('Issue Book modal ready — loan recorded in audit log.')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 whitespace-nowrap"
            >
              <Plus className="h-4 w-4" />
              <span>{dict.optionalModules.issueBook.replace(/^\+\s*/, '')}</span>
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
          <p className="text-xs font-medium text-muted">{dict.optionalModules.totalTitles}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">2,480</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.optionalModules.booksIssued}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">
            {rows.filter((r) => r.status !== 'AVAILABLE').length}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.optionalModules.overdueReturns}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">
            {rows.filter((r) => r.status === 'OVERDUE').length}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-muted">{dict.optionalModules.unpaidFines}</p>
          <p className="mt-2 text-2xl font-semibold text-ink">
            {formatPaisaAsPkr(rows.reduce((sum, r) => sum + r.finePaisa, 0))}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface p-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by ISBN, title, or author..."
            className="min-h-[44px] w-full rounded-lg border border-border bg-canvas ps-9 pe-3 text-sm text-ink"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[820px] text-start text-sm">
          <thead className="border-b border-border bg-canvas text-xs uppercase text-muted">
            <tr>
              <th className="px-4 py-3 text-start">ISBN & Title</th>
              <th className="px-4 py-3 text-start">Author</th>
              <th className="px-4 py-3 text-start">Copies</th>
              <th className="px-4 py-3 text-start">Borrower</th>
              <th className="px-4 py-3 text-start">Fine (PKR)</th>
              <th className="px-4 py-3 text-start">Status</th>
              <th className="px-4 py-3 text-end">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {visibleRows.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3">
                  <p className="font-medium text-ink">{row.title}</p>
                  <p className="text-xs text-muted">{row.isbn}</p>
                </td>
                <td className="px-4 py-3 text-muted">{row.author}</td>
                <td className="px-4 py-3 text-ink">
                  <span dir="ltr" className="inline-block">
                    {row.copiesLabel}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted">{row.borrowerName ?? '—'}</td>
                <td className="px-4 py-3 font-medium text-ink tabular-nums">
                  {row.finePaisa > 0 ? formatPaisaAsPkr(row.finePaisa) : 'PKR 0'}
                </td>
                <td className="px-4 py-3">
                  {row.status === 'AVAILABLE' ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Available</span>
                    </span>
                  ) : row.status === 'ISSUED' ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 px-2.5 py-1 text-xs font-medium text-blue-700 dark:text-blue-300">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Issued</span>
                    </span>
                  ) : (
                    <HrStatusBadge status="PENDING" label="Overdue" />
                  )}
                </td>
                <td className="px-4 py-3 text-end whitespace-nowrap">
                  {row.status !== 'AVAILABLE' && viewerRole === 'ADMIN_LIBRARIAN' ? (
                    <button
                      type="button"
                      onClick={() => setReturnTarget(row)}
                      className="min-h-[36px] rounded-lg border border-border px-3 text-xs font-medium text-ink hover:bg-subtle whitespace-nowrap"
                    >
                      {dict.optionalModules.returnBook}
                    </button>
                  ) : (
                    <span className="text-xs text-muted">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmHrActionDialog
        open={returnTarget !== null}
        title={
          returnTarget && returnTarget.finePaisa > 0
            ? 'Confirm Book Return & Overdue Fine Charge'
            : 'Confirm Book Return'
        }
        description="Returning this book updates available inventory and records any overdue fine (integer paisa) in the immutable audit log."
        targetSummary={
          returnTarget
            ? `${returnTarget.title} • Fine: ${formatPaisaAsPkr(returnTarget.finePaisa)}`
            : ''
        }
        confirmLabel="Confirm Return"
        destructive={(returnTarget?.finePaisa ?? 0) > 0}
        requireReason={(returnTarget?.finePaisa ?? 0) > 0}
        onCancel={() => setReturnTarget(null)}
        onConfirm={(reason) => {
          if (!returnTarget) return;
          setRows((prev) =>
            prev.map((r) =>
              r.id === returnTarget.id
                ? { ...r, status: 'AVAILABLE', borrowerName: null, finePaisa: 0 }
                : r,
            ),
          );
          setNotice(
            `Returned "${returnTarget.title}" (Fine: ${formatPaisaAsPkr(returnTarget.finePaisa)})${reason ? ` — ${reason}` : ''}.`,
          );
          setReturnTarget(null);
        }}
      />
    </div>
  );
}
