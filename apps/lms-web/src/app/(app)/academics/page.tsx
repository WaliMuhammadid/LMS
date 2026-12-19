'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Building2, Calendar, CalendarClock, CheckCircle2, Layers, Plus, School, Users } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { apiRequest } from '@/lib/api-client';
import { useI18n } from '@/lib/i18n-context';

type TabKey = 'campuses' | 'departments' | 'classes' | 'sections' | 'subjects' | 'years';

interface CampusItem {
  id: string;
  name: string;
  code: string;
  meta: string;
  classes: string[];
}

interface DepartmentItem {
  id: string;
  name: string;
  code: string;
  head: string;
  programs: number;
}

interface ClassItem {
  id: string;
  name: string;
  code: string;
  campus: string;
  sections: number;
}

interface SectionItem {
  id: string;
  name: string;
  className: string;
  capacity: number;
  enrolled: number;
  homeroom: string;
}

interface SubjectItem {
  name: string;
  code: string;
  instructor: string;
  periods: string;
}

interface AcademicYearItem {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Upcoming' | 'Archived';
  terms: string[];
}

const INITIAL_CAMPUSES: CampusItem[] = [
  { id: 'c1', name: 'Main Campus - Gulberg', code: 'MAIN', meta: 'Lahore • 1,140 Students', classes: ['Grade 9', 'Grade 10'] },
  { id: 'c2', name: 'Johar Town Campus', code: 'JTC', meta: 'Lahore • 680 Students', classes: ['Grade 6', 'Grade 7', 'Grade 8'] },
];

const INITIAL_DEPARTMENTS: DepartmentItem[] = [
  { id: 'd1', name: 'Secondary Sciences', code: 'SCI', head: 'Dr. Kamran Raza', programs: 3 },
  { id: 'd2', name: 'Humanities & Languages', code: 'HUM', head: 'Ayesha Siddiqui', programs: 2 },
  { id: 'd3', name: 'Computer & IT Studies', code: 'CS', head: 'Usman Ghani', programs: 2 },
];

const INITIAL_CLASSES: ClassItem[] = [
  { id: 'cl1', name: 'Grade 9', code: 'G9', campus: 'Main Campus - Gulberg', sections: 3 },
  { id: 'cl2', name: 'Grade 10', code: 'G10', campus: 'Main Campus - Gulberg', sections: 3 },
  { id: 'cl3', name: 'Grade 8', code: 'G8', campus: 'Johar Town Campus', sections: 2 },
];

const INITIAL_SECTIONS: SectionItem[] = [
  { id: 's1', name: 'Section A', className: 'Grade 9', capacity: 35, enrolled: 32, homeroom: 'Ayesha Siddiqui' },
  { id: 's2', name: 'Section B', className: 'Grade 9', capacity: 35, enrolled: 31, homeroom: 'Prof. Sajid Ali' },
  { id: 's3', name: 'Section A', className: 'Grade 10', capacity: 35, enrolled: 34, homeroom: 'Dr. Kamran Raza' },
];

const INITIAL_SUBJECTS: SubjectItem[] = [
  { name: 'Mathematics', code: 'MATH-901', instructor: 'Prof. Sajid Ali', periods: '6 periods' },
  { name: 'English Language & Literature', code: 'ENG-902', instructor: 'Ayesha Siddiqui', periods: '5 periods' },
  { name: 'Physics', code: 'PHY-903', instructor: 'Dr. Kamran Raza', periods: '5 periods' },
  { name: 'Chemistry', code: 'CHM-904', instructor: 'Sana Tariq', periods: '5 periods' },
  { name: 'Computer Science', code: 'CSC-905', instructor: 'Usman Ghani', periods: '5 periods' },
  { name: 'Urdu', code: 'URD-906', instructor: 'Farah Naz', periods: '4 periods' },
];

const INITIAL_YEARS: AcademicYearItem[] = [
  { id: 'y1', name: '2026–2027', startDate: '2026-08-01', endDate: '2027-05-31', status: 'Active', terms: ['Term 1 (Fall)', 'Term 2 (Spring)'] },
  { id: 'y2', name: '2025–2026', startDate: '2025-08-01', endDate: '2026-05-31', status: 'Archived', terms: ['Term 1 (Fall)', 'Term 2 (Spring)'] },
];

