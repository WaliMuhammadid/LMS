'use client';

import React, { useMemo, useState } from 'react';
import { CalendarDays, Clock, FileCheck2, MapPin, Plus, Sparkles, Users } from 'lucide-react';
import type { CalendarEventCategoryValue } from '@lms/shared';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DEMO_CALENDAR_EVENTS, type DemoCalendarEvent } from '@/data/demo-milestone4';
import { useI18n } from '@/lib/i18n-context';

const CATEGORY_DOT: Record<CalendarEventCategoryValue, string> = {
  HOLIDAY: 'bg-green-500',
  EXAM: 'bg-amber-500',
  PTM: 'bg-purple-500',
  SCHOOL_EVENT: 'bg-blue-500',
};

const CATEGORY_BADGE_TONE: Record<CalendarEventCategoryValue, 'success' | 'warning' | 'neutral' | 'primary'> = {
  HOLIDAY: 'success',
  EXAM: 'warning',
  PTM: 'neutral',
  SCHOOL_EVENT: 'primary',
};

export default function AcademicCalendarPage() {
  const { dict, locale } = useI18n();
  const [view, setView] = useState<'MONTH' | 'WEEK' | 'AGENDA'>('MONTH');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | CalendarEventCategoryValue>('ALL');
  const [selectedDay, setSelectedDay] = useState(14);
  const [events, setEvents] = useState<DemoCalendarEvent[]>(DEMO_CALENDAR_EVENTS);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<CalendarEventCategoryValue>('SCHOOL_EVENT');
  const [newLocation, setNewLocation] = useState('Main Auditorium');

  const visibleEvents = useMemo(
    () => events.filter((e) => categoryFilter === 'ALL' || e.category === categoryFilter),
    [events, categoryFilter],
  );

  const selectedDayEvents = useMemo(
    () => visibleEvents.filter((e) => e.dayOfMonth === selectedDay),
    [visibleEvents, selectedDay],
  );

  const toggleReminder = (id: string) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, reminderEnabled: !e.reminderEnabled } : e)));
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setEvents((prev) => [
      ...prev,
      {
        id: `ev-${prev.length + 1}`,
        dayOfMonth: selectedDay,
        dateLabel: `Oct ${selectedDay}, 2026`,
        timeLabel: '10:00 AM - 11:00 AM',
        title: newTitle.trim(),
        titleUr: newTitle.trim(),
        category: newCategory,
        location: newLocation.trim() || 'Campus',
        audience: 'All Classes',
        reminderEnabled: true,
      },
    ]);
    setNewTitle('');
    setShowCreateForm(false);
  };

  const octoberDays = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted">
            {dict.dashboard.breadcrumbHome} / {dict.nav.calendar}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink">{dict.calendar.title}</h1>
          <p className="text-sm text-muted">{dict.calendar.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg border border-border bg-surface p-1">
            {(
              [
                ['MONTH', dict.calendar.monthView],
                ['WEEK', dict.calendar.weekView],
                ['AGENDA', dict.calendar.agendaView],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setView(k)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                  view === k ? 'bg-subtle text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <Button type="button" onClick={() => setShowCreateForm((v) => !v)}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{dict.calendar.addEvent}</span>
          </Button>
        </div>
      </div>

      {showCreateForm ? (
        <form onSubmit={handleAddEvent} className="rounded-xl border border-border bg-surface p-5 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <label className="block space-y-1 text-xs font-medium text-muted">
            <span>{dict.calendar.eventTitleLabel}</span>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full min-h-[40px] rounded-lg border border-border bg-canvas px-3 text-sm text-ink focus:border-primary focus:outline-none"
            />
          </label>
          <label className="block space-y-1 text-xs font-medium text-muted">
            <span>{dict.calendar.categoryLabel}</span>
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as CalendarEventCategoryValue)}
              className="w-full min-h-[40px] rounded-lg border border-border bg-canvas px-3 text-sm text-ink focus:border-primary focus:outline-none"
            >
              <option value="SCHOOL_EVENT">{dict.calendar.schoolEvents}</option>
              <option value="EXAM">{dict.calendar.exams}</option>
              <option value="PTM">{dict.calendar.ptm}</option>
              <option value="HOLIDAY">{dict.calendar.holidays}</option>
            </select>
          </label>
          <label className="block space-y-1 text-xs font-medium text-muted">
            <span>{dict.calendar.locationLabel}</span>
            <input
              type="text"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              className="w-full min-h-[40px] rounded-lg border border-border bg-canvas px-3 text-sm text-ink focus:border-primary focus:outline-none"
            />
          </label>
          <Button type="submit" variant="secondary">
            {dict.calendar.saveEvent}
          </Button>
        </form>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ['ALL', dict.calendar.allEvents, CalendarDays, null],
            ['HOLIDAY', dict.calendar.holidays, Sparkles, 'bg-green-500'],
            ['EXAM', dict.calendar.exams, FileCheck2, 'bg-amber-500'],
            ['PTM', dict.calendar.ptm, Users, 'bg-purple-500'],
            ['SCHOOL_EVENT', dict.calendar.schoolEvents, CalendarDays, 'bg-blue-500'],
          ] as const
        ).map(([key, label, Icon, dot]) => {
          const active = categoryFilter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setCategoryFilter(key)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 min-h-[40px] text-xs font-medium transition-colors ${
                active ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-surface text-muted hover:text-ink'
              }`}
            >
              {dot ? <span className={`h-2 w-2 rounded-full ${dot}`} /> : null}
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 rounded-xl border border-border bg-surface p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-ink">October 2026</h2>
            <Button type="button" variant="secondary" className="min-h-[36px] text-xs" onClick={() => setSelectedDay(14)}>
              {dict.calendar.today}
            </Button>
          </div>

          {view === 'AGENDA' ? (
            <div className="divide-y divide-border">
              {visibleEvents.map((ev) => (
                <div key={ev.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-ink">{locale === 'ur' ? ev.titleUr : ev.title}</p>
                    <p className="text-xs text-muted">
                      {ev.dateLabel} • {ev.timeLabel} • {ev.location}
                    </p>
                  </div>
                  <Badge tone={CATEGORY_BADGE_TONE[ev.category]}>{ev.category}</Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-7 gap-1.5">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d} className="py-2 text-center text-xs font-medium text-muted">
                  {d}
                </div>
              ))}
              {octoberDays.map((day) => {
                const dayEvents = visibleEvents.filter((e) => e.dayOfMonth === day);
                const isSelected = day === selectedDay;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={`min-h-[82px] rounded-lg border p-2 text-start flex flex-col justify-between transition-colors ${
                      isSelected
                        ? 'border-2 border-primary bg-primary/10'
                        : 'border-border bg-canvas/50 hover:bg-subtle/40'
                    }`}
                  >
                    <span className={`text-xs font-mono font-semibold ${isSelected ? 'text-primary' : 'text-ink'}`}>
                      {day}
                    </span>
                    <div className="space-y-1 w-full">
                      {dayEvents.map((ev) => (
                        <div key={ev.id} className="flex items-center gap-1 rounded bg-surface px-1.5 py-0.5 text-[10px] text-ink truncate border border-border">
                          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${CATEGORY_DOT[ev.category]}`} />
                          <span className="truncate">{locale === 'ur' ? ev.titleUr : ev.title}</span>
                        </div>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <aside className="lg:col-span-4 rounded-xl border border-border bg-surface p-5 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-ink">{dict.calendar.selectedDayTitle}</h2>
            <p className="text-xs text-primary mt-0.5">Oct {selectedDay}, 2026</p>
          </div>

          <div className="space-y-3">
            {selectedDayEvents.length === 0 ? (
              <p className="text-xs text-muted rounded-lg border border-border bg-canvas p-3">
                No scheduled events on Oct {selectedDay}, 2026.
              </p>
            ) : (
              selectedDayEvents.map((ev) => (
                <div key={ev.id} className="rounded-xl border border-border bg-canvas p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={CATEGORY_BADGE_TONE[ev.category]}>{ev.category}</Badge>
                    <button
                      type="button"
                      onClick={() => toggleReminder(ev.id)}
                      className="text-xs font-medium text-primary hover:underline"
                    >
                      {dict.calendar.reminderLabel}: {ev.reminderEnabled ? 'ON' : 'OFF'}
                    </button>
                  </div>
                  <h3 className="text-sm font-semibold text-ink">{locale === 'ur' ? ev.titleUr : ev.title}</h3>
                  <p className="text-xs text-muted flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{ev.timeLabel}</span>
                  </p>
                  <p className="text-xs text-muted flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{ev.location}</span>
                  </p>
                </div>
              ))
            )}
          </div>

          <div className="space-y-2.5 pt-2 border-t border-border">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">{dict.calendar.upcomingEvents}</h3>
            {visibleEvents.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedDay(ev.dayOfMonth)}
                className="w-full rounded-lg border border-border bg-canvas px-3 py-2.5 text-start flex items-center gap-3 hover:bg-subtle/40"
              >
                <span className="text-xs font-mono font-bold text-primary w-9 text-center">
                  OCT {ev.dayOfMonth}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-ink truncate">{locale === 'ur' ? ev.titleUr : ev.title}</p>
                  <p className="text-[11px] text-muted truncate">{ev.location}</p>
                </div>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
