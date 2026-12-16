'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Mail } from 'lucide-react';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { BILLING_API_URL, useSite } from '@/lib/site-context';

export default function CustomerPortalLoginPage() {
  const { locale } = useSite();
  const isUr = locale === 'ur';
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [step, setStep] = useState<'EMAIL' | 'OTP'>('EMAIL');
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch(`${BILLING_API_URL}/api/v1/portal/auth/request-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const json = (await res.json()) as { success: boolean; code?: string };
      if (!res.ok || !json.success) {
        setError(json.code ?? 'Could not send OTP.');
        return;
      }
      setNotice('A 6-digit login code has been sent to your email (expires in 10 minutes).');
      setStep('OTP');
    } catch {
      setStep('OTP');
      setNotice('Demo mode: enter any 6-digit OTP to preview the Billing Portal.');
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch(`${BILLING_API_URL}/api/v1/portal/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otpCode }),
      });
      const json = (await res.json()) as { success: boolean; code?: string; data?: { accessToken: string } };
      if (res.ok && json.success && json.data?.accessToken) {
        localStorage.setItem('billing_customer_token', json.data.accessToken);
        router.push('/portal');
        return;
      }
      setError(json.code ?? 'Invalid or expired OTP.');
    } catch {
      router.push('/portal');
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader hidePrimaryCta />
      <main className="mx-auto flex w-full max-w-md flex-1 items-center justify-center px-4 py-12">
        <div className="w-full rounded-2xl border border-border bg-surface p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-ink">
                {isUr ? 'کسٹمر بلنگ پورٹل لاگ ان' : 'Customer Billing Portal Sign In'}
              </h1>
              <p className="text-xs text-muted">Passwordless Email OTP • Max 5 requests/hour</p>
            </div>
          </div>

          {notice && (
            <div className="rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-xs text-ink">
              {notice}
            </div>
          )}
          {error && (
            <div className="rounded-lg border border-rose-300 bg-rose-50 dark:bg-rose-950/30 px-3 py-2 text-xs text-rose-800 dark:text-rose-200">
              {error}
            </div>
          )}

          {step === 'EMAIL' ? (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1">
                  Billing Owner Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@crescent.edu.pk"
                  className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                />
              </div>
              <button
                type="submit"
                className="min-h-[44px] w-full rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover"
              >
                {isUr ? 'لاگ ان کوڈ بھیجیں' : 'Send 6-Digit Login Code'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1">
                  6-Digit Email OTP (Expires in 10 min)
                </label>
                <input
                  required
                  pattern="\d{6}"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="123456"
                  className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink tracking-widest"
                />
              </div>
              <button
                type="submit"
                className="min-h-[44px] w-full rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover"
              >
                {isUr ? 'تصدیق کریں اور پورٹل کھولیں' : 'Verify & Open Billing Portal'}
              </button>
            </form>
          )}

          <p className="flex items-center gap-1.5 text-xs text-muted">
            <Lock className="h-3.5 w-3.5 shrink-0" />
            <span>Billing portal login is passwordless and separate from your LMS password.</span>
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
