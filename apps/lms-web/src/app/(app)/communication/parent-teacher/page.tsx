'use client';

import React, { useState } from 'react';
import { Flag, Lock, Send, ShieldCheck, VolumeX } from 'lucide-react';
import { ReportMessageDialog } from '@/components/communication/ReportMessageDialog';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DEMO_MESSAGES } from '@/data/demo-milestone5b';
import { useI18n } from '@/lib/i18n-context';

const LINKED_TEACHERS = [
  { id: 't1', name: 'Prof. Sajid Ali', nameUr: 'پروفیسر ساجد علی', role: 'Teacher • MATH-101' },
  { id: 't2', name: 'Ms. Ayesha Siddiqui', nameUr: 'مس عائشہ صدیقی', role: 'Homeroom Teacher' },
  { id: 't3', name: 'Ms. Sadia Tariq', nameUr: 'مس سعدیہ طارق', role: 'Teacher • ENG-101' },
];

export default function ParentTeacherChatPage() {
  const { dict, locale } = useI18n();
  const [selectedTeacherId, setSelectedTeacherId] = useState('t1');
  const [muted, setMuted] = useState(false);
  const [messages, setMessages] = useState(DEMO_MESSAGES.filter((m) => m.threadId === 'th-3'));
  const [draft, setDraft] = useState('');
  const [reportTarget, setReportTarget] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const teacher = LINKED_TEACHERS.find((t) => t.id === selectedTeacherId) ?? LINKED_TEACHERS[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `pt-${prev.length + 1}`,
        threadId: 'th-3',
        senderName: 'Fatima Raza',
        senderRole: 'Parent',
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
            {dict.dashboard.breadcrumbHome} / {dict.nav.communication} / {dict.communication.parentTeacherTitle}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.communication.parentTeacherTitle}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="neutral">Ali Raza (Grade 10-A)</Badge>
          <Badge tone="primary">
            <ShieldCheck className="h-3.5 w-3.5 me-1" /> {dict.communication.scopedTeachersPill}
          </Badge>
        </div>
      </div>

      {notice ? (
        <p className="rounded-lg bg-blue-50 dark:bg-blue-500/15 px-4 py-2.5 text-sm text-blue-700 dark:text-blue-300">
          {notice}
        </p>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 rounded-xl border border-border bg-surface overflow-hidden">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink">{dict.communication.linkedTeachers}</h2>
            <span className="text-xs text-muted">{LINKED_TEACHERS.length}</span>
          </div>
          <div className="divide-y divide-border">
            {LINKED_TEACHERS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTeacherId(t.id)}
                className={`w-full p-4 text-start transition-colors ${
                  t.id === teacher.id ? 'bg-primary/10' : 'hover:bg-subtle/30'
                }`}
              >
                <p className="text-sm font-semibold text-ink">{locale === 'ur' ? t.nameUr : t.name}</p>
                <p className="text-xs text-muted">{t.role}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8 rounded-xl border border-border bg-surface flex flex-col">
          <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-ink">{locale === 'ur' ? teacher.nameUr : teacher.name}</h2>
              <p className="text-xs text-muted">{teacher.role}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button type="button" variant="secondary" className="min-h-[38px] text-xs" onClick={() => setMuted((m) => !m)}>
                <VolumeX className="h-3.5 w-3.5" />
                <span>{muted ? dict.communication.muted : dict.communication.mute}</span>
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="min-h-[38px] text-xs"
                onClick={() => setReportTarget(`Thread with ${teacher.name}`)}
              >
                <Flag className="h-3.5 w-3.5" />
                <span>{dict.communication.report}</span>
              </Button>
            </div>
          </div>

          <div className="p-5 space-y-4 min-h-[260px]">
            {messages.map((m) => (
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
                <button
                  type="button"
                  onClick={() => setReportTarget(`${m.senderName}: ${m.body}`)}
                  className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted hover:text-ink underline"
                >
                  <Flag className="h-3 w-3" />
                  <span>{dict.communication.report}</span>
                </button>
              </div>
            ))}
          </div>

          <div className="px-5 pt-2 text-[11px] text-muted flex items-center gap-1.5">
            <Lock className="h-3 w-3" />
            <span>{dict.communication.rateLimitNote}</span>
          </div>

          <form onSubmit={handleSend} className="p-4 border-t border-border mt-2 flex items-center gap-2.5">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={dict.communication.typeMessagePlaceholder}
              className="flex-1 min-h-[44px] rounded-lg border border-border bg-canvas px-3.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
            />
            <Button type="submit">
              <Send className="h-4 w-4" />
              <span>{dict.communication.send}</span>
            </Button>
          </form>
        </div>
      </div>

      <ReportMessageDialog
        open={Boolean(reportTarget)}
        targetPreview={reportTarget ?? ''}
        onCancel={() => setReportTarget(null)}
        onConfirm={(reason) => {
          setNotice(`Safeguarding report submitted${reason ? `: "${reason}"` : ''}.`);
          setReportTarget(null);
        }}
      />
    </div>
  );
}
