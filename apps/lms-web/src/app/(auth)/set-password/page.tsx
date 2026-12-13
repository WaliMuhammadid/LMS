'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Eye, EyeOff, GraduationCap } from 'lucide-react';
import { AuthLayout } from '@/components/shell/AuthLayout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { apiRequest } from '@/lib/api-client';
import { useI18n } from '@/lib/i18n-context';

export default function SetPasswordPage() {
  const { dict, format } = useI18n();
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checks = useMemo(
    () => [
      { label: dict.auth.reqMinLength, met: password.length >= 10 },
      { label: dict.auth.reqMixedCase, met: /[A-Z]/.test(password) && /[a-z]/.test(password) },
      { label: dict.auth.reqNumber, met: /[0-9]/.test(password) },
      { label: dict.auth.reqSpecial, met: /[^A-Za-z0-9]/.test(password) },
    ],
    [password, dict],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    const token = new URLSearchParams(window.location.search).get('token') ?? '';
    const res = await apiRequest('/api/v1/auth/set-password', {
      method: 'POST',
      body: JSON.stringify({ token, password, confirmPassword }),
    });
    if (!res.success) {
      setError(res.error.message);
      return;
    }
    router.push('/login');
  };

  return (
    <AuthLayout>
      <div className="mb-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-subtle px-3 py-1 text-xs font-medium text-ink">
          <GraduationCap className="h-3.5 w-3.5 text-primary" />
          Crescent Grammar School
        </span>
        <h1 className="mt-3 text-xl font-semibold text-ink">
          {format(dict.auth.setPasswordWelcome, { name: 'Tariq Mahmood' })}
        </h1>
        <p className="mt-1 text-sm text-muted">
          {format(dict.auth.setPasswordSubtitle, { email: 'tariq@crescent.edu.pk' })}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label={dict.auth.newPassword}
          type={showPwd ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          endAdornment={
            <button
              type="button"
              onClick={() => setShowPwd((p) => !p)}
              aria-label="Toggle password visibility"
              className="p-2 text-muted hover:text-ink"
            >
              {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          }
        />

        <Input
          label={dict.auth.confirmPassword}
          type={showPwd ? 'text' : 'password'}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <div className="rounded-lg border border-border bg-canvas p-3.5">
          <p className="text-xs font-semibold text-ink mb-2">{dict.auth.passwordRequirements}</p>
          <ul className="space-y-1.5">
            {checks.map((item) => (
              <li key={item.label} className="flex items-center gap-2 text-xs text-muted">
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full ${
                    item.met ? 'bg-green-600 text-white' : 'bg-subtle text-muted'
                  }`}
                >
                  <Check className="h-2.5 w-2.5" />
                </span>
                <span className={item.met ? 'text-ink font-medium' : ''}>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {error ? (
          <p role="alert" className="rounded-lg bg-red-50 dark:bg-red-500/15 px-3 py-2 text-xs text-red-700 dark:text-red-300">
            {error}
          </p>
        ) : null}

        <Button type="submit" fullWidth>
          {dict.auth.activateAccount}
        </Button>
      </form>
    </AuthLayout>
  );
}
