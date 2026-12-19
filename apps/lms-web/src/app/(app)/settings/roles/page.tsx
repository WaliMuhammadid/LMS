'use client';

import React from 'react';
import { SYSTEM_ROLES } from '@lms/shared';
import { SettingsTabs } from '@/components/shell/SettingsTabs';
import { Badge } from '@/components/ui/Badge';
import { useI18n } from '@/lib/i18n-context';

export default function SettingsRolesPage() {
  const { dict } = useI18n();

  return (
    <div className="space-y-6">
      <SettingsTabs />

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
