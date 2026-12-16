'use client';

import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Download, Megaphone } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DEMO_ANNOUNCEMENTS } from '@/data/demo-milestone5b';
import { useI18n } from '@/lib/i18n-context';

export default function AnnouncementsPage() {
  const { dict, locale } = useI18n();
  const [audience, setAudience] = useState('All Audiences');
  const [notice, setNotice] = useState<string | null>(null);

  const visible = DEMO_ANNOUNCEMENTS.filter(
    (a) => audience === 'All Audiences' || a.audience === audience,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.communication} / {dict.communication.announcementsTitle}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.communication.announcementsTitle}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setNotice('Safeguarding chat & announcement logs exported (AuditLog recorded).')}
          >
            <Download className="h-4 w-4" />
            <span>{dict.communication.exportSafeguarding}</span>
          </Button>
          <Button type="button" onClick={() => setNotice('New announcement composer ready.')}>
            <Megaphone className="h-4 w-4" />
            <span>{dict.communication.newAnnouncement}</span>
          </Button>
        </div>
      </div>

      {notice ? (
        <p className="rounded-lg bg-blue-50 dark:bg-blue-500/15 px-4 py-2.5 text-sm text-blue-700 dark:text-blue-300">
          {notice}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {['All Audiences', 'Parents & Guardians', 'Students', 'Teachers & Staff'].map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => setAudience(chip)}
            className={`rounded-lg border px-3 min-h-[38px] text-xs font-medium ${
              audience === chip
                ? 'border-primary bg-primary text-white'
                : 'border-border bg-surface text-muted hover:text-ink'
            }`}
          >
            {chip}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {visible.map((ann) => (
          <article
            key={ann.id}
            className={`rounded-xl border p-5 space-y-3 ${
              ann.isPinned ? 'border-red-400/50 bg-red-50/40 dark:bg-red-500/10' : 'border-border bg-surface'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {ann.isPinned ? (
                  <Badge tone="danger">
                    <AlertTriangle className="h-3 w-3 me-1" /> Pinned • Urgent
                  </Badge>
                ) : null}
                <Badge tone="primary">{ann.audience}</Badge>
              </div>
              <span className="inline-flex items-center gap-1 text-xs text-muted">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                Read by {ann.readCount} / {ann.totalCount}
              </span>
            </div>

            <h2 className="text-base font-semibold text-ink">{locale === 'ur' ? ann.titleUr : ann.title}</h2>
            <p className="text-sm text-muted">{ann.body}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border text-xs text-muted">
              <span>{ann.author}</span>
              <div className="flex items-center gap-1.5">
                {ann.channels.map((ch) => (
                  <Badge key={ch} tone="neutral">
                    {ch}
                  </Badge>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
