'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, CheckSquare, Clock, Star, Video } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { Badge } from '@/components/ui/Badge';
import { DEMO_COURSES } from '@/data/demo-milestone3';
import { useI18n } from '@/lib/i18n-context';

const DUE_SOON = [
  { id: 'q2', title: 'Mathematics Quiz 2', titleUr: 'ریاضی کوئز 2', due: 'Due Tomorrow', dueUr: 'کل واجب الادا', tone: 'danger' as const, href: '/quizzes/midterm-2/attempt' },
  { id: 'lab2', title: 'Physics Lab Report', titleUr: 'فزکس لیب رپورٹ', due: 'Due in 3 days', dueUr: '3 دن میں واجب الادا', tone: 'primary' as const, href: '/courses/phy-102' },
  { id: 'eng1', title: 'English Literature Essay', titleUr: 'انگریزی ادب کا مضمون', due: 'Due in 5 days', dueUr: '5 دن میں واجب الادا', tone: 'neutral' as const, href: '/courses/eng-103' },
];

const TODAY_CLASSES = [
  { id: 'math-101', name: 'Mathematics', nameUr: 'ریاضی', meta: '08:30 AM – 09:15 AM • Room 204' },
  { id: 'phy-102', name: 'Physics', nameUr: 'فزکس', meta: '10:00 AM – 10:45 AM • Lab 2' },
  { id: 'eng-103', name: 'English Literature', nameUr: 'انگریزی ادب', meta: '11:30 AM – 12:15 PM • Room 108' },
];

export default function StudentDashboardPage() {
  const { dict, locale } = useI18n();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.dashboard}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.lms.studentTitle}</h1>
          <p className="text-sm text-muted">Grade 10 - Section A</p>
        </div>

        <Link
          href="/courses"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 min-h-[44px] text-sm font-medium text-white hover:bg-primary-hover"
        >
          <BookOpen className="h-4 w-4" />
          <span>{dict.lms.openMyCourses}</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label={dict.lms.enrolledCourses} value="6" meta="Active" icon={<BookOpen className="h-4 w-4" />} tone="primary" />
        <StatCard label={dict.lms.dueThisWeek} value="3" meta="Pending" icon={<Clock className="h-4 w-4" />} />
        <StatCard label={dict.lms.attendanceRate} value="95.4%" meta="On track" icon={<CheckSquare className="h-4 w-4" />} tone="primary" />
        <StatCard label={dict.lms.currentAverage} value="88.2%" meta="Term 1" icon={<Star className="h-4 w-4" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-surface p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-ink">{dict.lms.dueSoon}</h2>
            <Link href="/courses" className="text-xs font-medium text-primary hover:underline">
              {dict.dashboard.viewAllLogs}
            </Link>
          </div>
          <div className="divide-y divide-border text-sm">
            {DUE_SOON.map((item) => (
              <Link key={item.id} href={item.href} className="py-3 flex items-center justify-between gap-3 hover:bg-subtle/30 rounded-lg px-2">
                <span className="font-medium text-ink">{locale === 'ur' ? item.titleUr : item.title}</span>
                <Badge tone={item.tone}>{locale === 'ur' ? item.dueUr : item.due}</Badge>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-ink">{dict.lms.todaysClasses}</h2>
            <span className="text-xs text-muted">3</span>
          </div>
          <div className="divide-y divide-border text-sm">
            {TODAY_CLASSES.map((cls) => (
              <div key={cls.id} className="py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-ink">{locale === 'ur' ? cls.nameUr : cls.name}</p>
                  <p className="text-xs text-muted">{cls.meta}</p>
                </div>
                <Link
                  href={`/courses/${cls.id}/live`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                >
                  <Video className="h-3.5 w-3.5" />
                  <span>{dict.lms.joinMeet}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-base font-semibold text-ink">{dict.lms.courseProgress}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DEMO_COURSES.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.id}`}
              className="rounded-xl border border-border bg-surface p-5 hover:border-primary transition-colors block"
            >
              <p className="font-semibold text-ink text-sm">
                {locale === 'ur' ? course.titleUr : course.title}
              </p>
              <p className="mt-1 text-xs text-muted">{course.progress}%</p>
              <div className="mt-3 h-2 w-full rounded-full bg-subtle overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: `${course.progress}%` }} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
