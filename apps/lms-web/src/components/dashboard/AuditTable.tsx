'use client';

import React from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { useI18n } from '@/lib/i18n-context';

export interface AuditRowItem {
  id: string;
  event: string;
  user: string;
  ip: string;
  timestamp: string;
  statusLabel: string;
  tone: 'primary' | 'success' | 'warning' | 'danger' | 'neutral';
}

export function AuditTable({ rows }: { rows: AuditRowItem[] }) {
  const { dict } = useI18n();

  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <h2 className="text-base font-semibold text-ink">{dict.dashboard.recentActivity}</h2>
        <Link href="/settings/audit-logs" className="text-xs font-medium text-primary hover:underline">
          {dict.dashboard.viewAllLogs}
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-start">
          <thead className="bg-subtle/60 text-xs font-medium text-muted border-b border-border">
            <tr>
              <th className="px-5 py-3 text-start">{dict.dashboard.colEvent}</th>
              <th className="px-5 py-3 text-start">{dict.dashboard.colUser}</th>
              <th className="px-5 py-3 text-start">{dict.dashboard.colIp}</th>
              <th className="px-5 py-3 text-start">{dict.dashboard.colTimestamp}</th>
              <th className="px-5 py-3 text-end">{dict.dashboard.colStatus}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-subtle/40 transition-colors">
                <td className="px-5 py-3.5 font-medium text-ink">{row.event}</td>
                <td className="px-5 py-3.5 text-muted">{row.user}</td>
                <td className="px-5 py-3.5 font-mono text-xs text-muted">{row.ip}</td>
                <td className="px-5 py-3.5 text-muted">{row.timestamp}</td>
                <td className="px-5 py-3.5 text-end">
                  <Badge tone={row.tone}>{row.statusLabel}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
