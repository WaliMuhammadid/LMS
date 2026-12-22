'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Building2, Clock, GraduationCap, Layers, Users } from 'lucide-react';
import { QuotaBar } from '@/components/dashboard/QuotaBar';
import { StatCard } from '@/components/dashboard/StatCard';
import { Badge } from '@/components/ui/Badge';
import { apiRequest } from '@/lib/api-client';
import { useI18n } from '@/lib/i18n-context';

interface AdmissionRow {
  name: string;
  grade: string;
  date: string;
  status: string;
  tone: 'primary' | 'success' | 'warning';
}

export default function DashboardPage() {
  const { dict, format } = useI18n();
  const [studentsCount, setStudentsCount] = useState(0);
  const [maxStudents, setMaxStudents] = useState(0);
  const [teachersCount, setTeachersCount] = useState(0);
  const [campusesCount, setCampusesCount] = useState(0);
  const [classesCount, setClassesCount] = useState(0);
  const [subjectsCount, setSubjectsCount] = useState(0);
  const [pendingLeavesCount, setPendingLeavesCount] = useState(0);
  const [storageGb, setStorageGb] = useState(0);
  const [maxStorageGb, setMaxStorageGb] = useState(0);
  const [recentAdmissions, setRecentAdmissions] = useState<AdmissionRow[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    void (async () => {
      try {
        const [entRes, acadRes, studRes] = await Promise.all([
          apiRequest<{
            currentStudents?: number;
            maxStudents?: number;
            currentTeachers?: number;
            currentStorageBytes?: number;
            maxStorageBytes?: number;
          }>('/api/v1/tenant/entitlements'),
          apiRequest<{
            campuses?: unknown[];
            classes?: unknown[];
            subjects?: unknown[];
          }>('/api/v1/academics/overview'),
          apiRequest<{
            items?: Array<{
              fullName: string;
              admissionNo: string;
              admissionStatus: string;
              createdAt?: string;
            }>;
            total?: number;
          }>('/api/v1/students?limit=5'),
        ]);

        if (entRes.success && entRes.data) {
          if (typeof entRes.data.currentStudents === 'number') setStudentsCount(entRes.data.currentStudents);
          if (typeof entRes.data.maxStudents === 'number') setMaxStudents(entRes.data.maxStudents);
          if (typeof entRes.data.currentTeachers === 'number') setTeachersCount(entRes.data.currentTeachers);
          if (typeof entRes.data.currentStorageBytes === 'number') {
            setStorageGb(Math.round(entRes.data.currentStorageBytes / (1024 * 1024 * 1024)));
          }
          if (typeof entRes.data.maxStorageBytes === 'number') {
            setMaxStorageGb(Math.max(1, Math.round(entRes.data.maxStorageBytes / (1024 * 1024 * 1024))));
          }
        }
        if (acadRes.success && acadRes.data) {
          if (Array.isArray(acadRes.data.campuses)) setCampusesCount(acadRes.data.campuses.length);
          if (Array.isArray(acadRes.data.classes)) setClassesCount(acadRes.data.classes.length);
          if (Array.isArray(acadRes.data.subjects)) setSubjectsCount(acadRes.data.subjects.length);
        }
        if (studRes.success && studRes.data?.items) {
          if (typeof studRes.data.total === 'number') {
            setStudentsCount(studRes.data.total);
            setPendingLeavesCount(0);
          }
          setRecentAdmissions(
            studRes.data.items.slice(0, 4).map((s) => ({
              name: s.fullName,
              grade: s.admissionNo,
              date: s.createdAt ? new Date(s.createdAt).toLocaleDateString() : 'Active',
              status: s.admissionStatus,
              tone: s.admissionStatus === 'ADMITTED' ? 'success' : s.admissionStatus === 'PENDING' ? 'warning' : 'primary',
            })),
          );
        }
      } catch {
        // Keep empty state if unauthenticated
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  const quotaPercent = Math.min(100, Math.round((studentsCount / Math.max(1, maxStudents)) * 100));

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
          value={String(studentsCount)}
          meta={dict.dashboard.kpiStudentsMeta}
          icon={<Users className="h-4 w-4" />}
          tone="primary"
        />
        <StatCard
          label={dict.dashboard.kpiTeachers}
          value={String(teachersCount)}
          meta={dict.dashboard.kpiTeachersMeta}
          icon={<Layers className="h-4 w-4" />}
        />
        <StatCard
          label={dict.dashboard.kpiAttendance}
          value={String(campusesCount)}
          meta={dict.dashboard.kpiAttendanceMeta}
          icon={<Building2 className="h-4 w-4" />}
          tone="primary"
        />
        <StatCard
          label={dict.dashboard.kpiFeeCollection}
          value={String(pendingLeavesCount)}
          meta={dict.dashboard.kpiFeeMeta}
          icon={<Clock className="h-4 w-4" />}
        />
      </div>

      <QuotaBar
        title={dict.dashboard.planQuota}
        summary={format(dict.dashboard.planQuotaSummary, {
          students: studentsCount,
          maxStudents: maxStudents.toLocaleString(),
          storageGb,
          maxStorageGb,
        })}
        percent={quotaPercent}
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
              <span className="text-muted">{campusesCount} Active</span>
            </div>
            <div className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <GraduationCap className="h-4 w-4 text-primary" />
                <span className="font-medium text-ink">{dict.academics.tabClasses}</span>
              </div>
              <span className="text-muted">{classesCount} Classes</span>
            </div>
            <div className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Layers className="h-4 w-4 text-primary" />
                <span className="font-medium text-ink">{dict.academics.tabSubjects}</span>
              </div>
              <span className="text-muted">{subjectsCount} Courses</span>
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
            {recentAdmissions.length === 0 ? (
              <p className="py-4 text-xs text-muted">
                {loaded ? 'No recent admissions in database yet.' : 'Loading admissions...'}
              </p>
            ) : (
              recentAdmissions.map((row) => (
                <div key={`${row.name}-${row.grade}`} className="py-2.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-ink">{row.name}</p>
                    <p className="text-xs text-muted">{row.grade} • {row.date}</p>
                  </div>
                  <Badge tone={row.tone}>{row.status}</Badge>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
