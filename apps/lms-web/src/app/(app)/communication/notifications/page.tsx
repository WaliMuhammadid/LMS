'use client';

import React, { useState } from 'react';
import { Bell, CheckCheck, Clock } from 'lucide-react';
import { NotificationStatusBadge } from '@/components/communication/NotificationStatusBadge';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DEMO_NOTIFICATIONS } from '@/data/demo-milestone5b';
import { useI18n } from '@/lib/i18n-context';

export default function NotificationCenterPage() {
  const { dict } = useI18n();
  const [items, setItems] = useState(DEMO_NOTIFICATIONS);
  const [tab, setTab] = useState<'ALL' | 'UNREAD'>('ALL');

  const visible = items.filter((n) => tab === 'ALL' || n.status === 'UNREAD');

  const handleMarkAllRead = () => {
    setItems((prev) => prev.map((n) => (n.status === 'UNREAD' ? { ...n, status: 'READ' } : n)));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.communication.notificationsTitle}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.communication.notificationsTitle}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 min-h-[44px] text-xs font-medium text-muted">
            <Clock className="h-3.5 w-3.5" />
            <span>{dict.communication.quietHoursPill}</span>
          </span>
          <Button type="button" onClick={handleMarkAllRead}>
            <CheckCheck className="h-4 w-4" />
            <span>{dict.communication.markAllRead}</span>
          </Button>
        </div>
      </div>

      <div className="flex gap-2 border-b border-border pb-1">
        <button
          type="button"
          onClick={() => setTab('ALL')}
          className={`px-3 py-2.5 text-sm font-medium border-b-2 ${
            tab === 'ALL' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink'
          }`}
        >
          All ({items.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('UNREAD')}
          className={`px-3 py-2.5 text-sm font-medium border-b-2 ${
            tab === 'UNREAD' ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink'
          }`}
        >
          Unread ({items.filter((i) => i.status === 'UNREAD').length})
        </button>
      </div>

      <div className="rounded-xl border border-border bg-surface divide-y divide-border overflow-hidden">
        {visible.map((n) => (
          <div
            key={n.id}
            className={`p-5 flex flex-wrap items-start justify-between gap-4 ${
              n.status === 'UNREAD' ? 'border-s-4 border-s-primary bg-primary/5' : ''
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-subtle text-primary">
                <Bell className="h-4 w-4" />
              </span>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <NotificationStatusBadge status={n.status} />
                  <Badge tone="neutral">{n.channel}</Badge>
                  <span className="text-xs text-muted">{n.timeAgo}</span>
                </div>
                <h2 className="text-sm font-semibold text-ink">{n.title}</h2>
                <p className="text-xs text-muted">{n.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
