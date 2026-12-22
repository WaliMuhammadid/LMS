'use client';

import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { useI18n } from '@/lib/i18n-context';

interface AppShellProps {
  institutionName?: string;
  userName?: string;
  userRole?: string;
  children: React.ReactNode;
}

export function AppShell({
  institutionName = 'Crescent Grammar School',
  userName = 'Tariq Mahmood',
  userRole = 'Institution Admin',
  children,
}: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { dict, format } = useI18n();
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen flex bg-canvas text-ink overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        {dict.app.skipToContent}
      </a>

      <Sidebar
        institutionName={institutionName}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          userName={userName}
          userRole={userRole}
          onOpenMobileNav={() => setMobileOpen(true)}
        />
        <main id="main-content" className="flex-1 px-4 py-6 lg:px-8 max-w-[1360px] w-full mx-auto">
          {children}
        </main>
        <footer className="px-4 lg:px-8 py-4 border-t border-border text-xs text-muted max-w-[1360px] w-full mx-auto">
          {format(dict.app.copyright, { year: currentYear, institution: institutionName })}
        </footer>
      </div>
    </div>
  );
}
