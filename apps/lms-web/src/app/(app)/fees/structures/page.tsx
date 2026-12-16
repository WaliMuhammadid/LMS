'use client';

import React, { useState } from 'react';
import { FileText, Percent, Plus, Trash2 } from 'lucide-react';
import { formatPaisaAsPkr, sumPaisa } from '@lms/shared';
import { ActionReasonDialog } from '@/components/fees/ActionReasonDialog';
import { Button } from '@/components/ui/Button';
import { DEMO_FEE_LINE_ITEMS } from '@/data/demo-milestone5a';
import { useI18n } from '@/lib/i18n-context';

export default function FeeStructuresBulkPage() {
  const { dict, locale, format } = useI18n();
  const [items, setItems] = useState(DEMO_FEE_LINE_ITEMS);
  const [waiverPaisa, setWaiverPaisa] = useState(1850000);
  const [waiveOpen, setWaiveOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const studentCount = 35;
  const perStudentPaisa = sumPaisa(items.map((i) => i.amountPaisa));
  const netCollectiblePaisa = Math.max(0, perStudentPaisa * studentCount - waiverPaisa);

  const handleAddLine = () => {
    setItems((prev) => [
      ...prev,
      { id: `li-${prev.length + 1}`, title: 'Sports & Activity Fee', titleUr: 'کھیل و سرگرمی فیس', amountPaisa: 100000 },
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.fees} / {dict.fees.structuresTitle}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.fees.structuresTitle}</h1>
          <p className="text-sm text-muted">{dict.fees.structuresSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button type="button" variant="secondary" onClick={() => setWaiveOpen(true)}>
            <Percent className="h-4 w-4" />
            <span>{dict.fees.waiveFee}</span>
          </Button>
          <Button
            type="button"
            onClick={() =>
              setNotice(
                `Generated ${studentCount} invoices (${formatPaisaAsPkr(netCollectiblePaisa)} net total) and logged to AuditLog.`,
              )
            }
          >
            <FileText className="h-4 w-4" />
            <span>{format(dict.fees.generateInvoicesBtn, { count: studentCount })}</span>
          </Button>
        </div>
      </div>

      {notice ? (
        <p className="rounded-lg bg-green-50 dark:bg-green-500/15 px-4 py-2.5 text-sm text-green-700 dark:text-green-300">
          {notice}
        </p>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-xl border border-border bg-surface p-6 space-y-5">
          <h2 className="text-base font-semibold text-ink">Fee Structure Configuration</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-muted">Term</span>
              <input
                type="text"
                readOnly
                value="Term 1 2026"
                className="w-full min-h-[40px] rounded-lg border border-border bg-canvas px-3 text-ink"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-muted">Class / Section Target</span>
              <input
                type="text"
                readOnly
                value="Grade 10 - Section A"
                className="w-full min-h-[40px] rounded-lg border border-border bg-canvas px-3 text-ink"
              />
            </label>
          </div>

          <div className="overflow-x-auto border border-border rounded-xl">
            <table className="w-full text-sm text-start">
              <thead className="bg-subtle/60 border-b border-border text-xs font-medium text-muted">
                <tr>
                  <th className="px-4 py-2.5 text-start">Fee Head</th>
                  <th className="px-4 py-2.5 text-end">{dict.fees.amountLabel} (PKR)</th>
                  <th className="px-4 py-2.5 text-end">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {items.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-2.5 font-medium text-ink">{locale === 'ur' ? item.titleUr : item.title}</td>
                    <td className="px-4 py-2.5 text-end font-mono text-ink">{formatPaisaAsPkr(item.amountPaisa)}</td>
                    <td className="px-4 py-2.5 text-end">
                      <button
                        type="button"
                        aria-label={`Remove ${item.title}`}
                        onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                        className="text-muted hover:text-red-600 p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                <tr className="bg-subtle/30 font-semibold">
                  <td className="px-4 py-3 text-ink">Total per student</td>
                  <td className="px-4 py-3 text-end font-mono text-primary">{formatPaisaAsPkr(perStudentPaisa)}</td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={handleAddLine}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Line Item</span>
          </button>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-border bg-surface p-6 space-y-5">
          <h2 className="text-base font-semibold text-ink">Bulk Generation Dry-Run Summary</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Eligible Active Students</span>
              <span className="font-mono font-semibold text-ink">{studentCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Sibling / Merit Waivers Applied</span>
              <span className="font-mono font-semibold text-red-700 dark:text-red-300">- {formatPaisaAsPkr(waiverPaisa)}</span>
            </div>
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 flex items-center justify-between">
              <span className="font-semibold text-ink">Net Collectible Total</span>
              <span className="text-lg font-bold font-mono text-primary">{formatPaisaAsPkr(netCollectiblePaisa)}</span>
            </div>
          </div>
        </div>
      </div>

      <ActionReasonDialog
        open={waiveOpen}
        actionTitle={dict.fees.waiveFee}
        studentName="Ali Raza (10A-018)"
        amountPaisa={500000}
        onCancel={() => setWaiveOpen(false)}
        onConfirm={(reason) => {
          setWaiverPaisa((prev) => prev + 500000);
          setWaiveOpen(false);
          setNotice(`Applied PKR 5,000 fee waiver for Ali Raza. Audit reason: "${reason}".`);
        }}
      />
    </div>
  );
}
