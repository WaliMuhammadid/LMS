'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, GraduationCap, ShieldCheck } from 'lucide-react';
import { AuthLayout } from '@/components/shell/AuthLayout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { apiRequest } from '@/lib/api-client';
import { useI18n } from '@/lib/i18n-context';

export default function LoginPage() {
  const { dict } = useI18n();
  const router = useRouter();
  const [identifierType, setIdentifierType] = useState<'EMAIL' | 'PHONE'>('EMAIL');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const payload =
        identifierType === 'EMAIL'
          ? { identifierType, email: identifier.trim(), password }
          : { identifierType, phone: identifier.trim(), password };
      const res = await apiRequest<{
        requiresTwoFactor?: boolean;
        challengeToken?: string;
        accessToken?: string;
        user?: unknown;
      }>('/api/v1/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      if (!res.success) {
        setError(res.error.message);
        return;
      }

      if (res.data.requiresTwoFactor && res.data.challengeToken) {
        window.sessionStorage.setItem('lms_2fa_challenge', res.data.challengeToken);
        router.push('/2fa');
        return;
      }

      if (res.data.accessToken) {
        window.localStorage.setItem('lms_access_token', res.data.accessToken);
        window.localStorage.setItem('lms_user', JSON.stringify(res.data.user));
        router.push('/dashboard');
      }
    } catch {
      setError('Unable to reach server. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="flex flex-col items-center text-center mb-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3">
          <GraduationCap className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-semibold text-ink">Crescent Grammar School</h1>
        <p className="text-sm text-muted mt-1">{dict.app.learningPortalSubtitle}</p>
      </div>

      <div className="grid grid-cols-2 rounded-lg bg-subtle p-1 mb-5" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={identifierType === 'EMAIL'}
          onClick={() => setIdentifierType('EMAIL')}
          className={`min-h-[36px] rounded-md text-xs font-medium transition-colors ${
            identifierType === 'EMAIL' ? 'bg-surface text-ink shadow-sm' : 'text-muted'
          }`}
        >
          {dict.auth.emailTab}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={identifierType === 'PHONE'}
          onClick={() => setIdentifierType('PHONE')}
          className={`min-h-[36px] rounded-md text-xs font-medium transition-colors ${
            identifierType === 'PHONE' ? 'bg-surface text-ink shadow-sm' : 'text-muted'
          }`}
        >
          {dict.auth.phoneTab}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label={identifierType === 'EMAIL' ? dict.auth.emailLabel : dict.auth.phoneLabel}
          type={identifierType === 'EMAIL' ? 'email' : 'tel'}
          placeholder={identifierType === 'EMAIL' ? 'tariq@crescent.edu.pk' : '+923001234567'}
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          required
        />

        <Input
          label={dict.auth.passwordLabel}
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          endAdornment={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="p-2 text-muted hover:text-ink"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          }
        />

        <div className="flex justify-end">
          <Link href="/forgot-password" className="text-xs font-medium text-primary hover:underline">
            {dict.auth.forgotPassword}
          </Link>
        </div>

        {error ? (
          <p role="alert" className="rounded-lg bg-red-50 dark:bg-red-500/15 px-3 py-2 text-xs text-red-700 dark:text-red-300">
            {error}
          </p>
        ) : null}

        <Button type="submit" fullWidth disabled={loading}>
          {dict.auth.signIn}
        </Button>

        <Button type="button" variant="secondary" fullWidth onClick={() => router.push('/otp')}>
          {dict.auth.signInOtp}
        </Button>

        <div className="relative my-4 flex items-center justify-center">
          <div className="w-full border-t border-border" />
          <span className="bg-surface px-3 text-xs text-muted">{dict.auth.orDivider}</span>
          <div className="w-full border-t border-border" />
        </div>

        <Button type="button" variant="secondary" fullWidth onClick={() => setError('SSO not configured for demo tenant.')}>
          <ShieldCheck className="h-4 w-4 text-primary" />
          <span>{dict.auth.ssoButton}</span>
        </Button>
      </form>
    </AuthLayout>
  );
}
