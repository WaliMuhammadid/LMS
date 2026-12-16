'use client';

import React from 'react';
import Link from 'next/link';
import { GraduationCap, Languages, Moon, Sun } from 'lucide-react';
import { useSite } from '@/lib/site-context';

export function SiteHeader({ hidePrimaryCta = false }: { hidePrimaryCta?: boolean }) {
  const { locale, setLocale, dark, toggleDark } = useSite();
  const isUr = locale === 'ur';

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2.5 font-semibold text-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span>{isUr ? 'علم کلاؤڈ LMS' : 'IlmCloud LMS'}</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm font-medium text-muted">
          <Link href="/#features" className="hover:text-ink">
            {isUr ? 'خصوصیات' : 'Features'}
          </Link>
          <Link href="/pricing" className="hover:text-ink">
            {isUr ? 'قیمتیں' : 'Pricing'}
          </Link>
          <Link href="/#demo" className="hover:text-ink">
            {isUr ? 'ڈیمو بک کریں' : 'Book a Demo'}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLocale(isUr ? 'en' : 'ur')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border bg-canvas px-3 text-xs font-medium text-ink hover:bg-subtle"
          >
            <Languages className="h-4 w-4" />
            <span>{isUr ? 'EN / اردو' : 'EN / اردو'}</span>
          </button>
          <button
            type="button"
            onClick={toggleDark}
            aria-label="Toggle color theme"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-canvas text-ink hover:bg-subtle"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          {!hidePrimaryCta && (
            <Link
              href="/signup?trial=1"
              className="inline-flex min-h-[40px] items-center rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover whitespace-nowrap"
            >
              {isUr ? '14 دن کا مفت ٹرائل شروع کریں' : 'Start 14-Day Free Trial'}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { locale } = useSite();
  const isUr = locale === 'ur';
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface py-8 text-sm text-muted">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4">
        <p>
          © {year} {isUr ? 'علم کلاؤڈ LMS۔ جملہ حقوق محفوظ ہیں۔' : 'IlmCloud LMS. All rights reserved.'}
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/legal/privacy" className="hover:text-ink">
            {isUr ? 'پرائیویسی پالیسی' : 'Privacy Policy'}
          </Link>
          <Link href="/legal/terms" className="hover:text-ink">
            {isUr ? 'استعمال کی شرائط' : 'Terms of Service'}
          </Link>
          <Link href="/legal/refund-policy" className="hover:text-ink">
            {isUr ? 'ریفنڈ اور منسوخی کی پالیسی' : 'Refund & Cancellation Policy'}
          </Link>
        </div>
      </div>
    </footer>
  );
}
