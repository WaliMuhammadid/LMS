'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { ChevronLeft, ChevronRight, Download, FileText, RotateCcw } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/lib/i18n-context';

export default function AssignmentGraderPage() {
  const { id } = useParams<{ id: string }>();
  const { dict } = useI18n();
  const [methodology, setMethodology] = useState(18);
  const [graphs, setGraphs] = useState(19);
  const [analysis, setAnalysis] = useState(9);
  const [feedback, setFeedback] = useState(
    'Well-structured lab report, Ali. Your L vs. T² graph is cleanly plotted and g = 9.77 m/s² is within 0.5% of the accepted value.',
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const totalScore = methodology + graphs + analysis;

  return (
    <div className="space-y-6">
      <p className="text-xs text-muted">
        {dict.dashboard.breadcrumbHome} / {dict.nav.courses} / {id.toUpperCase()} / Lab Report 2
      </p>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center rounded-lg border border-border bg-surface">
            <button
              type="button"
              aria-label={dict.lms.previous}
              className="px-3 min-h-[40px] text-muted hover:text-ink border-e border-border"
            >
              <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
            </button>
            <span className="px-4 text-sm font-medium text-ink">Ali Raza • CGS-2026-0412</span>
            <button
              type="button"
              aria-label={dict.lms.nextQuestion}
              className="px-3 min-h-[40px] text-muted hover:text-ink border-s border-border"
            >
              <ChevronRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </div>
          <Badge tone="success">Attempt 1 • Submitted On Time</Badge>
        </div>

        <Button type="button" onClick={() => setStatusMessage(`Grade released (${totalScore}/50) to Ali Raza.`)}>
          {dict.lms.saveReleaseGrade}
        </Button>
      </div>

      {statusMessage ? (
        <p className="rounded-lg bg-green-50 dark:bg-green-500/15 px-4 py-2.5 text-sm text-green-700 dark:text-green-300">
          {statusMessage}
        </p>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl border border-border bg-surface p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="text-base font-semibold text-ink">{dict.lms.studentSubmission}</h2>
            <span className="text-xs text-muted">Submitted Oct 14 • 09:42 AM</span>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-ink">
            <p className="font-semibold">Simple Pendulum Period &amp; Gravitational Acceleration Lab</p>
            <p className="text-muted">
              Objective: Investigate the relationship between string length <var className="not-italic font-semibold text-ink">L</var> and
              period of oscillation <var className="not-italic font-semibold text-ink">T</var>, measuring 20 oscillations across 5 lengths from 0.40 m to 1.20 m.
            </p>
            <div dir="ltr" className="rounded-lg border border-border bg-canvas p-3 font-mono text-xs text-ink">
              <var className="not-italic font-semibold">g</var> = (4 × π<sup>2</sup>) / 4.04 s<sup>2</sup>/m ≈ 9.77 m/s<sup>2</sup> (Error: 0.41%)
            </div>
          </div>

          <div className="rounded-lg border border-border bg-canvas p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <FileText className="h-6 w-6 text-red-600 dark:text-red-400" />
              <div>
                <p className="text-sm font-medium text-ink">AliRaza_Pendulum_Lab.pdf</p>
                <p className="text-xs text-muted">2.4 MB • PDF Attachment</p>
              </div>
            </div>
            <Button type="button" variant="secondary" className="min-h-[38px] text-xs">
              <Download className="h-3.5 w-3.5" />
              <span>{dict.lms.download}</span>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-border bg-surface p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="text-base font-semibold text-ink">{dict.lms.gradingRubric}</h2>
            <span className="text-xs text-muted">{dict.lms.criteriaLabel}</span>
          </div>

          <div className="space-y-4">
            <label className="block space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="font-medium text-ink">{dict.lms.methodology}</span>
                <span className="font-mono text-xs text-muted">{methodology} / 20</span>
              </div>
              <input
                type="range"
                min={0}
                max={20}
                value={methodology}
                onChange={(e) => setMethodology(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </label>

            <label className="block space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="font-medium text-ink">{dict.lms.dataGraphs}</span>
                <span className="font-mono text-xs text-muted">{graphs} / 20</span>
              </div>
              <input
                type="range"
                min={0}
                max={20}
                value={graphs}
                onChange={(e) => setGraphs(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </label>

            <label className="block space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="font-medium text-ink">{dict.lms.analysis}</span>
                <span className="font-mono text-xs text-muted">{analysis} / 10</span>
              </div>
              <input
                type="range"
                min={0}
                max={10}
                value={analysis}
                onChange={(e) => setAnalysis(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </label>
          </div>

          <div className="rounded-lg bg-subtle/60 px-4 py-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-ink">{dict.lms.totalScore}</span>
            <span className="text-lg font-bold font-mono text-primary">{totalScore} / 50</span>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="teacher-feedback" className="text-sm font-medium text-ink">
              {dict.lms.teacherFeedback}
            </label>
            <textarea
              id="teacher-feedback"
              rows={4}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="w-full rounded-lg border border-border bg-canvas p-3 text-sm text-ink focus:border-primary focus:outline-none"
            />
          </div>

          <Button
            type="button"
            variant="secondary"
            fullWidth
            onClick={() => setStatusMessage('Resubmission requested from student.')}
          >
            <RotateCcw className="h-4 w-4" />
            <span>{dict.lms.requestResubmission}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
