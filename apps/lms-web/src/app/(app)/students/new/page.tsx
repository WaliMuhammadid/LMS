'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Upload } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useI18n } from '@/lib/i18n-context';

export default function NewAdmissionPage() {
  const { dict, format } = useI18n();
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [fullNameUr, setFullNameUr] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('MALE');
  const [bform, setBform] = useState('');
  const [campus, setCampus] = useState('Main Campus - Gulberg');
  const [className, setClassName] = useState('Grade 10');
  const [section, setSection] = useState('A');
  const [guardianName, setGuardianName] = useState('');
  const [relation, setRelation] = useState('FATHER');
  const [phone, setPhone] = useState('');
  const [primaryContact, setPrimaryContact] = useState(true);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedNotice(`Admission recorded for ${fullName || 'Student'} (${className} - ${section}).`);
    setTimeout(() => router.push('/students'), 1000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.students} / {dict.sis.admissionFormTitle}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">
            {dict.sis.admissionFormTitle}
          </h1>
        </div>
        <Badge tone="primary">{format(dict.sis.seatsUsed, { used: 864, max: '1,200' })}</Badge>
      </div>

      <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-surface p-6 space-y-8">
        <section className="space-y-4">
          <h2 className="text-base font-semibold text-ink border-b border-border pb-2">
            {dict.sis.secStudentInfo}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Full Name *" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            <Input label="Urdu Name" dir="rtl" value={fullNameUr} onChange={(e) => setFullNameUr(e.target.value)} />
            <Input label="Date of Birth *" type="date" value={dob} onChange={(e) => setDob(e.target.value)} required />
            <div className="flex flex-col gap-1.5">
              <label htmlFor="gender-select" className="text-sm font-medium text-ink">Gender *</label>
              <select
                id="gender-select"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="min-h-[44px] rounded-lg border border-border bg-surface px-3 text-sm text-ink"
              >
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <Input label="B-Form / CNIC" placeholder="35202-1234567-8" value={bform} onChange={(e) => setBform(e.target.value)} />
            <div className="flex items-center gap-3 rounded-lg border border-dashed border-border bg-canvas p-3">
              <Upload className="h-5 w-5 text-primary shrink-0" />
              <div className="text-xs text-muted">
                <p className="font-medium text-ink">Student Photo</p>
                <p>PNG or JPG up to 2MB</p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold text-ink border-b border-border pb-2">
            {dict.sis.secPlacement}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Campus *" value={campus} onChange={(e) => setCampus(e.target.value)} required />
            <Input label="Academic Year" value="2026-2027" disabled />
            <Input label="Class / Program *" value={className} onChange={(e) => setClassName(e.target.value)} required />
            <Input label="Section *" value={section} onChange={(e) => setSection(e.target.value)} required />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold text-ink border-b border-border pb-2">
            {dict.sis.secGuardian}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Guardian Name *" value={guardianName} onChange={(e) => setGuardianName(e.target.value)} required />
            <div className="flex flex-col gap-1.5">
              <label htmlFor="relation-select" className="text-sm font-medium text-ink">Relation *</label>
              <select
                id="relation-select"
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                className="min-h-[44px] rounded-lg border border-border bg-surface px-3 text-sm text-ink"
              >
                <option value="FATHER">Father</option>
                <option value="MOTHER">Mother</option>
                <option value="GUARDIAN">Guardian</option>
              </select>
            </div>
            <Input label="Phone (+92) *" placeholder="+923001234567" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            <label className="flex items-center gap-2.5 text-sm text-ink pt-6 cursor-pointer">
              <input
                type="checkbox"
                checked={primaryContact}
                onChange={(e) => setPrimaryContact(e.target.checked)}
                className="h-4 w-4 rounded border-border"
              />
              <span>Primary Contact (Alerts & Fee Vouchers)</span>
            </label>
          </div>
        </section>

        {submittedNotice ? (
          <p className="rounded-lg bg-green-50 dark:bg-green-500/15 px-4 py-2.5 text-sm text-green-700 dark:text-green-300">
            {submittedNotice}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-border">
          <Button type="button" variant="secondary" onClick={() => router.push('/students')}>
            {dict.sis.saveDraft}
          </Button>
          <Button type="submit">{dict.sis.submitEnroll}</Button>
        </div>
      </form>
    </div>
  );
}
