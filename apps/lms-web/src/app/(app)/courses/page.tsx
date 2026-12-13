'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, Video } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { DEMO_COURSES } from '@/data/demo-milestone3';
import { useI18n } from '@/lib/i18n-context';

export default function CoursesListPage() {
  const { dict, locale } = useI18n();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.courses}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.nav.courses}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/teacher"
            className="inline-flex items-center rounded-lg border border-border bg-surface px-3.5 min-h-[40px] text-xs font-medium text-ink hover:bg-subtle"
          >
            {dict.lms.teacherTitle}
          </Link>
          <Link
            href="/student"
            className="inline-flex items-center rounded-lg bg-primary px-4 min-h-[40px] text-xs font-medium text-white hover:bg-primary-hover"
          >
            {dict.lms.studentTitle}
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {DEMO_COURSES.map((course) => (
          <div key={course.id} className="rounded-xl border border-border bg-surface p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between">
                <Badge tone="primary">{course.code}</Badge>
                <span className="text-xs text-muted">
                  {course.studentsCount} {dict.lms.studentsLabel}
                </span>
              </div>
              <h2 className="mt-3 text-base font-semibold text-ink">
                {locale === 'ur' ? course.titleUr : course.title}
              </h2>
              <p className="mt-1 text-xs text-muted">{course.instructor}</p>
            </div>

            <div className="space-y-3">
              <div className="h-1.5 w-full rounded-full bg-subtle overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: `${course.progress}%` }} />
              </div>
              <div className="flex items-center justify-between text-xs font-medium">
                <Link href={`/courses/${course.id}`} className="inline-flex items-center gap-1.5 text-primary hover:underline">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{dict.lms.openWorkspace}</span>
                </Link>
                <Link href={`/courses/${course.id}/live`} className="inline-flex items-center gap-1 text-muted hover:text-ink">
                  <Video className="h-3.5 w-3.5" />
                  <span>{dict.lms.tabLiveClasses}</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