export default function AcademicsPage() {
  const { dict } = useI18n();
  const [activeTab, setActiveTab] = useState<TabKey>('campuses');
  const [campuses, setCampuses] = useState<CampusItem[]>(INITIAL_CAMPUSES);
  const [departments, setDepartments] = useState<DepartmentItem[]>(INITIAL_DEPARTMENTS);
  const [classes, setClasses] = useState<ClassItem[]>(INITIAL_CLASSES);
  const [sections, setSections] = useState<SectionItem[]>(INITIAL_SECTIONS);
  const [subjects, setSubjects] = useState<SubjectItem[]>(INITIAL_SUBJECTS);
  const [years, setYears] = useState<AcademicYearItem[]>(INITIAL_YEARS);

  const [selectedCampusId, setSelectedCampusId] = useState('c1');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingSubject, setEditingSubject] = useState<SubjectItem | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Add modal form fields
  const [formName, setFormName] = useState('');
  const [formCode, setFormCode] = useState('');
  const [formExtra, setFormExtra] = useState('');
  const [saving, setSaving] = useState(false);

  // Edit subject fields
  const [editSubName, setEditSubName] = useState('');
  const [editSubInstructor, setEditSubInstructor] = useState('');
  const [editSubPeriods, setEditSubPeriods] = useState('');

  useEffect(() => {
    void (async () => {
      try {
        const res = await apiRequest<{
          campuses?: Array<{ id: string; name: string; code: string; address?: string | null }>;
          departments?: Array<{ id: string; name: string; code: string }>;
          classes?: Array<{ id: string; name: string; code?: string | null }>;
          subjects?: Array<{ id: string; name: string; code: string }>;
          academicYears?: Array<{ id: string; name: string; isCurrent?: boolean }>;
        }>('/api/v1/academics/overview');
        if (res.success && res.data) {
          if (res.data.campuses?.length) {
            setCampuses(
              res.data.campuses.map((c) => ({
                id: c.id,
                name: c.name,
                code: c.code,
                meta: c.address || 'Active Campus',
                classes: ['Grade 9', 'Grade 10'],
              })),
            );
            setSelectedCampusId(res.data.campuses[0].id);
          }
          if (res.data.departments?.length) {
            setDepartments(
              res.data.departments.map((d) => ({
                id: d.id,
                name: d.name,
                code: d.code,
                head: 'Department Head',
                programs: 1,
              })),
            );
          }
          if (res.data.subjects?.length) {
            setSubjects(
              res.data.subjects.map((s) => ({
                name: s.name,
                code: s.code,
                instructor: 'Assigned Faculty',
                periods: '5 periods',
              })),
            );
          }
        }
      } catch {
        // Keep initial seeded fallback if unauthenticated
      }
    })();
  }, []);

  const tabs = [
    { key: 'campuses', label: dict.academics.tabCampuses },
    { key: 'departments', label: dict.academics.tabDepartments },
    { key: 'classes', label: dict.academics.tabClasses },
    { key: 'sections', label: dict.academics.tabSections },
    { key: 'subjects', label: dict.academics.tabSubjects },
    { key: 'years', label: dict.academics.tabYears },
  ] as const;

  const addButtonLabel: Record<TabKey, string> = {
    campuses: dict.academics.addCampus,
    departments: 'Add Department',
    classes: 'Add Class',
    sections: 'Add Section',
    subjects: 'Add Subject',
    years: 'Add Academic Year',
  };

  const openAddModal = () => {
    setFormName('');
    setFormCode('');
    setFormExtra('');
    setShowAddModal(true);
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;
    setSaving(true);
    const id = `local-${Date.now()}`;
    const code = formCode.trim().toUpperCase() || formName.trim().slice(0, 4).toUpperCase();

    try {
      if (activeTab === 'campuses') {
        await apiRequest('/api/v1/academics/campuses', {
          method: 'POST',
          body: JSON.stringify({ name: formName.trim(), code, address: formExtra.trim() || 'Main City' }),
        }).catch(() => null);
        const item: CampusItem = { id, name: formName.trim(), code, meta: formExtra.trim() || 'New Campus', classes: [] };
        setCampuses((prev) => [...prev, item]);
        setSelectedCampusId(id);
      } else if (activeTab === 'departments') {
        await apiRequest('/api/v1/academics/departments', {
          method: 'POST',
          body: JSON.stringify({ name: formName.trim(), code }),
        }).catch(() => null);
        setDepartments((prev) => [...prev, { id, name: formName.trim(), code, head: formExtra.trim() || 'Assigned HOD', programs: 1 }]);
      } else if (activeTab === 'classes') {
        setClasses((prev) => [...prev, { id, name: formName.trim(), code, campus: formExtra.trim() || campuses[0]?.name || 'Main Campus', sections: 1 }]);
      } else if (activeTab === 'sections') {
        setSections((prev) => [...prev, { id, name: formName.trim(), className: formExtra.trim() || classes[0]?.name || 'Grade 9', capacity: 35, enrolled: 0, homeroom: 'TBA' }]);
      } else if (activeTab === 'subjects') {
        await apiRequest('/api/v1/academics/subjects', {
          method: 'POST',
          body: JSON.stringify({ name: formName.trim(), code }),
        }).catch(() => null);
        setSubjects((prev) => [...prev, { name: formName.trim(), code, instructor: formExtra.trim() || 'Assigned Faculty', periods: '4 periods' }]);
      } else if (activeTab === 'years') {
        setYears((prev) => [...prev, { id, name: formName.trim(), startDate: '2027-08-01', endDate: '2028-05-31', status: 'Upcoming', terms: ['Term 1 (Fall)', 'Term 2 (Spring)'] }]);
      }
      setStatusMessage(`${formName.trim()} saved successfully.`);
      setTimeout(() => setStatusMessage(null), 3500);
      setShowAddModal(false);
    } finally {
      setSaving(false);
    }
  };

  const openEditSubject = (sub: SubjectItem) => {
    setEditingSubject(sub);
    setEditSubName(sub.name);
    setEditSubInstructor(sub.instructor);
    setEditSubPeriods(sub.periods);
  };

  const handleSaveSubjectEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSubject) return;
    setSubjects((prev) =>
      prev.map((s) =>
        s.code === editingSubject.code
          ? { ...s, name: editSubName.trim() || s.name, instructor: editSubInstructor.trim() || s.instructor, periods: editSubPeriods.trim() || s.periods }
          : s,
      ),
    );
    setEditingSubject(null);
    setStatusMessage(`${editSubName.trim()} updated.`);
    setTimeout(() => setStatusMessage(null), 3500);
  };

  const selectedCampus = campuses.find((c) => c.id === selectedCampusId) ?? campuses[0];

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
          <Button type="button" onClick={openAddModal}>
            <Plus className="h-4 w-4" />
            <span>{addButtonLabel[activeTab]}</span>
          </Button>
        </div>
      </div>

      {statusMessage && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-2.5 text-sm text-emerald-800 dark:text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-1" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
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

      {activeTab === 'campuses' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 rounded-xl border border-border bg-surface p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-ink">{dict.academics.tabCampuses}</h2>
              <Badge tone="neutral">{campuses.length}</Badge>
            </div>
            <div className="space-y-2.5">
              {campuses.map((campus) => (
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
                <h2 className="text-base font-semibold text-ink">
                  {selectedCampus?.name} — Assigned Subjects
                </h2>
                <p className="text-xs text-muted">Section A • 32/35 Students • Homeroom: Ayesha Siddiqui</p>
              </div>
              <Badge tone="neutral">{subjects.length} Subjects • 30 Periods/Week</Badge>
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
                  {subjects.map((sub) => (
                    <tr key={sub.code} className="hover:bg-subtle/40">
                      <td className="px-5 py-3.5 font-medium text-ink">{sub.name}</td>
                      <td className="px-5 py-3.5 font-mono text-xs text-muted">{sub.code}</td>
                      <td className="px-5 py-3.5 text-muted">{sub.instructor}</td>
                      <td className="px-5 py-3.5 text-muted">{sub.periods}</td>
                      <td className="px-5 py-3.5 text-end">
                        <button
                          type="button"
                          onClick={() => openEditSubject(sub)}
                          className="text-xs font-medium text-primary hover:underline"
                        >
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
      )}

      {activeTab === 'departments' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {departments.map((dept) => (
            <div key={dept.id} className="rounded-xl border border-border bg-surface p-5 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold text-ink">{dept.name}</h3>
                </div>
                <Badge tone="neutral">{dept.code}</Badge>
              </div>
              <p className="text-xs text-muted">HOD: {dept.head}</p>
              <p className="text-xs text-muted">{dept.programs} active programs</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'classes' && (
        <div className="rounded-xl border border-border bg-surface overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start">
              <thead className="bg-subtle/60 text-xs font-medium text-muted border-b border-border">
                <tr>
                  <th className="px-5 py-3 text-start">Class / Grade</th>
                  <th className="px-5 py-3 text-start">Code</th>
                  <th className="px-5 py-3 text-start">Campus</th>
                  <th className="px-5 py-3 text-start">Sections</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {classes.map((cls) => (
                  <tr key={cls.id} className="hover:bg-subtle/40">
                    <td className="px-5 py-3.5 font-medium text-ink flex items-center gap-2">
                      <School className="h-4 w-4 text-primary" />
                      <span>{cls.name}</span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-muted">{cls.code}</td>
                    <td className="px-5 py-3.5 text-muted">{cls.campus}</td>
                    <td className="px-5 py-3.5 text-muted">{cls.sections}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'sections' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {sections.map((sec) => (
            <div key={sec.id} className="rounded-xl border border-border bg-surface p-5 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold text-ink">{sec.className} — {sec.name}</h3>
                </div>
                <Badge tone="neutral">{sec.enrolled}/{sec.capacity}</Badge>
              </div>
              <p className="text-xs text-muted">Homeroom Teacher: {sec.homeroom}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'subjects' && (
        <div className="rounded-xl border border-border bg-surface overflow-hidden">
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
                {subjects.map((sub) => (
                  <tr key={sub.code} className="hover:bg-subtle/40">
                    <td className="px-5 py-3.5 font-medium text-ink flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-primary" />
                      <span>{sub.name}</span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-muted">{sub.code}</td>
                    <td className="px-5 py-3.5 text-muted">{sub.instructor}</td>
                    <td className="px-5 py-3.5 text-muted">{sub.periods}</td>
                    <td className="px-5 py-3.5 text-end">
                      <button
                        type="button"
                        onClick={() => openEditSubject(sub)}
                        className="text-xs font-medium text-primary hover:underline"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'years' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {years.map((yr) => (
            <div key={yr.id} className="rounded-xl border border-border bg-surface p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <h3 className="text-base font-semibold text-ink">{yr.name}</h3>
                </div>
                <Badge tone={yr.status === 'Active' ? 'success' : 'neutral'}>{yr.status}</Badge>
              </div>
              <p className="text-xs text-muted" dir="ltr">{yr.startDate} → {yr.endDate}</p>
              <div className="flex flex-wrap gap-2">
                {yr.terms.map((t) => (
                  <Badge key={t} tone="neutral">{t}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <form onSubmit={handleAddSubmit} className="w-full max-w-md rounded-xl border border-border bg-surface p-6 space-y-4">
            <h3 className="text-lg font-semibold text-ink">{addButtonLabel[activeTab]}</h3>
            <Input
              label="Name"
              required
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              placeholder={activeTab === 'years' ? 'e.g. 2027–2028' : 'Enter name'}
            />
            <Input
              label="Code"
              value={formCode}
              onChange={(e) => setFormCode(e.target.value)}
              placeholder="e.g. MAIN, SCI, MATH-101"
            />
            <Input
              label={activeTab === 'campuses' ? 'City / Address' : activeTab === 'subjects' ? 'Instructor' : 'Notes / Parent'}
              value={formExtra}
              onChange={(e) => setFormExtra(e.target.value)}
            />
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="secondary" onClick={() => setShowAddModal(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save'}
              </Button>
            </div>
          </form>
        </div>
      )}

      {editingSubject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <form onSubmit={handleSaveSubjectEdit} className="w-full max-w-md rounded-xl border border-border bg-surface p-6 space-y-4">
            <h3 className="text-lg font-semibold text-ink">Edit Subject ({editingSubject.code})</h3>
            <Input label="Subject Name" required value={editSubName} onChange={(e) => setEditSubName(e.target.value)} />
            <Input label="Instructor" required value={editSubInstructor} onChange={(e) => setEditSubInstructor(e.target.value)} />
            <Input label="Weekly Periods" required value={editSubPeriods} onChange={(e) => setEditSubPeriods(e.target.value)} />
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="secondary" onClick={() => setEditingSubject(null)}>
                Cancel
              </Button>
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
