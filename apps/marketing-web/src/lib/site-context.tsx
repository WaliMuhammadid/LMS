'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type SiteLocale = 'en' | 'ur';

interface SiteContextValue {
  locale: SiteLocale;
  setLocale: (l: SiteLocale) => void;
  dark: boolean;
  toggleDark: () => void;
}

const SiteContext = createContext<SiteContextValue>({
  locale: 'en',
  setLocale: () => undefined,
  dark: false,
  toggleDark: () => undefined,
});

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<SiteLocale>('en');
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ur' ? 'rtl' : 'ltr';
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <SiteContext.Provider
      value={{
        locale,
        setLocale,
        dark,
        toggleDark: () => setDark((d) => !d),
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}

export interface BillingPlanDto {
  id: string;
  code: string;
  name: string;
  nameUr: string;
  description: string;
  descriptionUr: string;
  monthlyPricePaisa: number;
  annualPricePaisa: number;
  maxStudents: number;
  maxTeachers: number;
  maxStorageBytes: number;
  trialDays: number;
  enabledModules: string[];
  isRecommended: boolean;
  isCustomPricing: boolean;
}

export interface BankChallanSettingDto {
  bankName: string;
  accountTitle: string;
  iban: string;
  branchCode: string;
}

export const BILLING_API_URL =
  process.env.NEXT_PUBLIC_BILLING_API_URL ?? 'http://localhost:3002';

export const IS_SANDBOX_ENV =
  process.env.NODE_ENV !== 'production' &&
  process.env.NEXT_PUBLIC_APP_ENV !== 'production';
