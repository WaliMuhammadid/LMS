'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  BookMarked,
  BookOpen,
  Building2,
  Bus,
  Calendar,
  CheckSquare,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  Lock,
  MessageSquare,
  Settings,
  Star,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import type { OptionalModule } from '@lms/shared';
import { useI18n } from '@/lib/i18n-context';

interface SidebarProps {
  institutionName: string;
  planCode?: string;
  seatPct?: number;
  enabledModules?: OptionalModule[];
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  institutionName,
  planCode = 'Growth Plan',
  seatPct = 72,
  enabledModules = ['LIBRARY', 'TRANSPORT', 'HOSTEL'],
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();
  const { dict, format } = useI18n();

  const navItems = [
    { href: '/dashboard', label: dict.nav.dashboard, icon: LayoutDashboard },
    { href: '/academics', label: dict.nav.academics, icon: GraduationCap },
    { href: '/students', label: dict.nav.students, icon: Users },
    { href: '/courses', label: dict.nav.courses, icon: BookOpen },
    { href: '/attendance', label: dict.nav.attendance, icon: CheckSquare },
    { href: '/gradebook', label: dict.nav.gradebook, icon: Star },
    { href: '/fees', label: dict.nav.fees, icon: CreditCard },
    { href: '/communication', label: dict.nav.communication, icon: MessageSquare },
    { href: '/calendar', label: dict.nav.calendar, icon: Calendar },
    { href: '/staff', label: dict.nav.staff, icon: Users },
    { href: '/analytics', label: dict.nav.analytics, icon: TrendingUp },
    { href: '/library', label: dict.nav.library, icon: BookMarked, moduleCode: 'LIBRARY' as OptionalModule },
    { href: '/transport', label: dict.nav.transport, icon: Bus, moduleCode: 'TRANSPORT' as OptionalModule },
    { href: '/hostel', label: dict.nav.hostel, icon: Building2, moduleCode: 'HOSTEL' as OptionalModule },
    { href: '/reports', label: dict.nav.reports, icon: BarChart3 },
    { href: '/settings/branding', label: dict.nav.settings, icon: Settings },
  ];

  const content = (
    <div className="flex h-full flex-col justify-between bg-surface border-e border-border w-64">
      <div>
        <div className="flex items-center justify-between px-4 h-16 border-b border-border">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="min-w-0 text-start">
              <p className="truncate text-sm font-semibold text-ink">{institutionName}</p>
              <p className="truncate text-xs text-muted">{dict.app.portalSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg text-muted hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Main navigation" className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href === '/academics' && pathname.startsWith('/academics')) ||
              (item.href === '/students' && pathname.startsWith('/students')) ||
              (item.href === '/courses' && pathname.startsWith('/courses')) ||
              (item.href === '/gradebook' && pathname.startsWith('/gradebook')) ||
              (item.href === '/attendance' && pathname.startsWith('/attendance')) ||
              (item.href === '/calendar' && pathname.startsWith('/calendar')) ||
              (item.href === '/fees' && pathname.startsWith('/fees')) ||
              (item.href === '/communication' && pathname.startsWith('/communication')) ||
              (item.href === '/staff' && pathname.startsWith('/staff')) ||
              (item.href === '/analytics' && pathname.startsWith('/analytics')) ||
              (item.href === '/library' && pathname.startsWith('/library')) ||
              (item.href === '/transport' && pathname.startsWith('/transport')) ||
              (item.href === '/hostel' && pathname.startsWith('/hostel')) ||
              (item.href === '/reports' && pathname.startsWith('/reports')) ||
              (item.href.startsWith('/settings') && pathname.startsWith('/settings'));

            const isLocked =
              item.moduleCode !== undefined && !enabledModules.includes(item.moduleCode);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center justify-between gap-2 rounded-lg px-3 min-h-[40px] text-sm font-medium transition-colors ${
                  active
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted hover:bg-subtle hover:text-ink'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {isLocked && (
                  <span className="inline-flex items-center gap-1 rounded bg-canvas px-1.5 py-0.5 text-[10px] font-medium text-muted border border-border shrink-0">
                    <Lock className="h-2.5 w-2.5" />
                    {dict.optionalModules.upgradeBadge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-3">
        <div className="rounded-lg border border-border bg-canvas p-3">
          <div className="flex items-center gap-2 text-xs font-medium text-ink">
            <TrendingUp className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="truncate">{format(dict.nav.planSeats, { plan: planCode, pct: seatPct })}</span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-subtle overflow-hidden">
            <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(seatPct, 100)}%` }} />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0">{content}</aside>
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-950/50" onClick={onCloseMobile} />
          <div className="relative z-10 flex h-full">{content}</div>
        </div>
      ) : null}
    </>
  );
}
