'use client';

import React from 'react';
import { Bell, LogOut, Menu, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useI18n } from '@/lib/i18n-context';

interface TopbarProps {
  userName?: string;
  userRole?: string;
  onOpenMobileNav: () => void;
}

export function Topbar({
  userName = 'Tariq Mahmood',
  userRole = 'Institution Admin',
  onOpenMobileNav,
}: TopbarProps) {
  const { dict } = useI18n();
  const router = useRouter();
  const initials = userName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleSignOut = () => {
    window.localStorage.removeItem('lms_access_token');
    window.localStorage.removeItem('lms_user');
    router.push('/login');
  };

  return (
    <header className="h-16 bg-surface border-b border-border px-4 lg:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation"
          className="lg:hidden inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-lg border border-border text-ink"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="relative flex-1 hidden sm:block">
          <Search className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
          <input
            type="search"
            placeholder={dict.topbar.searchPlaceholder}
            aria-label={dict.topbar.searchPlaceholder}
            className="w-full min-h-[40px] rounded-lg border border-border bg-canvas ps-9 pe-3 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <LanguageSwitcher />
        <ThemeToggle />

        <button
          type="button"
          onClick={() => router.push('/communication/notifications')}
          aria-label={dict.topbar.notifications}
          className="relative inline-flex items-center justify-center rounded-lg border border-border bg-surface min-w-[40px] min-h-[40px] text-muted hover:text-ink hover:bg-subtle"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-2 end-2 h-2 w-2 rounded-full bg-red-600" />
        </button>

        <div className="hidden sm:flex items-center gap-2.5 ps-2 border-s border-border">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
            {initials}
          </div>
          <div className="text-start leading-tight">
            <p className="text-xs font-semibold text-ink">{userName}</p>
            <p className="text-[11px] text-muted">{userRole}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          aria-label={dict.topbar.signOut}
          className="inline-flex items-center justify-center rounded-lg border border-border bg-surface min-w-[40px] min-h-[40px] text-muted hover:text-ink hover:bg-subtle"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
