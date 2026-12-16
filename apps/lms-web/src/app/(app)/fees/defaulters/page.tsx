'use client';

import React, { useState } from 'react';
import { Download, Send } from 'lucide-react';
import { formatPaisaAsPkr } from '@lms/shared';
import { FeeStatusBadge } from '@/components/fees/FeeStatusBadge';
import { Button } from '@/components/ui/Button';
import { DEMO_DEFAULTERS } from '@/data/demo-milestone5a';
import { useI18n } from '@/lib/i18n-context';

export default function FeeDefaultersReportPage() {
  const { dict } = useI18n();
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(['df-1', 'df-2']));
  const [notice, setNotice] = useState<string | null>(null);

  const toggleRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.fees} / {dict.fees.defaultersReport}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.fees.defaultersTitle}</h1>
        </div>

        <div className="flex items-center gap-2.5">
          <Button type="button" variant="secondary" onClick={() => setNotice('Defaulters aging CSV exported.')}>
            <Download className="h-4 w-4" />
            <span>{dict.fees.exportExcelPdf}</span>
          </Button>
          <Button
            type="button"
            onClick={() => setNotice(`Queued fee reminders for ${selectedIds.size} selected student(s).`)}
          >
            <Send className="h-4 w-4" />
            <span>{dict.fees.sendFeeReminders}</span>
          </Button>
        </div>
      </div>

      {notice ? (
        <p className="rounded-lg bg-blue-50 dark:bg-blue-500/15 px-4 py-2.5 text-sm text-blue-700 dark:text-blue-300">
          {notice}
        </p>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          ['1–15 Days Overdue', 24000000, '14 Students'],
          ['16–30 Days Overdue', 18500000, '10 Students'],
          ['31–60 Days Overdue', 14000000, '7 Students'],
          ['60+ Days Overdue', 8000000, '4 Students'],
        ].map(([label, paisa, count]) => (
          <div key={String(label)} className="rounded-xl border border-border bg-surface p-5">
            <p className="text-xs text-muted">{label}</p>
            <p className="mt-2 text-2xl font-bold font-mono text-ink">{formatPaisaAsPkr(Number(paisa))}</p>
            <p className="mt-1 text-xs text-muted">{count}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-start">
            <thead className="bg-subtle/60 border-b border-border text-xs font-medium text-muted">
              <tr>
                <th className="px-4 py-3 text-start">Select</th>
                <th className="px-4 py-3 text-start">{dict.fees.studentLabel}</th>
                <th className="px-4 py-3 text-start">Guardian Phone</th>
                <th className="px-4 py-3 text-start">Invoice</th>
                <th className="px-4 py-3 text-start">Status</th>
                <th className="px-4 py-3 text-end">Balance Due</th>
                <th className="px-4 py-3 text-end">Last Reminder</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {DEMO_DEFAULTERS.map((row) => (
                <tr key={row.id} className="hover:bg-subtle/20">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      aria-label={`Select ${row.studentName}`}
                      checked={selectedIds.has(row.id)}
                      onChange={() => toggleRow(row.id)}
                      className="h-4 w-4 accent-primary"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-ink">{row.studentName}</p>
                    <p className="text-xs font-mono text-muted">{row.rollNo}</p>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted">{row.guardianPhone}</td>
                  <td className="px-4 py-3 font-mono text-xs text-ink">{row.invoiceNo}</td>
                  <td className="px-4 py-3">
                    <FeeStatusBadge status="OVERDUE" />
                    <span className="ms-2 text-xs text-muted">{row.daysOverdue}d</span>
                  </td>
                  <td className="px-4 py-3 text-end font-mono font-semibold text-ink">
                    {formatPaisaAsPkr(row.balancePaisa)}
                  </td>
                  <td className="px-4 py-3 text-end text-xs text-muted">{row.lastReminder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
