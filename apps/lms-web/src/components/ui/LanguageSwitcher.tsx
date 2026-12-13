'use client';

import React from 'react';
import { useI18n } from '@/lib/i18n-context';

export function LanguageSwitcher() {
  const { locale, toggleLocale, dict } = useI18n();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={dict.topbar.switchLanguage}
      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 min-h-[40px] text-xs font-medium text-ink hover:bg-subtle transition-colors"
    >
      <span className={locale === 'en' ? 'text-primary font-semibold' : 'text-muted'}>EN</span>
      <span className="text-muted">/</span>
      <span className={locale === 'ur' ? 'text-primary font-semibold' : 'text-muted'}>اردو</span>
    </button>
  );
}
