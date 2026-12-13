'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useI18n } from '@/lib/i18n-context';

export default function SettingsBrandingPage() {
  const { dict } = useI18n();
  const [name, setName] = useState('Crescent Grammar School');
  const [primaryColor, setPrimaryColor] = useState('#1D4ED8');
  const [academicMode, setAcademicMode] = useState('K12_SCHOOL');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-3">
        <Link href="/settings/branding" className="px-3 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium">
          {dict.settings.brandingTitle}
        </Link>
        <Link href="/settings/roles" className="px-3 py-2 rounded-lg text-muted hover:text-ink text-sm font-medium">
          {dict.settings.rolesTitle}
        </Link>
        <Link href="/settings/audit-logs" className="px-3 py-2 rounded-lg text-muted hover:text-ink text-sm font-medium">
          {dict.settings.auditTitle}
        </Link>
        <Link href="/settings/bulk-import" className="px-3 py-2 rounded-lg text-muted hover:text-ink text-sm font-medium">
          {dict.settings.bulkImportTitle}
        </Link>
      </div>

      <form onSubmit={handleSave} className="max-w-xl rounded-xl border border-border bg-surface p-6 space-y-5">
        <h1 className="text-lg font-semibold text-ink">{dict.settings.brandingTitle}</h1>

        <Input label="Institution Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <Input label="Primary Brand Color (Hex)" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="academic-mode" className="text-sm font-medium text-ink">
            Academic Mode
          </label>
          <select
            id="academic-mode"
            value={academicMode}
            onChange={(e) => setAcademicMode(e.target.value)}
            className="min-h-[44px] rounded-lg border border-border bg-surface px-3 text-sm text-ink"
          >
            <option value="K12_SCHOOL">K-12 School (Classes, Sections, Terms)</option>
            <option value="COLLEGE_UNIVERSITY">College / University (Programs, Semesters, CGPA)</option>
            <option value="HYBRID">Hybrid Institution</option>
          </select>
        </div>

        {saved ? (
          <p className="rounded-lg bg-green-50 dark:bg-green-500/15 px-3 py-2 text-xs text-green-700 dark:text-green-300">
            Settings saved cleanly.
          </p>
        ) : null}

        <Button type="submit">{dict.settings.saveChanges}</Button>
      </form>
    </div>
  );
}
