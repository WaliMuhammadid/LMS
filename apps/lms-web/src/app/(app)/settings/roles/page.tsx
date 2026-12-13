'use client';

import React from 'react';
import Link from 'next/link';
import { SYSTEM_ROLES } from '@lms/shared';
import { Badge } from '@/components/ui/Badge';
import { useI18n } from '@/lib/i18n-context';

export default function SettingsRolesPage() {
  const { dict } = useI18n();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-3">
        <Link href="/settings/branding" className="px-3 py-2 rounded-lg text-muted hover:text-ink text-sm font-medium">
          {dict.settings.brandingTitle}
        </Link>
        <Link href="/settings/roles" className="px-3 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium">
          {dict.settings.rolesTitle}
        </Link>
        <Link href="/settings/audit-logs" className="px-3 py-2 rounded-lg text-muted hover:text-ink text-sm font-medium">
          {dict.settings.auditTitle}
        </Link>
        <Link href="/settings/bulk-import" className="px-3 py-2 rounded-lg text-muted hover:text-ink text-sm font-medium">
          {dict.settings.bulkImportTitle}
        </Link>
      </div>

      <div className="rounded-xl border border-border bg-surface overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h1 className="text-lg font-semibold text-ink">{dict.settings.rolesTitle}</h1>
        </div>
        <div className="divide-y divide-border">
          {SYSTEM_ROLES.map((role) => (
            <div key={role} className="px-5 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-ink">{role.replace(/_/g, ' ')}</p>
                <p className="font-mono text-xs text-muted">{role}</p>
              </div>
              <Badge tone="primary">System Role</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
