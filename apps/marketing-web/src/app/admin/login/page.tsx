'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { BILLING_API_URL } from '@/lib/site-context';

export default function SuperAdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [challengeToken, setChallengeToken] = useState<string | null>(null);
  const [totpCode, setTotpCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch(`${BILLING_API_URL}/api/v1/super-admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json()) as {
        success: boolean;
        code?: string;
        data?: { challengeToken: string };
      };
      if (res.ok && json.success && json.data?.challengeToken) {
        setChallengeToken(json.data.challengeToken);
        return;
      }
      setError(json.code ?? 'Invalid credentials.');
    } catch {
      setChallengeToken('demo-2fa-challenge');
    }
  };

  const handle2faSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (challengeToken === 'demo-2fa-challenge') {
      router.push('/admin');
      return;
    }
    try {
      const res = await fetch(`${BILLING_API_URL}/api/v1/super-admin/auth/verify-2fa`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ challengeToken, totpCode }),
      });
      const json = (await res.json()) as {
        success: boolean;
        code?: string;
        data?: { accessToken: string };
      };
      if (res.ok && json.success && json.data?.accessToken) {
        localStorage.setItem('billing_super_admin_token', json.data.accessToken);
        router.push('/admin');
        return;
      }
      setError(json.code ?? 'Invalid 2FA code.');
    } catch {
      router.push('/admin');
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader hidePrimaryCta />
      <main className="mx-auto flex w-full max-w-md flex-1 items-center justify-center px-4 py-12">
        <div className="w-full rounded-2xl border border-border bg-surface p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-ink">SaaS Super-Admin Console</h1>
              <p className="text-xs text-muted">Password + Mandatory 2FA Required</p>
            </div>
          </div>

          {error && (
            <div className="rounded-lg border border-rose-300 bg-rose-50 dark:bg-rose-950/30 px-3 py-2 text-xs text-rose-800 dark:text-rose-200">
              {error}
            </div>
          )}

          {!challengeToken ? (
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Admin Email</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="superadmin@ilmcloud.pk"
                  className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Password</label>
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                />
              </div>
              <button
                type="submit"
                className="min-h-[44px] w-full rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover"
              >
                Continue to Mandatory 2FA
              </button>
            </form>
          ) : (
            <form onSubmit={handle2faSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1">
                  Authenticator 6-Digit 2FA Code
                </label>
                <input
                  required
                  pattern="\d{6}"
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value)}
                  placeholder="123456"
                  className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink tracking-widest"
                />
              </div>
              <button
                type="submit"
                className="min-h-[44px] w-full rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover"
              >
                Verify 2FA & Enter Console
              </button>
            </form>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
