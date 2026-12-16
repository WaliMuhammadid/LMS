'use client';

import React, { useState } from 'react';
import { CheckCircle2, Download, GraduationCap } from 'lucide-react';
import { resolveGradeBand } from '@lms/shared';
import { GradeStatusBadge } from '@/components/gradebook/GradeStatusBadge';
import { Button } from '@/components/ui/Button';
import { DEMO_REPORT_SUBJECTS_COLLEGE, DEMO_REPORT_SUBJECTS_K12 } from '@/data/demo-milestone4';
import { useI18n } from '@/lib/i18n-context';

export default function ReportCardPreviewPage() {
  const { dict, locale } = useI18n();
  const [mode, setMode] = useState<'K12' | 'COLLEGE'>('K12');
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);

  const subjects = mode === 'K12' ? DEMO_REPORT_SUBJECTS_K12 : DEMO_REPORT_SUBJECTS_COLLEGE;
  const institutionName = mode === 'K12' ? 'Crescent Grammar School' : 'Beaconhouse Tech College';
  const overallPct =
    subjects.reduce((sum, s) => sum + (s.obtained / s.total) * 100, 0) / subjects.length;
  const weightedGpa =
    subjects.reduce((sum, s) => sum + resolveGradeBand((s.obtained / s.total) * 100).gradePoint * s.credits, 0) /
    subjects.reduce((sum, s) => sum + s.credits, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.gradebook} / {dict.gradebook.reportCardTitle}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.gradebook.reportCardTitle}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg border border-border bg-surface p-1">
            <button
              type="button"
              onClick={() => setMode('K12')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                mode === 'K12' ? 'bg-subtle text-ink shadow-sm' : 'text-muted hover:text-ink'
              }`}
            >
              {dict.gradebook.k12View}
            </button>
            <button
              type="button"
              onClick={() => setMode('COLLEGE')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                mode === 'COLLEGE' ? 'bg-subtle text-ink shadow-sm' : 'text-muted hover:text-ink'
              }`}
            >
              {dict.gradebook.collegeView}
            </button>
          </div>

          <Button
            type="button"
            onClick={() => {
              setPdfNotice('Official PDF ready (/api/v1/report-cards/term-1/stu-ali/pdf).');
              if (typeof window !== 'undefined' && typeof window.print === 'function') {
                // Keep non-blocking in headless test environments.
              }
            }}
          >
            <Download className="h-4 w-4" />
            <span>{dict.gradebook.downloadOfficialPdf}</span>
          </Button>
        </div>
      </div>

      {pdfNotice ? (
        <p className="rounded-lg bg-blue-50 dark:bg-blue-500/15 px-4 py-2.5 text-sm text-blue-700 dark:text-blue-300">
          {pdfNotice}
        </p>
      ) : null}

      <article className="mx-auto max-w-4xl rounded-xl border border-border bg-surface p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-ink">{institutionName}</h2>
              <p className="text-xs text-muted">
                {mode === 'K12' ? dict.gradebook.officialSubtitle : dict.gradebook.transcriptSubtitle}
              </p>
            </div>
          </div>

          <div className="text-end text-xs text-muted font-mono">
            <p>Ref: {mode === 'K12' ? 'CGS-RC-2026-0412' : 'BTC-TR-2026-0001'}</p>
            <p>Issued: Dec 18, 2026</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-xl border border-border bg-canvas p-4 text-sm">
          <div>
            <p className="text-xs text-muted">{dict.gradebook.studentCol}</p>
            <p className="font-semibold text-ink">{mode === 'K12' ? 'Ali Raza' : 'Hamza Tariq'}</p>
          </div>
          <div>
            <p className="text-xs text-muted">Roll No</p>
            <p className="font-mono font-semibold text-ink">{mode === 'K12' ? 'CGS-2026-0412' : 'BTC-2026-0001'}</p>
          </div>
          <div>
            <p className="text-xs text-muted">{dict.attendance.sectionLabel}</p>
            <p className="font-semibold text-ink">{mode === 'K12' ? 'Grade 10 — Section A' : 'BSCS Semester 1'}</p>
          </div>
          <div>
            <p className="text-xs text-muted">{dict.lms.attendanceRate}</p>
            <p className="font-mono font-semibold text-ink">94%</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-start">
            <thead className="border-b border-border text-xs font-medium text-muted">
              <tr>
                <th className="py-2.5 pe-3 text-start">{dict.gradebook.subjectCol}</th>
                <th className="py-2.5 px-2 text-end">{mode === 'K12' ? dict.gradebook.totalMarksCol : dict.gradebook.creditHoursCol}</th>
                <th className="py-2.5 px-2 text-end">{dict.gradebook.obtainedCol}</th>
                <th className="py-2.5 px-2 text-center">{dict.gradebook.letterGradeCol}</th>
                <th className="py-2.5 px-2 text-center">{dict.gradebook.gradeStatusCol}</th>
                <th className="py-2.5 px-2 text-end">{dict.gradebook.gradePointsCol}</th>
                <th className="py-2.5 ps-3 text-start">{dict.gradebook.remarkCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {subjects.map((sub) => {
                const pct = (sub.obtained / sub.total) * 100;
                const band = resolveGradeBand(pct);
                return (
                  <tr key={sub.subject}>
                    <td className="py-3 pe-3 font-medium text-ink">{locale === 'ur' ? sub.subjectUr : sub.subject}</td>
                    <td className="py-3 px-2 text-end font-mono text-muted">{mode === 'K12' ? sub.total : sub.credits}</td>
                    <td className="py-3 px-2 text-end font-mono font-semibold text-ink">{sub.obtained}</td>
                    <td className="py-3 px-2 text-center font-mono font-semibold text-primary">{band.letterGrade}</td>
                    <td className="py-3 px-2 text-center">
                      <GradeStatusBadge statusLabel={band.statusLabel} />
                    </td>
                    <td className="py-3 px-2 text-end font-mono text-ink">{band.gradePoint.toFixed(2)}</td>
                    <td className="py-3 ps-3 text-xs text-muted">{sub.remark}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-xl border border-border bg-canvas p-4">
          <div>
            <p className="text-xs text-muted">{dict.gradebook.overallScore}</p>
            <p className="text-lg font-bold font-mono text-ink">{overallPct.toFixed(1)}%</p>
          </div>
          <div>
            <p className="text-xs text-muted">{dict.gradebook.cumulativeGpa}</p>
            <p className="text-lg font-bold font-mono text-ink">{weightedGpa.toFixed(2)} / 4.00</p>
          </div>
          <div>
            <p className="text-xs text-muted">{dict.gradebook.classStanding}</p>
            <p className="text-lg font-bold text-ink">3rd / 35</p>
          </div>
          <div>
            <p className="text-xs text-muted">{dict.gradebook.promotionStatus}</p>
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-green-50 dark:bg-green-500/15 px-2.5 py-0.5 text-xs font-semibold text-green-700 dark:text-green-300">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.gradebook.promoted}</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 pt-6 text-xs text-muted">
          <div className="border-t border-border pt-2 flex justify-between">
            <span className="font-medium text-ink">{dict.gradebook.classTeacherSig}</span>
            <span>Date: __________</span>
          </div>
          <div className="border-t border-border pt-2 flex justify-between">
            <span className="font-medium text-ink">{dict.gradebook.principalSig}</span>
            <span>Official Stamp</span>
          </div>
        </div>
      </article>
    </div>
  );
}
