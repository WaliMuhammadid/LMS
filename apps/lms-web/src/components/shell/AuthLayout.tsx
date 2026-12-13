'use client';

import React from 'react';
import { GraduationCap } from 'lucide-react';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useI18n } from '@/lib/i18n-context';

interface AuthLayoutProps {
  institutionName?: string;
  children: React.ReactNode;
}

export function AuthLayout({
  institutionName = 'Crescent Grammar School',
  children,
}: AuthLayoutProps) {
  const { dict, format } = useI18n();
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <header className="w-full px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="text-sm font-semibold text-ink">{institutionName}</span>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-[440px] rounded-xl border border-border bg-surface p-8 shadow-sm">
          {children}
        </div>
      </main>

      <footer className="w-full px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
        <p>{format(dict.app.copyright, { year: currentYear, institution: institutionName })}</p>
        <div className="flex items-center gap-4">
          <a href="#support" className="hover:text-ink transition-colors">
            {dict.app.itSupport}
          </a>
          <a href="#privacy" className="hover:text-ink transition-colors">
            {dict.app.privacyPolicy}
          </a>
          <a href="#terms" className="hover:text-ink transition-colors">
            {dict.app.termsOfService}
          </a>
        </div>
      </footer>
    </div>
  );
}
