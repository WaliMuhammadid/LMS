'use client';

import React from 'react';
import Link from 'next/link';
import { Building2, Clock, GraduationCap, Layers, Users } from 'lucide-react';
import { QuotaBar } from '@/components/dashboard/QuotaBar';
import { StatCard } from '@/components/dashboard/StatCard';
import { Badge } from '@/components/ui/Badge';
import { useI18n } from '@/lib/i18n-context';

const RECENT_ADMISSIONS = [
  { name: 'Amina Tariq', grade: 'Grade 7-B', date: 'Today', status: 'Enrolled', tone: 'primary' as const },
  { name: 'Zainab Fatima', grade: 'Grade 4-A', date: 'Yesterday', status: 'Approved', tone: 'success' as const },
  { name: 'Hamza Siddiqui', grade: 'Grade 9-C', date: 'Mar 18', status: 'Pending', tone: 'warning' as const },
  { name: 'Bilal Ahmed', grade: 'Grade 6-A', date: 'Mar 17', status: 'Enrolled', tone: 'primary' as const },
];

export default function DashboardPage() {
  const { dict, format } = useI18n();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.dashboard}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-ink">{dict.dashboard.title}</h1>
            <Badge tone="neutral">
              {format(dict.dashboard.academicYearBadge, { year: '2026-2027' })}
            </Badge>
          </div>
        </div>

        <Link
          href="/students/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 min-h-[44px] text-sm font-medium text-white hover:bg-primary-hover transition-colors"
        >
          <span>{dict.dashboard.primaryCta}</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label={dict.dashboard.kpiStudents}
          value="864"
          meta={dict.dashboard.kpiStudentsMeta}
          icon={<Users className="h-4 w-4" />}
          tone="primary"
        />
        <StatCard
          label={dict.dashboard.kpiTeachers}
          value="28"
          meta={dict.dashboard.kpiTeachersMeta}
          icon={<Layers className="h-4 w-4" />}
        />
        <StatCard
          label={dict.dashboard.kpiAttendance}
          value="2"
          meta={dict.dashboard.kpiAttendanceMeta}
          icon={<Building2 className="h-4 w-4" />}
          tone="primary"
        />
        <StatCard
          label={dict.dashboard.kpiFeeCollection}
          value="14"
          meta={dict.dashboard.kpiFeeMeta}
          icon={<Clock className="h-4 w-4" />}
        />
      </div>

      <QuotaBar
        title={dict.dashboard.planQuota}
        summary={format(dict.dashboard.planQuotaSummary, {
          students: 864,
          maxStudents: '1,200',
          storageGb: 34,
          maxStorageGb: 100,
        })}
        percent={72}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-surface p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-ink">{dict.dashboard.structureSummary}</h2>
            <Link href="/academics" className="text-xs font-medium text-primary hover:underline">
              {dict.dashboard.manageLink}
            </Link>
          </div>
          <div className="divide-y divide-border text-sm">
            <div className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Building2 className="h-4 w-4 text-primary" />
                <span className="font-medium text-ink">{dict.academics.tabCampuses}</span>
              </div>
              <span className="text-muted">2 Active</span>
            </div>
            <div className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <GraduationCap className="h-4 w-4 text-primary" />
                <span className="font-medium text-ink">{dict.academics.tabClasses}</span>
              </div>
              <span className="text-muted">10 Grades • 28 Sections</span>
            </div>
            <div className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Layers className="h-4 w-4 text-primary" />
                <span className="font-medium text-ink">{dict.academics.tabSubjects}</span>
              </div>
              <span className="text-muted">42 Courses</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-ink">{dict.dashboard.recentAdmissions}</h2>
            <Link href="/students" className="text-xs font-medium text-primary hover:underline">
              {dict.dashboard.viewAllLogs}
            </Link>
          </div>
          <div className="divide-y divide-border text-sm">
            {RECENT_ADMISSIONS.map((row) => (
              <div key={row.name} className="py-2.5 flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-ink">{row.name}</p>
                  <p className="text-xs text-muted">{row.grade} • {row.date}</p>
                </div>
                <Badge tone={row.tone}>{row.status}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
