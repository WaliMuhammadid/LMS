'use client';

import React from 'react';
import Link from 'next/link';
import { AuditTable, type AuditRowItem } from '@/components/dashboard/AuditTable';
import { useI18n } from '@/lib/i18n-context';

const FULL_AUDIT_ROWS: AuditRowItem[] = [
  {
    id: '1',
    event: 'Role permissions updated (Gradebook)',
    user: 'Tariq Mahmood',
    ip: '192.168.1.42',
    timestamp: 'Today, 10:24 AM',
    statusLabel: 'Verified',
    tone: 'primary',
  },
  {
    id: '2',
    event: 'Tenant provisioned (Growth Plan)',
    user: 'System Provisioning',
    ip: '10.0.0.12',
    timestamp: 'Today, 09:15 AM',
    statusLabel: 'Completed',
    tone: 'success',
  },
  {
    id: '3',
    event: 'Failed login attempt (3x)',
    user: 'Unknown',
    ip: '203.99.184.11',
    timestamp: 'Yesterday, 06:48 PM',
    statusLabel: 'Blocked',
    tone: 'danger',
  },
];

export default function SettingsAuditLogsPage() {
  const { dict } = useI18n();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-3">
        <Link href="/settings/branding" className="px-3 py-2 rounded-lg text-muted hover:text-ink text-sm font-medium">
          {dict.settings.brandingTitle}
        </Link>
        <Link href="/settings/roles" className="px-3 py-2 rounded-lg text-muted hover:text-ink text-sm font-medium">
          {dict.settings.rolesTitle}
        </Link>
        <Link href="/settings/audit-logs" className="px-3 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium">
          {dict.settings.auditTitle}
        </Link>
        <Link href="/settings/bulk-import" className="px-3 py-2 rounded-lg text-muted hover:text-ink text-sm font-medium">
          {dict.settings.bulkImportTitle}
        </Link>
      </div>

      <AuditTable rows={FULL_AUDIT_ROWS} />
    </div>
  );
}
