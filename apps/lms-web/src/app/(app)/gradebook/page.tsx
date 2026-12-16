'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Download, Eye, Search, SlidersHorizontal, Upload } from 'lucide-react';
import { computeWeightedPercentage, resolveGradeBand } from '@lms/shared';
import { GradeStatusBadge } from '@/components/gradebook/GradeStatusBadge';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DEMO_GRADEBOOK_ASSESSMENTS, DEMO_M4_STUDENTS } from '@/data/demo-milestone4';
import { useI18n } from '@/lib/i18n-context';

export default function GradebookGridPage() {
  const { dict, locale } = useI18n();
  const [search, setSearch] = useState('');
  const [term, setTerm] = useState('Term 1 2026');
  const [scoresByStudent, setScoresByStudent] = useState<Record<string, Record<string, number>>>(() =>
    Object.fromEntries(DEMO_M4_STUDENTS.map((s) => [s.studentId, { ...s.scores }])),
  );
  const [notice, setNotice] = useState<string | null>(null);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DEMO_M4_STUDENTS.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.nameUr.includes(q) ||
        s.rollNo.toLowerCase().includes(q),
    ).map((student) => {
      const studentScores = scoresByStudent[student.studentId] ?? student.scores;
      const weightedPct = computeWeightedPercentage(
        DEMO_GRADEBOOK_ASSESSMENTS.map((a) => ({
          score: studentScores[a.key] ?? 0,
          maxScore: a.maxScore,
          weightPercent: a.weightPercent,
        })),
      );
      const band = resolveGradeBand(weightedPct);
      return { student, studentScores, weightedPct, band };
    });
  }, [scoresByStudent, search]);

  const handleScoreChange = (studentId: string, key: string, rawVal: string) => {
    const parsed = Math.max(0, Math.min(100, Number(rawVal) || 0));
    setScoresByStudent((prev) => ({
      ...prev,
      [studentId]: { ...(prev[studentId] ?? {}), [key]: parsed },
    }));
  };

  const handleExportCsv = () => {
    const header = ['Roll No', 'Student', ...DEMO_GRADEBOOK_ASSESSMENTS.map((a) => a.label), 'Weighted %', 'Grade', 'Status', 'GPA'];
    const lines = [
      header.join(','),
      ...rows.map(({ student, studentScores, weightedPct, band }) =>
        [
          student.rollNo,
          `"${student.name}"`,
          ...DEMO_GRADEBOOK_ASSESSMENTS.map((a) => studentScores[a.key] ?? 0),
          weightedPct,
          band.letterGrade,
          band.statusLabel,
          band.gradePoint.toFixed(1),
        ].join(','),
      ),
    ];
    setNotice(`CSV prepared (${rows.length} students, ${lines.length - 1} records).`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.gradebook} / MATH-101
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.gradebook.title}</h1>
          <p className="text-sm text-muted">{dict.gradebook.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/gradebook/report-card"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 min-h-[44px] text-sm font-medium text-ink hover:bg-subtle transition-colors"
          >
            <Eye className="h-4 w-4 text-muted" />
            <span>{dict.gradebook.previewReportCard}</span>
          </Link>
          <Button type="button" variant="secondary" onClick={handleExportCsv}>
            <Download className="h-4 w-4" />
            <span>{dict.gradebook.exportCsvPdf}</span>
          </Button>
          <Button type="button" onClick={() => setNotice(dict.gradebook.gradesReleasedMsg)}>
            <Upload className="h-4 w-4" />
            <span>{dict.gradebook.releaseFinalGrades}</span>
          </Button>
        </div>
      </div>

      {notice ? (
        <p className="rounded-lg bg-green-50 dark:bg-green-500/15 px-4 py-2.5 text-sm text-green-700 dark:text-green-300">
          {notice}
        </p>
      ) : null}

      <div className="rounded-xl border border-border bg-surface p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label={dict.gradebook.termLabel}
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            className="min-h-[40px] rounded-lg border border-border bg-canvas px-3 text-sm text-ink focus:border-primary focus:outline-none"
          >
            <option value="Term 1 2026">{dict.gradebook.termLabel}</option>
            <option value="Term 2 2026">Term 2 2026</option>
          </select>

          <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-subtle px-3 min-h-[40px] text-xs font-medium text-ink">
            <SlidersHorizontal className="h-3.5 w-3.5 text-muted" />
            <span>{dict.gradebook.scaleLabel}</span>
          </span>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={dict.gradebook.searchStudentPlaceholder}
            aria-label={dict.gradebook.searchStudentPlaceholder}
            className="w-full min-h-[40px] rounded-lg border border-border bg-canvas ps-9 pe-3 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface overflow-hidden">
        <div className="overflow-x-auto" data-testid="gradebook-scroll-container">
          <table className="w-full text-sm text-start border-collapse">
            <thead className="bg-subtle/60 border-b border-border text-xs font-medium text-muted">
              <tr>
                <th className="sticky start-0 z-10 bg-subtle px-4 py-3 text-start min-w-[175px] border-e border-border">
                  {dict.gradebook.studentCol}
                </th>
                {DEMO_GRADEBOOK_ASSESSMENTS.map((a) => (
                  <th key={a.key} className="px-3 py-3 text-center min-w-[110px]">
                    <div className="text-ink font-semibold">{a.label}</div>
                    <div className="text-[11px] text-muted">({a.weightPercent}%)</div>
                  </th>
                ))}
                <th className="sticky end-0 z-10 bg-subtle px-3 py-3 text-center min-w-[115px] border-s border-border">
                  {dict.gradebook.weightedTotalCol}
                </th>
                <th className="px-3 py-3 text-center min-w-[95px]">{dict.gradebook.letterGradeCol}</th>
                <th className="px-3 py-3 text-center min-w-[125px]">{dict.gradebook.gradeStatusCol}</th>
                <th className="px-3 py-3 text-end min-w-[75px]">{dict.gradebook.gpaCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map(({ student, studentScores, weightedPct, band }) => (
                <tr key={student.studentId} className="hover:bg-subtle/20">
                  <td className="sticky start-0 z-10 bg-surface px-4 py-2.5 border-e border-border">
                    <p className="font-medium text-ink">{locale === 'ur' ? student.nameUr : student.name}</p>
                    <p className="text-xs font-mono text-muted">{student.rollNo}</p>
                  </td>
                  {DEMO_GRADEBOOK_ASSESSMENTS.map((a) => (
                    <td key={a.key} className="px-3 py-2.5 text-center">
                      <input
                        type="number"
                        min={0}
                        max={a.maxScore}
                        aria-label={`${student.name} ${a.label}`}
                        value={studentScores[a.key] ?? 0}
                        onChange={(e) => handleScoreChange(student.studentId, a.key, e.target.value)}
                        className="w-20 min-h-[38px] rounded-lg border border-border bg-canvas px-2 text-center font-mono text-sm text-ink focus:border-primary focus:outline-none"
                      />
                    </td>
                  ))}
                  <td className="sticky end-0 z-10 bg-surface px-3 py-2.5 text-center font-mono font-semibold text-ink border-s border-border">
                    {weightedPct.toFixed(1)}%
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    <Badge tone={band.statusLabel === 'FAIL' ? 'danger' : 'primary'}>{band.letterGrade}</Badge>
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    <GradeStatusBadge statusLabel={band.statusLabel} />
                  </td>
                  <td className="px-3 py-2.5 text-end font-mono font-semibold text-ink">
                    {band.gradePoint.toFixed(1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs text-muted bg-canvas/50">
          <span>
            {rows.length} / {DEMO_M4_STUDENTS.length} {dict.lms.studentsLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span>{dict.gradebook.autoSavedNote}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
