'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Building2, CalendarClock } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/lib/i18n-context';

const CAMPUSES = [
  { id: 'c1', name: 'Main Campus - Gulberg', meta: 'Lahore • 1,140 Students', classes: ['Grade 9', 'Grade 10'] },
  { id: 'c2', name: 'Johar Town Campus', meta: 'Lahore • 680 Students', classes: ['Grade 6', 'Grade 7', 'Grade 8'] },
];

const SUBJECTS = [
  { name: 'Mathematics', code: 'MATH-901', instructor: 'Prof. Sajid Ali', periods: '6 periods' },
  { name: 'English Language & Literature', code: 'ENG-902', instructor: 'Ayesha Siddiqui', periods: '5 periods' },
  { name: 'Physics', code: 'PHY-903', instructor: 'Dr. Kamran Raza', periods: '5 periods' },
  { name: 'Chemistry', code: 'CHM-904', instructor: 'Sana Tariq', periods: '5 periods' },
  { name: 'Computer Science', code: 'CSC-905', instructor: 'Usman Ghani', periods: '5 periods' },
  { name: 'Urdu', code: 'URD-906', instructor: 'Farah Naz', periods: '4 periods' },
];

export default function AcademicsPage() {
  const { dict } = useI18n();
  const [activeTab, setActiveTab] = useState<'campuses' | 'departments' | 'classes' | 'sections' | 'subjects' | 'years'>('campuses');
  const [selectedCampusId, setSelectedCampusId] = useState('c1');
  const [showAddCampusModal, setShowAddCampusModal] = useState(false);

  const tabs = [
    { key: 'campuses', label: dict.academics.tabCampuses },
    { key: 'departments', label: dict.academics.tabDepartments },
    { key: 'classes', label: dict.academics.tabClasses },
    { key: 'sections', label: dict.academics.tabSections },
    { key: 'subjects', label: dict.academics.tabSubjects },
    { key: 'years', label: dict.academics.tabYears },
  ] as const;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.academics}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-ink">{dict.academics.title}</h1>
            <Badge tone="primary">{dict.academics.k12Badge}</Badge>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/academics/timetable"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-4 min-h-[44px] text-sm font-medium text-ink hover:bg-subtle"
          >
            <CalendarClock className="h-4 w-4 text-primary" />
            <span>{dict.academics.timetableTitle}</span>
          </Link>
          <Button type="button" onClick={() => setShowAddCampusModal(true)}>
            {dict.academics.addCampus}
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`px-3 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.key
                ? 'border-primary text-primary'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 rounded-xl border border-border bg-surface p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink">{dict.academics.tabCampuses}</h2>
            <Badge tone="neutral">2</Badge>
          </div>
          <div className="space-y-2.5">
            {CAMPUSES.map((campus) => (
              <button
                key={campus.id}
                type="button"
                onClick={() => setSelectedCampusId(campus.id)}
                className={`w-full text-start rounded-lg border p-3.5 transition-colors ${
                  selectedCampusId === campus.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:bg-subtle/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Building2 className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-sm font-semibold text-ink">{campus.name}</span>
                </div>
                <p className="mt-1 text-xs text-muted ps-6">{campus.meta}</p>
                <div className="mt-2 ps-6 flex flex-wrap gap-1.5">
                  {campus.classes.map((cls) => (
                    <Badge key={cls} tone="neutral">{cls}</Badge>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8 rounded-xl border border-border bg-surface overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-ink">Grade 9 — Assigned Subjects</h2>
              <p className="text-xs text-muted">Section A • 32/35 Students • Homeroom: Ayesha Siddiqui</p>
            </div>
            <Badge tone="neutral">6 Subjects • 30 Periods/Week</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start">
              <thead className="bg-subtle/60 text-xs font-medium text-muted border-b border-border">
                <tr>
                  <th className="px-5 py-3 text-start">Subject</th>
                  <th className="px-5 py-3 text-start">Code</th>
                  <th className="px-5 py-3 text-start">Instructor</th>
                  <th className="px-5 py-3 text-start">Weekly Periods</th>
                  <th className="px-5 py-3 text-end">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {SUBJECTS.map((sub) => (
                  <tr key={sub.code} className="hover:bg-subtle/40">
                    <td className="px-5 py-3.5 font-medium text-ink">{sub.name}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-muted">{sub.code}</td>
                    <td className="px-5 py-3.5 text-muted">{sub.instructor}</td>
                    <td className="px-5 py-3.5 text-muted">{sub.periods}</td>
                    <td className="px-5 py-3.5 text-end">
                      <button type="button" className="text-xs font-medium text-primary hover:underline">
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showAddCampusModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 space-y-4">
            <h3 className="text-lg font-semibold text-ink">{dict.academics.addCampus}</h3>
            <p className="text-sm text-muted">Campus creation syncs directly with `/api/v1/academics/campuses`.</p>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setShowAddCampusModal(false)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
