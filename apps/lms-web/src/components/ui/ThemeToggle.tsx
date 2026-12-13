'use client';

import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { useTheme } from '@/lib/theme-context';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { dict } = useI18n();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dict.topbar.toggleTheme}
      className="inline-flex items-center justify-center rounded-lg border border-border bg-surface min-w-[40px] min-h-[40px] text-muted hover:text-ink hover:bg-subtle transition-colors"
    >
      {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
