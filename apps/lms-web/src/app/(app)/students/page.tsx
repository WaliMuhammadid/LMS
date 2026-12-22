'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search, Upload } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { apiRequest } from '@/lib/api-client';
import { useI18n } from '@/lib/i18n-context';

interface StudentRow {
  id: string;
  admissionNo: string;
  fullName: string;
  fullNameUr: string;
  campus: string;
  classSection: string;
  guardianName: string;
  guardianPhone: string;
  status: string;
}

export default function StudentsDirectoryPage() {
  const { dict, format, locale } = useI18n();
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [campusFilter, setCampusFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    void (async () => {
      try {
        const res = await apiRequest<{
          items?: Array<{
            id: string;
            admissionNo: string;
            fullName: string;
            admissionStatus: string;
            campus?: { name: string } | null;
          }>;
        }>('/api/v1/students?limit=100');
        if (res.success && Array.isArray(res.data?.items)) {
          setStudents(
            res.data.items.map((s) => ({
              id: s.id,
              admissionNo: s.admissionNo,
              fullName: s.fullName,
              fullNameUr: s.fullName,
              campus: s.campus?.name ?? 'Main Campus',
              classSection: '—',
              guardianName: '—',
              guardianPhone: '—',
              status: s.admissionStatus,
            })),
          );
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(
    () =>
      students.filter((s) => {
        const matchesSearch =
          !search ||
          s.fullName.toLowerCase().includes(search.toLowerCase()) ||
          s.admissionNo.toLowerCase().includes(search.toLowerCase()) ||
          s.guardianName.toLowerCase().includes(search.toLowerCase());
        const matchesCampus = campusFilter === 'ALL' || s.campus === campusFilter;
        const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
        return matchesSearch && matchesCampus && matchesStatus;
      }),
    [students, search, campusFilter, statusFilter],
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.students}
          </p>
          <div className="mt-1 flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-ink">{dict.sis.directoryTitle}</h1>
            <Badge tone="primary">{format(dict.sis.activeCount, { count: students.length })}</Badge>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/settings/bulk-import"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 min-h-[44px] text-sm font-medium text-ink hover:bg-subtle"
          >
            <Upload className="h-4 w-4 text-muted" />
            <span>{dict.sis.bulkImport}</span>
          </Link>
          <button
            type="button"
            disabled={selectedIds.length === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 min-h-[44px] text-sm font-medium text-ink hover:bg-subtle disabled:opacity-50"
          >
            <ArrowUpRight className="h-4 w-4 text-muted" />
            <span>{dict.sis.promoteClass}</span>
          </button>
          <Link
            href="/students/new"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-4 min-h-[44px] text-sm font-medium text-white hover:bg-primary-hover"
          >
            {dict.sis.newAdmission}
          </Link>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface p-4 grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="relative md:col-span-6">
          <Search className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={dict.sis.searchStudents}
            className="w-full min-h-[42px] rounded-lg border border-border bg-canvas ps-9 pe-3 text-sm text-ink placeholder:text-muted"
          />
        </div>
        <select
          aria-label={dict.sis.allCampuses}
          value={campusFilter}
          onChange={(e) => setCampusFilter(e.target.value)}
          className="md:col-span-3 min-h-[42px] rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
        >
          <option value="ALL">{dict.sis.allCampuses}</option>
          <option value="Main Campus - Gulberg">Main Campus - Gulberg</option>
          <option value="Johar Town Campus">Johar Town Campus</option>
        </select>
        <select
          aria-label={dict.sis.allStatuses}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="md:col-span-3 min-h-[42px] rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
        >
          <option value="ALL">{dict.sis.allStatuses}</option>
          <option value="Active">Active</option>
          <option value="Promoted">Promoted</option>
          <option value="Withdrawn">Withdrawn</option>
        </select>
      </div>

      <div className="rounded-xl border border-border bg-surface overflow-x-auto">
        <table className="w-full text-sm text-start">
          <thead className="bg-subtle/60 border-b border-border text-xs font-medium text-muted">
            <tr>
              <th className="px-4 py-3 text-start w-10">
                <input type="checkbox" aria-label="Select all students" className="h-4 w-4 rounded border-border" />
              </th>
              <th className="px-4 py-3 text-start">{dict.sis.colAdmissionNo}</th>
              <th className="px-4 py-3 text-start">{dict.sis.colStudentName}</th>
              <th className="px-4 py-3 text-start">{dict.sis.colClassSection}</th>
              <th className="px-4 py-3 text-start">{dict.sis.colGuardian}</th>
              <th className="px-4 py-3 text-start">{dict.sis.colStatus}</th>
              <th className="px-4 py-3 text-end">{dict.sis.colAction}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-sm text-muted">
                  {loading ? 'Loading students...' : 'No students found in database.'}
                </td>
              </tr>
            ) : (
              filtered.map((student) => (
                <tr key={student.id} className="hover:bg-subtle/40">
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      aria-label={`Select ${student.fullName}`}
                      checked={selectedIds.includes(student.id)}
                      onChange={() => toggleSelect(student.id)}
                      className="h-4 w-4 rounded border-border"
                    />
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-muted">{student.admissionNo}</td>
                  <td className="px-4 py-3.5 font-medium text-ink">
                    {locale === 'ur' ? student.fullNameUr : student.fullName}
                  </td>
                  <td className="px-4 py-3.5 text-muted">{student.classSection}</td>
                  <td className="px-4 py-3.5 text-muted">
                    {student.guardianName} • <span dir="ltr">{student.guardianPhone}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge
                      tone={
                        student.status === 'Active' || student.status === 'ADMITTED'
                          ? 'success'
                          : student.status === 'Promoted'
                            ? 'primary'
                            : 'danger'
                      }
                    >
                      {student.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3.5 text-end">
                    <Link href={`/students/${student.id}`} className="text-xs font-medium text-primary hover:underline">
                      {dict.sis.viewProfile}
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
