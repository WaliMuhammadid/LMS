'use client';

import React, { useState } from 'react';
import { AlertCircle, Download, FileSpreadsheet, FileText, Lock, Sparkles } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { DEMO_REPORT_CARDS } from '@/data/demo-milestone6a';
import { HrStatusBadge } from '@/components/hr/HrStatusBadge';

interface GeneratedReportRow {
  id: string;
  name: string;
  format: 'PDF' | 'XLSX';
  timestamp: string;
  status: 'READY' | 'GENERATING';
}

export default function ReportsHubPage() {
  const { dict } = useI18n();
  const [format, setFormat] = useState<'PDF' | 'XLSX'>('PDF');
  const [planError, setPlanError] = useState<string | null>(
    'Library & Transport Analytics reports require the Growth or Enterprise plan (MODULE_NOT_IN_PLAN).',
  );
  const [auditNotice, setAuditNotice] = useState<string | null>(null);
  const [jobs, setJobs] = useState<GeneratedReportRow[]>([
    {
      id: 'rep-1',
      name: 'Grade 10 — Fall Term 2026 Transcripts',
      format: 'PDF',
      timestamp: '2026-11-24 10:42',
      status: 'READY',
    },
    {
      id: 'rep-2',
      name: 'Staff Payroll & Leave Summary (Masked Bank)',
      format: 'XLSX',
      timestamp: '2026-11-24 10:38',
      status: 'READY',
    },
  ]);

  const handleGenerate = (title: string, planGated: boolean) => {
    if (planGated) {
      setPlanError(
        `MODULE_NOT_IN_PLAN: "${title}" is not included in your current subscription plan. Upgrade to Growth or Enterprise to unlock.`,
      );
      return;
    }

    const next: GeneratedReportRow = {
      id: `rep-${Date.now()}`,
      name: title,
      format,
      timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
      status: 'READY',
    };
    setJobs((prev) => [next, ...prev]);
    setAuditNotice(
      `Report "${title}" (${format}) generated and logged in the immutable audit log.`,
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink">{dict.reportsHub.title}</h1>
          <p className="mt-1 text-sm text-muted">{dict.reportsHub.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-border bg-surface p-1">
            {(['PDF', 'XLSX'] as const).map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setFormat(fmt)}
                className={`min-h-[36px] rounded-md px-3 text-xs font-medium ${
                  format === fmt ? 'bg-primary/10 text-primary' : 'text-muted'
                }`}
              >
                {fmt === 'PDF' ? 'PDF' : 'Excel XLSX'}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => handleGenerate('Unified Institutional Summary', false)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 whitespace-nowrap"
          >
            <FileText className="h-4 w-4" />
            <span>{dict.reportsHub.generateReport}</span>
          </button>
        </div>
      </div>

      {planError && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-950/30 px-4 py-3">
          <div className="flex items-start gap-2.5 text-sm text-amber-900 dark:text-amber-200">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">{dict.reportsHub.upgradeBannerTitle} </span>
              <span>{planError}</span>
            </div>
          </div>
          <button
            type="button"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-amber-400 bg-surface px-3 text-xs font-medium text-ink whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            <span>{dict.reportsHub.viewPlans}</span>
          </button>
        </div>
      )}

      {auditNotice && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
          {auditNotice}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {DEMO_REPORT_CARDS.map((card) => (
          <div
            key={card.type}
            className="flex flex-col justify-between rounded-xl border border-border bg-surface p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {card.planGated ? <Lock className="h-4 w-4" /> : <FileSpreadsheet className="h-4 w-4" />}
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="rounded bg-canvas px-2 py-0.5 text-[11px] font-medium text-muted border border-border">
                    PDF
                  </span>
                  <span className="rounded bg-canvas px-2 py-0.5 text-[11px] font-medium text-muted border border-border">
                    XLSX
                  </span>
                </div>
              </div>
              <h2 className="mt-3 text-base font-semibold text-ink">{card.title}</h2>
              <p className="mt-1 text-xs text-muted">{card.desc}</p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
              <span className="text-xs text-muted">
                {card.planGated ? 'MODULE_NOT_IN_PLAN' : 'Included in plan'}
              </span>
              <button
                type="button"
                onClick={() => handleGenerate(card.title, card.planGated)}
                className="min-h-[36px] rounded-lg border border-border px-3 text-xs font-medium text-ink hover:bg-subtle whitespace-nowrap"
              >
                {dict.reportsHub.configureExport}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-surface">
        <div className="border-b border-border px-5 py-4">
          <h2 className="text-base font-semibold text-ink">{dict.reportsHub.recentReports}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead className="border-b border-border bg-canvas text-xs uppercase text-muted">
              <tr>
                <th className="px-4 py-3 text-start">Report Name</th>
                <th className="px-4 py-3 text-start">Format</th>
                <th className="px-4 py-3 text-start">Generated At</th>
                <th className="px-4 py-3 text-start">Status</th>
                <th className="px-4 py-3 text-end">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {jobs.map((job) => (
                <tr key={job.id}>
                  <td className="px-4 py-3 font-medium text-ink">{job.name}</td>
                  <td className="px-4 py-3 text-xs text-muted">{job.format}</td>
                  <td className="px-4 py-3 text-xs text-muted">{job.timestamp}</td>
                  <td className="px-4 py-3">
                    <HrStatusBadge
                      status={job.status}
                      label={
                        job.status === 'READY'
                          ? dict.reportsHub.statusReady
                          : dict.reportsHub.statusGenerating
                      }
                    />
                  </td>
                  <td className="px-4 py-3 text-end whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() =>
                        setAuditNotice(
                          `Downloaded "${job.name}" (${job.format}) — download event recorded in audit log.`,
                        )
                      }
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium text-primary hover:bg-primary/5 whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{dict.reportsHub.download}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
