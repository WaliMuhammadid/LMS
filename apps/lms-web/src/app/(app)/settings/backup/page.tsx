'use client';

import React, { useState } from 'react';
import { Cloud, Download, RefreshCw, ShieldCheck } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { HrStatusBadge } from '@/components/hr/HrStatusBadge';
import { ConfirmHrActionDialog } from '@/components/hr/ConfirmHrActionDialog';

interface BackupArchiveRow {
  id: string;
  scope: string;
  createdAt: string;
  size: string;
  status: 'COMPLETED' | 'EXPIRED';
}

export default function TenantBackupSyncPage() {
  const { dict } = useI18n();
  const [archives, setArchives] = useState<BackupArchiveRow[]>([
    {
      id: 'EXP-2026-1124',
      scope: 'Full Tenant JSON/CSV (AES-256-GCM)',
      createdAt: '2026-11-24 02:00 UTC',
      size: '1.42 GB',
      status: 'COMPLETED',
    },
    {
      id: 'EXP-2026-1024',
      scope: 'Full Tenant JSON/CSV (AES-256-GCM)',
      createdAt: '2026-10-24 02:00 UTC',
      size: '1.38 GB',
      status: 'COMPLETED',
    },
    {
      id: 'EXP-2026-0924',
      scope: 'Full Tenant JSON/CSV (AES-256-GCM)',
      createdAt: '2026-09-24 02:00 UTC',
      size: '1.29 GB',
      status: 'EXPIRED',
    },
  ]);
  const [lastSynced, setLastSynced] = useState('Today 03:05 UTC');
  const [downloadTarget, setDownloadTarget] = useState<BackupArchiveRow | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleCreateBackup = () => {
    const next: BackupArchiveRow = {
      id: `EXP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      scope: 'Full Tenant JSON/CSV (AES-256-GCM)',
      createdAt: 'Just now',
      size: '1.44 GB',
      status: 'COMPLETED',
    };
    setArchives((prev) => [next, ...prev]);
    setNotice(`Encrypted backup ${next.id} created (AES-256-GCM) and logged in audit trail.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-ink">{dict.backupSync.title}</h1>
        <button
          type="button"
          onClick={handleCreateBackup}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 whitespace-nowrap"
        >
          <Cloud className="h-4 w-4" />
          <span>{dict.backupSync.createBackup}</span>
        </button>
      </div>

      {notice && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
          {notice}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <h2 className="text-base font-semibold text-ink">{dict.backupSync.automatedBackups}</h2>
            </div>
            <HrStatusBadge status="ACTIVE" label={dict.staffHr.statusActive} />
          </div>
          <div className="grid grid-cols-3 gap-4 border-t border-border pt-4 text-sm">
            <div>
              <p className="text-xs text-muted">{dict.backupSync.nextBackup}</p>
              <p className="mt-1 font-medium text-ink">Tonight 02:00 UTC</p>
            </div>
            <div>
              <p className="text-xs text-muted">{dict.backupSync.encryption}</p>
              <p className="mt-1 font-medium text-ink">AES-256-GCM</p>
            </div>
            <div>
              <p className="text-xs text-muted">{dict.backupSync.retention}</p>
              <p className="mt-1 font-medium text-ink">30 Days</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-ink">{dict.backupSync.dailyUsageSync}</h2>
              <p className="text-xs text-muted">Last Synced: {lastSynced}</p>
            </div>
            <div className="flex items-center gap-2">
              <HrStatusBadge status="SYNCED" label={dict.backupSync.syncedBadge} />
              <button
                type="button"
                onClick={() => {
                  setLastSynced('Just now');
                  setNotice('Daily usage report signed (HMAC) and synced to Billing Portal.');
                }}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium text-ink hover:bg-subtle whitespace-nowrap"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>{dict.backupSync.syncNow}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-border pt-4 text-sm">
            <div>
              <p className="text-xs text-muted">{dict.backupSync.activeStudents}</p>
              <p className="mt-1 font-semibold text-ink">1,240 / 1,500</p>
            </div>
            <div>
              <p className="text-xs text-muted">{dict.backupSync.activeTeachers}</p>
              <p className="mt-1 font-semibold text-ink">64 / 80</p>
            </div>
            <div>
              <p className="text-xs text-muted">{dict.backupSync.storage}</p>
              <p className="mt-1 font-semibold text-ink">4.2 GB / 25 GB</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface">
        <div className="border-b border-border px-5 py-4">
          <h2 className="text-base font-semibold text-ink">{dict.backupSync.exportHistory}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead className="border-b border-border bg-canvas text-xs uppercase text-muted">
              <tr>
                <th className="px-4 py-3 text-start">Export ID</th>
                <th className="px-4 py-3 text-start">Scope</th>
                <th className="px-4 py-3 text-start">Created At</th>
                <th className="px-4 py-3 text-start">Size</th>
                <th className="px-4 py-3 text-start">Status</th>
                <th className="px-4 py-3 text-end">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {archives.map((row) => (
                <tr key={row.id}>
                  <td className="px-4 py-3 font-medium text-ink">{row.id}</td>
                  <td className="px-4 py-3 text-muted">{row.scope}</td>
                  <td className="px-4 py-3 text-muted">{row.createdAt}</td>
                  <td className="px-4 py-3 text-muted">{row.size}</td>
                  <td className="px-4 py-3">
                    <HrStatusBadge
                      status={row.status}
                      label={
                        row.status === 'COMPLETED'
                          ? dict.backupSync.statusCompleted
                          : dict.backupSync.statusExpired
                      }
                    />
                  </td>
                  <td className="px-4 py-3 text-end whitespace-nowrap">
                    <button
                      type="button"
                      disabled={row.status === 'EXPIRED'}
                      onClick={() => setDownloadTarget(row)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium text-ink hover:bg-subtle disabled:opacity-40 whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{dict.backupSync.downloadArchive}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmHrActionDialog
        open={downloadTarget !== null}
        title="Confirm Encrypted Backup Download"
        description="Backup archives contain tenant-wide records (with bank accounts masked). This download is recorded in the immutable audit log."
        targetSummary={downloadTarget ? `${downloadTarget.id} • ${downloadTarget.size}` : ''}
        confirmLabel="Confirm Download"
        onCancel={() => setDownloadTarget(null)}
        onConfirm={(reason) => {
          setNotice(
            `Encrypted backup ${downloadTarget?.id} downloaded — audit logged (reason: "${reason}").`,
          );
          setDownloadTarget(null);
        }}
      />
    </div>
  );
}
