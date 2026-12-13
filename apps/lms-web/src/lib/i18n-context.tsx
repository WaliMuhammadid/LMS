'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { dictionaries, getDirection, type SupportedLocale, type TranslationDict } from '@lms/shared';

interface I18nContextValue {
  locale: SupportedLocale;
  dir: 'ltr' | 'rtl';
  dict: TranslationDict;
  setLocale: (next: SupportedLocale) => void;
  toggleLocale: () => void;
  format: (template: string, vars?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children, initialLocale = 'en' }: { children: React.ReactNode; initialLocale?: SupportedLocale }) {
  const [locale, setLocaleState] = useState<SupportedLocale>(initialLocale);

  useEffect(() => {
    const saved = window.localStorage.getItem('lms_locale') as SupportedLocale | null;
    if (saved === 'en' || saved === 'ur') {
      setLocaleState(saved);
    }
  }, []);

  useEffect(() => {
    const dir = getDirection(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale]);

  const setLocale = useCallback((next: SupportedLocale) => {
    setLocaleState(next);
    window.localStorage.setItem('lms_locale', next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'en' ? 'ur' : 'en');
  }, [locale, setLocale]);

  const format = useCallback((template: string, vars: Record<string, string | number> = {}) => {
    return Object.entries(vars).reduce(
      (acc, [key, value]) => acc.replaceAll(`{${key}}`, String(value)),
      template,
    );
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      dir: getDirection(locale),
      dict: dictionaries[locale],
      setLocale,
      toggleLocale,
      format,
    }),
    [locale, setLocale, toggleLocale, format],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used inside I18nProvider');
  }
  return ctx;
}
