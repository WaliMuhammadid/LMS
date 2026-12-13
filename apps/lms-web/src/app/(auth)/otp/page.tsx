'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { GraduationCap } from 'lucide-react';
import { AuthLayout } from '@/components/shell/AuthLayout';
import { Button } from '@/components/ui/Button';
import { OtpBoxes } from '@/components/ui/OtpBoxes';
import { apiRequest } from '@/lib/api-client';
import { useI18n } from '@/lib/i18n-context';

export default function OtpPage() {
  const { dict, format } = useI18n();
  const router = useRouter();
  const [code, setCode] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(42);
  const [error, setError] = useState<string | null>(null);
  const destination = '+92 300 •••• 567';

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (code.length !== 6) {
      setError('Enter the complete 6-digit verification code.');
      return;
    }
    const res = await apiRequest<{ accessToken: string; user: unknown }>('/api/v1/auth/otp/verify', {
      method: 'POST',
      body: JSON.stringify({ channel: 'SMS', destination: '+923001234567', code }),
    });
    if (!res.success) {
      setError(res.error.message);
      return;
    }
    window.localStorage.setItem('lms_access_token', res.data.accessToken);
    window.localStorage.setItem('lms_user', JSON.stringify(res.data.user));
    router.push('/dashboard');
  };

  return (
    <AuthLayout>
      <div className="flex flex-col items-center text-center mb-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3">
          <GraduationCap className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-semibold text-ink">{dict.auth.otpTitle}</h1>
        <p className="text-sm text-muted mt-1">{format(dict.auth.otpSubtitle, { destination })}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <OtpBoxes value={code} onChange={setCode} />

        <div className="text-center text-xs text-muted">
          {secondsLeft > 0 ? (
            <span>{format(dict.auth.resendIn, { seconds: `00:${String(secondsLeft).padStart(2, '0')}` })}</span>
          ) : (
            <button
              type="button"
              onClick={() => setSecondsLeft(45)}
              className="font-medium text-primary hover:underline"
            >
              {dict.auth.resendNow}
            </button>
          )}
        </div>

        {error ? (
          <p role="alert" className="rounded-lg bg-red-50 dark:bg-red-500/15 px-3 py-2 text-xs text-red-700 dark:text-red-300 text-center">
            {error}
          </p>
        ) : null}

        <Button type="submit" fullWidth>
          {dict.auth.verifyAndSignIn}
        </Button>

        <div className="text-center">
          <Link href="/login" className="text-xs font-medium text-muted hover:text-ink">
            {dict.auth.backToPassword}
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
