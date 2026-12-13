'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { Download, QrCode, UserPlus } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DEMO_STUDENTS } from '@/data/demo-milestone2';
import { useI18n } from '@/lib/i18n-context';

export default function StudentProfilePage() {
  const { id } = useParams<{ id: string }>();
  const { dict } = useI18n();
  const [activeTab, setActiveTab] = useState<'overview' | 'enrollment' | 'documents' | 'transfer'>('overview');
  const [showIdCardModal, setShowIdCardModal] = useState(false);

  const student = DEMO_STUDENTS.find((s) => s.id === id) ?? DEMO_STUDENTS[0];
  const initials = student.fullName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2);

  return (
    <div className="space-y-6">
      <p className="text-xs text-muted">
        {dict.dashboard.breadcrumbHome} / {dict.nav.students} / {student.fullName}
      </p>

      <div className="rounded-xl border border-border bg-surface p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-lg font-bold text-primary">
            {initials}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl font-bold text-ink">
                {student.fullName} <span className="text-muted font-normal">({student.fullNameUr})</span>
              </h1>
              <Badge tone="success">{student.status}</Badge>
            </div>
            <p className="mt-1 text-sm text-muted">
              Admission No: <span className="font-mono text-ink">{student.admissionNo}</span> • {student.classSection}
            </p>
          </div>
        </div>

        <Button type="button" onClick={() => setShowIdCardModal(true)}>
          <Download className="h-4 w-4" />
          <span>{dict.sis.downloadIdCard}</span>
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-1">
        {(
          [
            ['overview', dict.sis.tabOverview],
            ['enrollment', dict.sis.tabEnrollment],
            ['documents', dict.sis.tabDocuments],
            ['transfer', dict.sis.tabTransfer],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveTab(key)}
            className={`px-3 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeTab === key ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-border bg-surface p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-ink">{dict.sis.personalDetails}</h2>
              <span className="text-xs text-muted">Academic Year 2026-2027</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-muted">Date of Birth</p>
                <p className="font-medium text-ink">{student.dob}</p>
              </div>
              <div>
                <p className="text-xs text-muted">B-Form / CNIC</p>
                <p className="font-mono text-ink">{student.bform}</p>
              </div>
              <div>
                <p className="text-xs text-muted">Blood Group</p>
                <p className="font-medium text-ink">{student.bloodGroup}</p>
              </div>
              <div>
                <p className="text-xs text-muted">Campus</p>
                <p className="font-medium text-ink">{student.campus}</p>
              </div>
              <div>
                <p className="text-xs text-muted">Roll No</p>
                <p className="font-mono text-ink">{student.rollNo}</p>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-canvas p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <QrCode className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm font-medium text-ink">ID Card QR Badge</p>
                  <p className="text-xs text-muted">Verified digital pass • {student.admissionNo}</p>
                </div>
              </div>
              <Badge tone="neutral">Active Pass</Badge>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-ink">{dict.sis.linkedGuardians}</h2>
              <Button type="button" variant="secondary" className="min-h-[36px] text-xs">
                <UserPlus className="h-3.5 w-3.5" />
                <span>{dict.sis.linkGuardianBtn}</span>
              </Button>
            </div>
            <div className="rounded-lg border border-border bg-canvas p-4">
              <p className="text-sm font-semibold text-ink">
                {student.guardianName} • {student.relation} • Primary Contact
              </p>
              <p className="mt-1 text-xs text-muted" dir="ltr">
                {student.guardianPhone} • SMS & Portal Alerts Enabled
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-surface p-6 text-sm text-muted">
          Section view ready for `{activeTab}` data from `/api/v1/students/{student.id}`.
        </div>
      )}

      {showIdCardModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-sm rounded-xl border border-border bg-surface p-6 text-center space-y-4">
            <QrCode className="h-14 w-14 text-primary mx-auto" />
            <h3 className="text-lg font-bold text-ink">{student.fullName}</h3>
            <p className="text-xs font-mono text-muted">{student.admissionNo} • {student.classSection}</p>
            <div className="flex justify-center gap-2 pt-2">
              <Button type="button" variant="secondary" onClick={() => setShowIdCardModal(false)}>
                Close
              </Button>
              <Button type="button" onClick={() => window.print()}>
                Print / Save PDF
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
