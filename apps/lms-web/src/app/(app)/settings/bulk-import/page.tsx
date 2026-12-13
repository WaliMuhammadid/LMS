'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Download, Upload } from 'lucide-react';
import type { ImportEntity, ImportRowValidationResult } from '@lms/shared';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/lib/i18n-context';

const SAMPLE_PREVIEW: ImportRowValidationResult[] = [
  { rowNumber: 12, admissionNo: 'CGS-2026-0104', studentName: 'Amina Raza', classSection: 'Grade 9 - A', guardianPhone: '+92 300 4128891', valid: true },
  { rowNumber: 14, admissionNo: 'CGS-2026-0106', studentName: 'Bilal Ahmed', classSection: 'Grade 9 - B', guardianPhone: '0321-INVALID', valid: false, error: 'Row 14: Invalid phone format' },
  { rowNumber: 47, admissionNo: 'CGS-2026-0118', studentName: 'Hamza Siddiqui', classSection: 'Grade 9 - C', guardianPhone: '+92 345 7710293', valid: false, error: 'Row 47: Duplicate admission_no CGS-2026-0118' },
  { rowNumber: 89, admissionNo: 'CGS-2026-0159', studentName: 'Zainab Tariq', classSection: 'Grade 9 - Z', guardianPhone: '+92 301 5543210', valid: false, error: "Row 89: Section 'Z' not found in Grade 9" },
  { rowNumber: 90, admissionNo: 'CGS-2026-0160', studentName: 'Usman Farooq', classSection: 'Grade 9 - B', guardianPhone: '+92 322 8890123', valid: true },
];

export default function BulkImportPage() {
  const { dict, format } = useI18n();
  const [entity, setEntity] = useState<ImportEntity>('STUDENTS');
  const [rows, setRows] = useState<ImportRowValidationResult[]>(SAMPLE_PREVIEW);
  const [committedMessage, setCommittedMessage] = useState<string | null>(null);

  const validCount = rows.filter((r) => r.valid).length;
  const errorCount = rows.length - validCount;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const lines = text.split(/\r?\n/).filter(Boolean).slice(1);
    const parsed: ImportRowValidationResult[] = lines.map((line, i) => {
      const cols = line.split(',').map((c) => c.trim());
      const phone = cols[7] ?? '';
      const valid = /^\+92\d{10}$/.test(phone.replace(/\s+/g, ''));
      return {
        rowNumber: i + 2,
        admissionNo: cols[0] ?? '',
        studentName: cols[1] ?? '',
        classSection: `${cols[4] ?? ''} - ${cols[5] ?? ''}`,
        guardianPhone: phone,
        valid,
        ...(valid ? {} : { error: `Row ${i + 2}: Invalid phone format` }),
      };
    });
    if (parsed.length > 0) setRows(parsed);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-3">
        <Link href="/settings/branding" className="px-3 py-2 rounded-lg text-muted hover:text-ink text-sm font-medium">{dict.settings.brandingTitle}</Link>
        <Link href="/settings/roles" className="px-3 py-2 rounded-lg text-muted hover:text-ink text-sm font-medium">{dict.settings.rolesTitle}</Link>
        <Link href="/settings/audit-logs" className="px-3 py-2 rounded-lg text-muted hover:text-ink text-sm font-medium">{dict.settings.auditTitle}</Link>
        <Link href="/settings/bulk-import" className="px-3 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium">{dict.settings.bulkImportTitle}</Link>
      </div>

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-ink">{dict.imports.title}</h1>
        <p className="text-sm text-muted mt-1">{dict.imports.subtitle}</p>
      </div>

      <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-ink">{dict.imports.step1}</h2>
          <Button
            type="button"
            variant="secondary"
            onClick={() => setCommittedMessage(`Sample ${entity.toLowerCase()} template ready.`)}
          >
            <Download className="h-4 w-4" />
            <span>{dict.imports.downloadTemplate}</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(['STUDENTS', 'STAFF', 'STRUCTURE'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setEntity(item)}
              className={`rounded-lg border px-4 min-h-[44px] text-sm font-medium transition-colors ${
                entity === item ? 'border-primary bg-primary/10 text-primary' : 'border-border text-ink hover:bg-subtle'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="flex items-center justify-between rounded-lg border border-dashed border-border bg-canvas p-4 cursor-pointer hover:border-primary">
          <div className="flex items-center gap-3">
            <Upload className="h-5 w-5 text-primary" />
            <div className="text-sm">
              <p className="font-medium text-ink">grade9-admissions-2026.csv ({rows.length} rows)</p>
              <p className="text-xs text-muted">Click to choose another CSV file</p>
            </div>
          </div>
          <input type="file" accept=".csv" className="sr-only" onChange={handleFileChange} />
        </label>
      </div>

      <div className="rounded-xl border border-border bg-surface overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-ink">{dict.imports.step2}</h2>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="success">{format(dict.imports.readyBadge, { count: validCount })}</Badge>
            <Badge tone="danger">{format(dict.imports.errorsBadge, { count: errorCount })}</Badge>
            <Badge tone="neutral">{format(dict.imports.totalBadge, { count: rows.length })}</Badge>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-start">
            <thead className="bg-subtle/60 border-b border-border text-xs font-medium text-muted">
              <tr>
                <th className="px-4 py-3 text-start">Row</th>
                <th className="px-4 py-3 text-start">Admission No</th>
                <th className="px-4 py-3 text-start">Student Name</th>
                <th className="px-4 py-3 text-start">Class & Section</th>
                <th className="px-4 py-3 text-start">Guardian Phone</th>
                <th className="px-4 py-3 text-start">Validation Status / Error</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((row) => (
                <tr key={row.rowNumber} className={row.valid ? '' : 'bg-red-50/70 dark:bg-red-500/10'}>
                  <td className="px-4 py-3 font-mono text-xs">{row.rowNumber}</td>
                  <td className="px-4 py-3 font-mono text-xs">{row.admissionNo}</td>
                  <td className="px-4 py-3 font-medium text-ink">{row.studentName}</td>
                  <td className="px-4 py-3 text-muted">{row.classSection}</td>
                  <td className="px-4 py-3 font-mono text-xs" dir="ltr">{row.guardianPhone}</td>
                  <td className="px-4 py-3">
                    {row.valid ? (
                      <Badge tone="success">Valid</Badge>
                    ) : (
                      <span className="text-xs font-medium text-red-700 dark:text-red-300">{row.error}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {committedMessage ? (
        <p className="rounded-lg bg-green-50 dark:bg-green-500/15 px-4 py-2.5 text-sm text-green-700 dark:text-green-300">
          {committedMessage}
        </p>
      ) : null}

      <div className="flex items-center justify-between">
        <Button type="button" variant="secondary" onClick={() => setRows(SAMPLE_PREVIEW)}>
          {dict.imports.reupload}
        </Button>
        <Button
          type="button"
          disabled={validCount === 0}
          onClick={() => setCommittedMessage(`Committed ${validCount} valid rows (${errorCount} error rows skipped).`)}
        >
          {format(dict.imports.commitValid, { count: validCount })}
        </Button>
      </div>
    </div>
  );
}
