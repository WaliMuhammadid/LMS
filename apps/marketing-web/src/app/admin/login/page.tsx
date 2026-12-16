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
  const [requiresSetup, setRequiresSetup] = useState(false);
  const [totpSetup, setTotpSetup] = useState<{ secret: string; otpauthUri: string } | null>(null);
  const [newPassword, setNewPassword] = useState('');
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
        data?: {
          challengeToken: string;
          requiresSetup?: boolean;
          totpSetup?: { secret: string; otpauthUri: string };
        };
      };
      if (res.ok && json.success && json.data?.challengeToken) {
        setChallengeToken(json.data.challengeToken);
        setRequiresSetup(Boolean(json.data.requiresSetup));
        setTotpSetup(json.data.totpSetup ?? null);
        return;
      }
      setError(json.code ?? 'Invalid credentials.');
    } catch {
      setError('Unable to reach billing API.');
    }
  };

  const handleFirstLoginSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch(`${BILLING_API_URL}/api/v1/super-admin/auth/complete-setup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ challengeToken, newPassword, totpCode }),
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
      setError(json.code ?? 'Unable to complete first-login setup.');
    } catch {
      setError('Unable to reach billing API.');
    }
  };

  const handle2faSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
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
      setError('Unable to reach billing API.');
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
                  placeholder="admin@yourdomain.com"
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
          ) : requiresSetup && totpSetup ? (
            <form onSubmit={handleFirstLoginSetupSubmit} className="space-y-4">
              <div className="rounded-lg border border-amber-300 bg-amber-50 dark:bg-amber-950/30 p-3 text-xs text-amber-900 dark:text-amber-200 space-y-2">
                <p className="font-semibold">First-login security setup required</p>
                <p>
                  Replace your one-time setup password and enroll an authenticator app using this
                  2FA secret key:
                </p>
                <code
                  dir="ltr"
                  className="block rounded bg-canvas px-2 py-1.5 font-mono text-xs text-ink break-all border border-border"
                >
                  {totpSetup.secret}
                </code>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1">
                  New Password (min 12 characters)
                </label>
                <input
                  required
                  minLength={12}
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                />
              </div>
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
                Save New Password & Enable 2FA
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
