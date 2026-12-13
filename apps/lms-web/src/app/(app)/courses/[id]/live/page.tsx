'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { Calendar, Play, Video } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { isEducatorRole, useUserRoles } from '@/lib/auth-role';
import { useI18n } from '@/lib/i18n-context';

const PAST_RECORDINGS = [
  { id: 'r1', title: 'Linear Graphs Review', provider: 'Google Meet', date: 'Oct 12', attendance: '34/35 Attended' },
  { id: 'r2', title: 'Polynomials Intro', provider: 'Jitsi Meet', date: 'Oct 09', attendance: '32/35 Attended' },
];

export default function LiveClassHubPage() {
  const { id } = useParams<{ id: string }>();
  const { dict } = useI18n();
  const roles = useUserRoles();
  const canSchedule = isEducatorRole(roles);
  const [tab, setTab] = useState<'upcoming' | 'recordings' | 'attendance'>('upcoming');
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.courses} / {id.toUpperCase()} / {dict.lms.tabLiveClasses}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.lms.liveClassesTitle}</h1>
          <p className="text-sm text-muted">{dict.lms.liveSubtitle}</p>
        </div>

        {canSchedule ? (
          <Button
            type="button"
            variant="secondary"
            onClick={() => setNotice('New live class scheduling drawer ready.')}
          >
            {dict.lms.scheduleLiveClass}
          </Button>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2 border-b border-border pb-1">
        {(
          [
            ['upcoming', dict.lms.upcomingSessions],
            ['recordings', dict.lms.pastRecordingsTab],
            ['attendance', dict.lms.attendanceLog],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`px-3 py-2.5 text-sm font-medium border-b-2 ${
              tab === key ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {notice ? (
        <p className="rounded-lg bg-blue-50 dark:bg-blue-500/15 px-4 py-2.5 text-sm text-blue-700 dark:text-blue-300">
          {notice}
        </p>
      ) : null}

      <div className="rounded-xl border border-border bg-surface p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="primary">Zoom Meeting</Badge>
            <Badge tone="neutral">Jitsi Fallback Ready</Badge>
            <Badge tone="success">Auto-Attendance on Join Enabled</Badge>
          </div>
          <h2 className="text-lg font-semibold text-ink">Quadratic Equations — Live Problem Solving</h2>
          <p className="text-sm text-muted flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Today, 11:00 AM • 45 min • Prof. Sajid Ali</span>
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setNotice('Attendance recorded! Opening live classroom link.')}
        >
          <Video className="h-4 w-4" />
          <span>{dict.lms.joinLiveClass}</span>
        </Button>
      </div>

      <div className="rounded-xl border border-border bg-surface overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <h2 className="text-base font-semibold text-ink">{dict.lms.pastRecordings}</h2>
          <span className="text-xs text-muted">{PAST_RECORDINGS.length}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-start">
            <thead className="bg-subtle/60 border-b border-border text-xs font-medium text-muted">
              <tr>
                <th className="px-5 py-3 text-start">{dict.lms.sessionCol}</th>
                <th className="px-5 py-3 text-start">{dict.lms.providerCol}</th>
                <th className="px-5 py-3 text-start">{dict.lms.dateCol}</th>
                <th className="px-5 py-3 text-start">{dict.lms.attendanceCol}</th>
                <th className="px-5 py-3 text-end">{dict.lms.actionCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {PAST_RECORDINGS.map((rec) => (
                <tr key={rec.id}>
                  <td className="px-5 py-3.5 font-medium text-ink">{rec.title}</td>
                  <td className="px-5 py-3.5"><Badge tone="neutral">{rec.provider}</Badge></td>
                  <td className="px-5 py-3.5 text-muted">{rec.date}</td>
                  <td className="px-5 py-3.5 text-muted">{rec.attendance}</td>
                  <td className="px-5 py-3.5 text-end">
                    <button type="button" className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                      <Play className="h-3.5 w-3.5" />
                      <span>{dict.lms.watchRecording}</span>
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
