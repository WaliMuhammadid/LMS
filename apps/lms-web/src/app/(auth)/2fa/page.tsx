'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import { AuthLayout } from '@/components/shell/AuthLayout';
import { Button } from '@/components/ui/Button';
import { OtpBoxes } from '@/components/ui/OtpBoxes';
import { apiRequest } from '@/lib/api-client';
import { useI18n } from '@/lib/i18n-context';

export default function TwoFactorPage() {
  const { dict, format } = useI18n();
  const router = useRouter();
  const [code, setCode] = useState('');
  const [trustDevice, setTrustDevice] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const challengeToken = window.sessionStorage.getItem('lms_2fa_challenge') ?? '';
    const res = await apiRequest<{ accessToken: string; user: unknown }>('/api/v1/auth/2fa/challenge', {
      method: 'POST',
      body: JSON.stringify({ challengeToken, code, trustDevice }),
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
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-3">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-semibold text-ink">{dict.auth.twoFaTitle}</h1>
        <p className="text-sm text-muted mt-1">
          {format(dict.auth.twoFaSubtitle, { institution: 'Crescent Grammar School' })}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <OtpBoxes value={code} onChange={setCode} />

        <label className="flex items-center gap-2.5 text-sm text-ink cursor-pointer min-h-[40px]">
          <input
            type="checkbox"
            checked={trustDevice}
            onChange={(e) => setTrustDevice(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          <span>{dict.auth.trustDevice}</span>
        </label>

        {error ? (
          <p role="alert" className="rounded-lg bg-red-50 dark:bg-red-500/15 px-3 py-2 text-xs text-red-700 dark:text-red-300">
            {error}
          </p>
        ) : null}

        <Button type="submit" fullWidth>
          {dict.auth.verifyCode}
        </Button>

        <div className="flex items-center justify-between pt-2 border-t border-border text-xs">
          <button type="button" className="font-medium text-primary hover:underline">
            {dict.auth.useBackupCode}
          </button>
          <Link href="/login" className="text-muted hover:text-ink">
            {dict.topbar.signOut}
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
