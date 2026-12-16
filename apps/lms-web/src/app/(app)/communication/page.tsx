'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Bell, CheckCheck, Flag, Megaphone, Send, Settings, ShieldAlert, VolumeX } from 'lucide-react';
import { ReportMessageDialog } from '@/components/communication/ReportMessageDialog';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DEMO_MESSAGES, DEMO_THREADS } from '@/data/demo-milestone5b';
import { useI18n } from '@/lib/i18n-context';

export default function MessagingInboxPage() {
  const { dict, locale } = useI18n();
  const [filter, setFilter] = useState<'ALL' | 'DIRECT' | 'GROUP' | 'COURSE_FORUM'>('ALL');
  const [threads, setThreads] = useState(DEMO_THREADS);
  const [selectedThreadId, setSelectedThreadId] = useState('th-1');
  const [messages, setMessages] = useState(DEMO_MESSAGES);
  const [draft, setDraft] = useState('');
  const [reportTarget, setReportTarget] = useState<{ id: string; preview: string } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const visibleThreads = useMemo(
    () => threads.filter((t) => filter === 'ALL' || t.type === filter),
    [threads, filter],
  );
  const activeThread = threads.find((t) => t.id === selectedThreadId) ?? threads[0];
  const activeMessages = messages.filter((m) => m.threadId === activeThread.id);

  const handleToggleMute = () => {
    setThreads((prev) =>
      prev.map((t) => (t.id === activeThread.id ? { ...t, muted: !t.muted } : t)),
    );
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${prev.length + 1}`,
        threadId: activeThread.id,
        senderName: 'Tariq Mahmood',
        senderRole: 'Institution Admin',
        body: draft.trim(),
        bodyUr: draft.trim(),
        timestamp: 'Just now',
        isOwn: true,
      },
    ]);
    setDraft('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.communication}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.communication.inboxTitle}</h1>
          <p className="text-sm text-muted">{dict.communication.inboxSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/communication/announcements"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 min-h-[44px] text-xs font-medium text-ink hover:bg-subtle"
          >
            <Megaphone className="h-4 w-4 text-muted" />
            <span>{dict.communication.announcementsTitle}</span>
          </Link>
          <Link
            href="/communication/notifications"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 min-h-[44px] text-xs font-medium text-ink hover:bg-subtle"
          >
            <Bell className="h-4 w-4 text-muted" />
            <span>{dict.communication.notificationsTitle}</span>
          </Link>
          <Link
            href="/communication/parent-teacher"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 min-h-[44px] text-xs font-medium text-ink hover:bg-subtle"
          >
            <span>{dict.communication.parentTeacherTitle}</span>
          </Link>
          <Link
            href="/settings/notifications"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 min-h-[44px] text-xs font-medium text-ink hover:bg-subtle"
            aria-label={dict.communication.preferencesTitle}
          >
            <Settings className="h-4 w-4 text-muted" />
          </Link>
          <Button type="button" onClick={() => setNotice('New conversation drawer ready (student DMs disabled).')}>
            {dict.communication.newMessage}
          </Button>
        </div>
      </div>

      {notice ? (
        <p className="rounded-lg bg-blue-50 dark:bg-blue-500/15 px-4 py-2.5 text-sm text-blue-700 dark:text-blue-300">
          {notice}
        </p>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 rounded-xl border border-border bg-surface overflow-hidden">
          <div className="p-3 border-b border-border flex flex-wrap gap-1.5">
            {(
              [
                ['ALL', 'All'],
                ['DIRECT', 'Direct'],
                ['GROUP', 'Groups'],
                ['COURSE_FORUM', 'Forums'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setFilter(k)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium ${
                  filter === k ? 'bg-primary text-white' : 'text-muted hover:bg-subtle hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="divide-y divide-border">
            {visibleThreads.map((t) => {
              const active = t.id === activeThread.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedThreadId(t.id)}
                  className={`w-full p-4 text-start transition-colors ${
                    active ? 'bg-primary/10' : 'hover:bg-subtle/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-ink truncate">
                      {locale === 'ur' ? t.titleUr : t.title}
                    </span>
                    {t.unread > 0 ? <Badge tone="primary">{t.unread}</Badge> : null}
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    {t.subtitle} {t.muted ? `• ${dict.communication.muted}` : ''}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-8 rounded-xl border border-border bg-surface flex flex-col">
          <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-ink">
                {locale === 'ur' ? activeThread.titleUr : activeThread.title}
              </h2>
              <p className="text-xs text-muted">{activeThread.subtitle}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button type="button" variant="secondary" className="min-h-[38px] text-xs" onClick={handleToggleMute}>
                <VolumeX className="h-3.5 w-3.5" />
                <span>{activeThread.muted ? dict.communication.muted : dict.communication.mute}</span>
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="min-h-[38px] text-xs"
                onClick={() =>
                  setReportTarget({
                    id: activeThread.id,
                    preview: `Thread: ${activeThread.title}`,
                  })
                }
              >
                <Flag className="h-3.5 w-3.5" />
                <span>{dict.communication.report}</span>
              </Button>
            </div>
          </div>

          <div className="px-5 py-2.5 bg-amber-50 dark:bg-amber-500/15 border-b border-border flex items-center gap-2 text-xs text-amber-800 dark:text-amber-300">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <span>{dict.communication.studentDmDisabled}</span>
          </div>

          <div className="p-5 space-y-4 min-h-[280px]">
            {activeMessages.map((m) => (
              <div key={m.id} className={`flex flex-col ${m.isOwn ? 'items-end' : 'items-start'}`}>
                <div className="flex items-center gap-2 mb-1 text-xs text-muted">
                  <span className="font-semibold text-ink">{m.senderName}</span>
                  <Badge tone="neutral">{m.senderRole}</Badge>
                  <span>{m.timestamp}</span>
                </div>
                <div
                  className={`max-w-lg rounded-xl px-4 py-3 text-sm ${
                    m.isOwn ? 'bg-primary text-white' : 'bg-canvas border border-border text-ink'
                  }`}
                >
                  <p>{locale === 'ur' ? m.bodyUr : m.body}</p>
                </div>
                <div className="mt-1 flex items-center gap-3 text-[11px] text-muted">
                  {m.isOwn ? (
                    <span className="inline-flex items-center gap-1">
                      <CheckCheck className="h-3 w-3 text-primary" /> Read
                    </span>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setReportTarget({ id: m.id, preview: `${m.senderName}: ${m.body}` })}
                    className="inline-flex items-center gap-1 hover:text-ink underline"
                  >
                    <Flag className="h-3 w-3" />
                    <span>{dict.communication.report}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="p-4 border-t border-border flex items-center gap-2.5">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={dict.communication.typeMessagePlaceholder}
              className="flex-1 min-h-[44px] rounded-lg border border-border bg-canvas px-3.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
            />
            <Button type="submit" variant="secondary">
              <Send className="h-4 w-4" />
              <span>{dict.communication.send}</span>
            </Button>
          </form>
        </div>
      </div>

      <ReportMessageDialog
        open={Boolean(reportTarget)}
        targetPreview={reportTarget?.preview ?? ''}
        onCancel={() => setReportTarget(null)}
        onConfirm={(reason) => {
          setNotice(
            `Message reported for safeguarding review${reason ? ` (${reason})` : ''}. Audit log recorded.`,
          );
          setReportTarget(null);
        }}
      />
    </div>
  );
}
