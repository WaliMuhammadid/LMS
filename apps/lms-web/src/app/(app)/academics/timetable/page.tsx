'use client';

import React, { useState } from 'react';
import { AlertTriangle, Info } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DEMO_TIMETABLE_SLOTS } from '@/data/demo-milestone2';
import { useI18n } from '@/lib/i18n-context';

const DAYS = [
  { num: 1, label: 'Monday' },
  { num: 2, label: 'Tuesday' },
  { num: 3, label: 'Wednesday' },
  { num: 4, label: 'Thursday' },
  { num: 5, label: 'Friday' },
  { num: 6, label: 'Saturday' },
];

const TIMES = ['08:00 - 08:45 AM', '08:50 - 09:35 AM'];

export default function TimetablePage() {
  const { dict } = useI18n();
  const [selectedSection, setSelectedSection] = useState('Grade 10 - Section A');
  const [conflictAlert, setConflictAlert] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.academics} / {dict.academics.timetableTitle}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">
            {dict.academics.timetableTitle}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Select section"
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            className="min-h-[44px] rounded-lg border border-border bg-surface px-3 text-sm text-ink"
          >
            <option>Grade 10 - Section A</option>
            <option>Grade 9 - Section B</option>
          </select>

          <Button
            type="button"
            onClick={() =>
              setConflictAlert('Conflict Check: Prof. Sajid is already scheduled at 08:00 AM in Room 204.')
            }
          >
            {dict.academics.addSlot}
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-amber-300 bg-amber-50 dark:border-amber-500/40 dark:bg-amber-500/10 px-4 py-3 flex items-center gap-2.5 text-sm text-amber-900 dark:text-amber-200">
        <Info className="h-4 w-4 shrink-0" />
        <span>{dict.academics.conflictBanner}</span>
      </div>

      {conflictAlert ? (
        <div role="alert" className="rounded-xl border border-red-300 bg-red-50 dark:border-red-500/40 dark:bg-red-500/15 px-4 py-3 flex items-center justify-between text-sm text-red-800 dark:text-red-200">
          <span>{conflictAlert}</span>
          <button type="button" onClick={() => setConflictAlert(null)} className="text-xs font-semibold underline">
            Dismiss
          </button>
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-surface overflow-x-auto">
        <table className="w-full min-w-[900px] text-sm text-start">
          <thead className="bg-subtle/60 border-b border-border text-xs font-semibold text-muted">
            <tr>
              <th className="px-4 py-3 text-start w-40">Time</th>
              {DAYS.map((day) => (
                <th key={day.num} className="px-4 py-3 text-start">
                  {day.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {TIMES.map((time) => (
              <tr key={time}>
                <td className="px-4 py-4 font-mono text-xs text-muted align-top">{time}</td>
                {DAYS.map((day) => {
                  const slot = DEMO_TIMETABLE_SLOTS.find((s) => s.day === day.num && s.time === time);
                  return (
                    <td key={day.num} className="p-2.5 align-top">
                      {slot ? (
                        <div
                          className={`rounded-lg border p-3 ${
                            slot.conflict
                              ? 'border-red-300 bg-red-50/70 dark:border-red-500/40 dark:bg-red-500/10'
                              : 'border-border bg-canvas'
                          }`}
                        >
                          <p className="font-semibold text-ink text-xs">{slot.subject}</p>
                          <p className="mt-1 text-xs text-muted">
                            {slot.teacher} • {slot.room}
                          </p>
                          {slot.conflict ? (
                            <div className="mt-2 inline-flex items-center gap-1 rounded bg-red-100 dark:bg-red-500/20 px-2 py-0.5 text-[11px] font-medium text-red-700 dark:text-red-300">
                              <AlertTriangle className="h-3 w-3 shrink-0" />
                              <span>{dict.academics.conflictWarning}</span>
                            </div>
                          ) : null}
                        </div>
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
