'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, Calendar, CheckSquare, ClipboardList, Video } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { Badge } from '@/components/ui/Badge';
import { useI18n } from '@/lib/i18n-context';

const SCHEDULE_ITEMS = [
  { time: '09:00 AM – 09:45 AM', title: 'Physics • Grade 10-A', meta: 'Room 204 • Mechanics & Motion', nextUp: true, courseId: 'phy-102' },
  { time: '11:15 AM – 12:00 PM', title: 'Mathematics • Grade 9-B', meta: 'Room 108 • Quadratic Equations', nextUp: false, courseId: 'math-101' },
  { time: '01:30 PM – 02:15 PM', title: 'General Science • Grade 8-A', meta: 'Lab 2 • Chemical Reactions', nextUp: false, courseId: 'phy-102' },
];

const UNGRADED_QUEUE = [
  { id: 'lab-2', title: 'Physics Lab Report', className: 'Grade 10-A', pending: '12 pending', courseId: 'phy-102' },
  { id: 'alg-1', title: 'Algebra Problem Set', className: 'Grade 9-B', pending: '6 pending', courseId: 'math-101' },
];

export default function TeacherDashboardPage() {
  const { dict } = useI18n();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.dashboard}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.lms.teacherTitle}</h1>
          <p className="text-sm text-muted">Term 1 • 2026-2027</p>
        </div>

        <Link
          href="/courses/math-101"
          className="inline-flex items-center justify-center rounded-lg bg-primary px-4 min-h-[44px] text-sm font-medium text-white hover:bg-primary-hover"
        >
          {dict.lms.createAssignment}
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label={dict.lms.assignedCourses} value="4" meta="Active" icon={<BookOpen className="h-4 w-4" />} tone="primary" />
        <StatCard label={dict.lms.ungradedSubmissions} value="18" meta="Pending" icon={<ClipboardList className="h-4 w-4" />} />
        <StatCard label={dict.lms.classesToday} value="3" meta="Scheduled" icon={<Calendar className="h-4 w-4" />} />
        <StatCard label={dict.lms.avgAttendance} value="93%" meta="On track" icon={<CheckSquare className="h-4 w-4" />} tone="primary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-surface p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-ink">{dict.lms.todaysSchedule}</h2>
            <span className="text-xs text-muted">3 Sessions</span>
          </div>
          <div className="divide-y divide-border">
            {SCHEDULE_ITEMS.map((item) => (
              <div key={item.title} className="py-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-muted">{item.time}</p>
                  <p className="text-sm font-semibold text-ink mt-0.5">{item.title}</p>
                  <p className="text-xs text-muted">{item.meta}</p>
                </div>
                {item.nextUp ? (
                  <Link
                    href={`/courses/${item.courseId}/live`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 min-h-[40px] text-xs font-medium text-ink hover:bg-subtle"
                  >
                    <Video className="h-3.5 w-3.5 text-primary" />
                    <span>Start Class</span>
                  </Link>
                ) : (
                  <Badge tone="neutral">Scheduled</Badge>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-ink">{dict.lms.ungradedQueue}</h2>
            <span className="text-xs text-muted">18 Pending</span>
          </div>
          <div className="divide-y divide-border text-sm">
            {UNGRADED_QUEUE.map((row) => (
              <div key={row.id} className="py-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-ink">{row.title}</p>
                  <p className="text-xs text-muted">{row.className}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge tone="primary">{row.pending}</Badge>
                  <Link
                    href={`/courses/${row.courseId}/assignments/${row.id}/grade`}
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    {dict.lms.gradeNow}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
