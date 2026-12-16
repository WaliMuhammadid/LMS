'use client';

import React, { useState } from 'react';
import { Download, Lock, Moon, ShieldCheck } from 'lucide-react';
import type { NotificationCategoryValue, NotificationChannelValue } from '@lms/shared';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PREFERENCE_CATEGORIES } from '@/data/demo-milestone5b';
import { useI18n } from '@/lib/i18n-context';

const CHANNELS: NotificationChannelValue[] = ['IN_APP', 'EMAIL', 'SMS', 'WHATSAPP', 'PUSH'];

export default function NotificationPreferencesPage() {
  const { dict } = useI18n();
  const [quietEnabled, setQuietEnabled] = useState(true);
  const [quietStart, setQuietStart] = useState('22:00');
  const [quietEnd, setQuietEnd] = useState('07:00');
  const [matrix, setMatrix] = useState<Record<NotificationCategoryValue, Record<NotificationChannelValue, boolean>>>({
    OTP_SECURITY: { IN_APP: true, EMAIL: true, SMS: true, WHATSAPP: true, PUSH: true },
    ABSENCE_ALERT: { IN_APP: true, EMAIL: true, SMS: true, WHATSAPP: true, PUSH: true },
    FEE_BILLING: { IN_APP: true, EMAIL: true, SMS: true, WHATSAPP: true, PUSH: true },
    ASSIGNMENT_GRADE: { IN_APP: true, EMAIL: true, SMS: false, WHATSAPP: false, PUSH: true },
    DIRECT_MESSAGE: { IN_APP: true, EMAIL: true, SMS: false, WHATSAPP: false, PUSH: true },
    ANNOUNCEMENT: { IN_APP: true, EMAIL: true, SMS: false, WHATSAPP: false, PUSH: true },
  });
  const [notice, setNotice] = useState<string | null>(null);

  const toggleChannel = (cat: NotificationCategoryValue, ch: NotificationChannelValue, required: boolean) => {
    if (required) return;
    setMatrix((prev) => ({
      ...prev,
      [cat]: { ...prev[cat], [ch]: !prev[cat][ch] },
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.settings} / {dict.communication.preferencesTitle}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.communication.preferencesTitle}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setNotice('Safeguarding chat logs exported (AuditLog recorded).')}
          >
            <Download className="h-4 w-4" />
            <span>{dict.communication.exportSafeguarding}</span>
          </Button>
          <Button type="button" onClick={() => setNotice('Notification preferences saved.')}>
            <span>{dict.communication.savePreferences}</span>
          </Button>
        </div>
      </div>

      {notice ? (
        <p className="rounded-lg bg-green-50 dark:bg-green-500/15 px-4 py-2.5 text-sm text-green-700 dark:text-green-300">
          {notice}
        </p>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-xl border border-border bg-surface overflow-hidden">
          <div className="px-5 py-4 border-b border-border space-y-1">
            <h2 className="text-base font-semibold text-ink">Channel Delivery Matrix</h2>
            <p className="text-xs text-muted">{dict.communication.requiredHint}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-start">
              <thead className="bg-subtle/60 border-b border-border text-xs font-medium text-muted">
                <tr>
                  <th className="px-4 py-3 text-start">Category</th>
                  {CHANNELS.map((ch) => (
                    <th key={ch} className="px-3 py-3 text-center">
                      {ch}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {PREFERENCE_CATEGORIES.map((cat) => (
                  <tr key={cat.key}>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-ink">{cat.label}</span>
                        {cat.required ? (
                          <Badge tone="warning">
                            <Lock className="h-3 w-3 me-1" /> {dict.communication.requiredBadge}
                          </Badge>
                        ) : null}
                      </div>
                      <p className="text-xs text-muted">{cat.description}</p>
                    </td>
                    {CHANNELS.map((ch) => {
                      const checked = matrix[cat.key][ch];
                      return (
                        <td key={ch} className="px-3 py-3.5 text-center">
                          <input
                            type="checkbox"
                            aria-label={`${cat.label} ${ch}`}
                            checked={checked}
                            disabled={cat.required}
                            onChange={() => toggleChannel(cat.key, ch, cat.required)}
                            className="h-4 w-4 accent-primary disabled:opacity-60"
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-xl border border-border bg-surface p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Moon className="h-4 w-4 text-primary" />
                <h2 className="text-base font-semibold text-ink">Quiet Hours</h2>
              </div>
              <input
                type="checkbox"
                aria-label="Enable Quiet Hours"
                checked={quietEnabled}
                onChange={(e) => setQuietEnabled(e.target.checked)}
                className="h-4 w-4 accent-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <label className="block space-y-1">
                <span className="text-xs text-muted">Start Time</span>
                <input
                  type="time"
                  value={quietStart}
                  onChange={(e) => setQuietStart(e.target.value)}
                  className="w-full min-h-[40px] rounded-lg border border-border bg-canvas px-3 text-ink"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-muted">End Time</span>
                <input
                  type="time"
                  value={quietEnd}
                  onChange={(e) => setQuietEnd(e.target.value)}
                  className="w-full min-h-[40px] rounded-lg border border-border bg-canvas px-3 text-ink"
                />
              </label>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-5 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <h2 className="text-base font-semibold text-ink">Plan SMS / WhatsApp Quota &amp; Safeguarding</h2>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-muted">Monthly Usage</span>
                <span className="font-mono font-semibold text-ink">1,420 / 5,000</span>
              </div>
              <div className="h-2 w-full rounded-full bg-subtle overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: '28.4%' }} />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs border-t border-border pt-3">
              <span className="text-muted">Student-to-Student DMs</span>
              <Badge tone="neutral">OFF (Default)</Badge>
            </div>
            <Badge tone="success">Sandbox Provider Adapters Active</Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
