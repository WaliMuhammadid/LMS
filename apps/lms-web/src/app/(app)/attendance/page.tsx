'use client';

import React, { useMemo, useState } from 'react';
import { Bell, Check, CheckCheck, Clock, FileText, X } from 'lucide-react';
import type { AttendanceStatusValue } from '@lms/shared';
import { Button } from '@/components/ui/Button';
import { DEMO_M4_STUDENTS } from '@/data/demo-milestone4';
import { useI18n } from '@/lib/i18n-context';

export default function AttendanceSheetPage() {
  const { dict, locale, format } = useI18n();
  const [date, setDate] = useState('2026-10-14');
  const [section, setSection] = useState('Grade 10 - Section A');
  const [subject, setSubject] = useState('Daily Homeroom / MATH-101');

  const [statuses, setStatuses] = useState<Record<string, AttendanceStatusValue>>(() =>
    Object.fromEntries(DEMO_M4_STUDENTS.map((s) => [s.studentId, s.initialAttendance])),
  );
  const [notes, setNotes] = useState<Record<string, string>>(() =>
    Object.fromEntries(DEMO_M4_STUDENTS.map((s) => [s.studentId, s.initialNote])),
  );

  // Tracks students already alerted in this session so repeated saves stay strictly idempotent.
  const [alertedStudentsBySession, setAlertedStudentsBySession] = useState<Record<string, Set<string>>>({});
  const [leaveStatus, setLeaveStatus] = useState<'PENDING' | 'APPROVED' | 'DECLINED'>('PENDING');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const sessionKey = `${date}::${section}::${subject}`;
  const alreadyAlertedSet = alertedStudentsBySession[sessionKey] ?? new Set<string>();

  const counts = useMemo(() => {
    const vals = Object.values(statuses);
    return {
      PRESENT: vals.filter((v) => v === 'PRESENT').length,
      ABSENT: vals.filter((v) => v === 'ABSENT').length,
      LATE: vals.filter((v) => v === 'LATE').length,
      EXCUSED: vals.filter((v) => v === 'EXCUSED').length,
    };
  }, [statuses]);

  const pendingAlertPlan = useMemo(() => {
    const newlyAbsent = DEMO_M4_STUDENTS.filter(
      (s) => statuses[s.studentId] === 'ABSENT' && !alreadyAlertedSet.has(s.studentId),
    );
    const alreadyAlertedAbsentCount = DEMO_M4_STUDENTS.filter(
      (s) => statuses[s.studentId] === 'ABSENT' && alreadyAlertedSet.has(s.studentId),
    ).length;
    const parentsToNotify = newlyAbsent.reduce((sum, s) => sum + s.parentCount, 0);
    return { newlyAbsent, alreadyAlertedAbsentCount, parentsToNotify };
  }, [alreadyAlertedSet, statuses]);

  const handleConfirmSaveAndNotify = () => {
    const nextAlerted = new Set(alreadyAlertedSet);
    for (const s of pendingAlertPlan.newlyAbsent) {
      nextAlerted.add(s.studentId);
    }
    setAlertedStudentsBySession((prev) => ({ ...prev, [sessionKey]: nextAlerted }));
    setConfirmOpen(false);
    setSavedNotice(
      format(dict.attendance.savedSummary, {
        sent: pendingAlertPlan.parentsToNotify,
        skipped: pendingAlertPlan.alreadyAlertedAbsentCount,
      }),
    );
  };

  const markAllPresent = () => {
    setStatuses(Object.fromEntries(DEMO_M4_STUDENTS.map((s) => [s.studentId, 'PRESENT'])));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.attendance} / {section}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.attendance.title}</h1>
          <p className="text-sm text-muted">{dict.attendance.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button type="button" variant="secondary" onClick={markAllPresent}>
            <CheckCheck className="h-4 w-4" />
            <span>{dict.attendance.markAllPresent}</span>
          </Button>
          <Button type="button" onClick={() => setConfirmOpen(true)}>
            <Bell className="h-4 w-4" />
            <span>{dict.attendance.saveNotifyParents}</span>
          </Button>
        </div>
      </div>

      {savedNotice ? (
        <p className="rounded-lg bg-green-50 dark:bg-green-500/15 px-4 py-2.5 text-sm text-green-700 dark:text-green-300">
          {savedNotice}
        </p>
      ) : null}

      <div className="rounded-xl border border-border bg-surface p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <label className="block space-y-1 text-xs font-medium text-muted">
          <span>{dict.attendance.dateLabel}</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full min-h-[40px] rounded-lg border border-border bg-canvas px-3 text-sm text-ink focus:border-primary focus:outline-none"
          />
        </label>
        <label className="block space-y-1 text-xs font-medium text-muted">
          <span>{dict.attendance.sectionLabel}</span>
          <select
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="w-full min-h-[40px] rounded-lg border border-border bg-canvas px-3 text-sm text-ink focus:border-primary focus:outline-none"
          >
            <option value="Grade 10 - Section A">Grade 10 - Section A</option>
            <option value="BSCS Semester 1 - Morning">BSCS Semester 1 - Morning</option>
          </select>
        </label>
        <label className="block space-y-1 text-xs font-medium text-muted">
          <span>{dict.attendance.subjectLabel}</span>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full min-h-[40px] rounded-lg border border-border bg-canvas px-3 text-sm text-ink focus:border-primary focus:outline-none"
          >
            <option value="Daily Homeroom / MATH-101">Daily Homeroom / MATH-101</option>
            <option value="PHY-102 Physics">PHY-102 Physics</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-xl border border-border bg-surface p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted">{dict.attendance.present}</p>
            <p className="mt-1 text-2xl font-bold font-mono text-ink">{counts.PRESENT}</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
            <Check className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted">{dict.attendance.absent}</p>
            <p className="mt-1 text-2xl font-bold font-mono text-ink">{counts.ABSENT}</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300">
            <X className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted">{dict.attendance.late}</p>
            <p className="mt-1 text-2xl font-bold font-mono text-ink">{counts.LATE}</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
            <Clock className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted">{dict.attendance.excused}</p>
            <p className="mt-1 text-2xl font-bold font-mono text-ink">{counts.EXCUSED}</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-subtle text-ink">
            <FileText className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
      </div>

      {leaveStatus === 'PENDING' ? (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-ink">
              {dict.attendance.pendingLeaveTitle}: Hamza Siddiqui (10A-015) — Medical appointment, {date}
            </p>
            <p className="text-xs text-muted">Submitted by Guardian • Medical note attached</p>
          </div>
          <div className="flex items-center gap-2">
            <Button type="button" variant="secondary" onClick={() => setLeaveStatus('DECLINED')}>
              {dict.attendance.decline}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setLeaveStatus('APPROVED');
                setStatuses((prev) => ({ ...prev, 'stu-hamza': 'EXCUSED' }));
              }}
            >
              {dict.attendance.approve}
            </Button>
          </div>
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-surface overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <h2 className="text-base font-semibold text-ink">
            {dict.attendance.rosterTitle} ({section})
          </h2>
          <span className="text-xs text-muted">{DEMO_M4_STUDENTS.length}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-start">
            <thead className="bg-subtle/60 border-b border-border text-xs font-medium text-muted">
              <tr>
                <th className="px-5 py-3 text-start">{dict.gradebook.studentCol}</th>
                <th className="px-5 py-3 text-start">{dict.attendance.statusCol}</th>
                <th className="px-5 py-3 text-start">{dict.attendance.noteCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {DEMO_M4_STUDENTS.map((student) => {
                const current = statuses[student.studentId] ?? 'PRESENT';
                const alreadyAlerted = alreadyAlertedSet.has(student.studentId);
                return (
                  <tr key={student.studentId}>
                    <td className="px-5 py-3">
                      <p className="font-medium text-ink">{locale === 'ur' ? student.nameUr : student.name}</p>
                      <p className="text-xs font-mono text-muted">
                        {student.rollNo}
                        {alreadyAlerted ? ' • Alert sent' : ''}
                      </p>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {(
                          [
                            ['PRESENT', dict.attendance.present, Check, 'bg-primary text-white border-primary'],
                            ['ABSENT', dict.attendance.absent, X, 'bg-red-700 text-white border-red-700'],
                            ['LATE', dict.attendance.late, Clock, 'bg-amber-700 text-white border-amber-700'],
                            ['EXCUSED', dict.attendance.excused, FileText, 'bg-slate-700 text-white border-slate-700'],
                          ] as const
                        ).map(([code, label, Icon, activeCls]) => {
                          const isSelected = current === code;
                          return (
                            <button
                              key={code}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => setStatuses((prev) => ({ ...prev, [student.studentId]: code }))}
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 min-h-[44px] text-xs font-medium transition-colors ${
                                isSelected ? activeCls : 'border-border bg-canvas text-ink hover:bg-subtle'
                              }`}
                            >
                              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <input
                        type="text"
                        value={notes[student.studentId] ?? ''}
                        onChange={(e) => setNotes((prev) => ({ ...prev, [student.studentId]: e.target.value }))}
                        placeholder={dict.attendance.notePlaceholder}
                        className="w-full min-w-[180px] min-h-[40px] rounded-lg border border-border bg-canvas px-3 text-xs text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {confirmOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-notify-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 space-y-4 shadow-lg">
            <h2 id="confirm-notify-title" className="text-lg font-semibold text-ink">
              {dict.attendance.confirmTitle}
            </h2>
            <p className="text-sm text-muted">
              {pendingAlertPlan.parentsToNotify > 0
                ? format(dict.attendance.confirmBody, { count: pendingAlertPlan.parentsToNotify })
                : dict.attendance.confirmNoneBody}
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <Button type="button" variant="secondary" onClick={() => setConfirmOpen(false)}>
                {dict.attendance.cancel}
              </Button>
              <Button type="button" onClick={handleConfirmSaveAndNotify}>
                {dict.attendance.confirmSend}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
