'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AuthLayout } from '@/components/shell/AuthLayout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useI18n } from '@/lib/i18n-context';

export default function ForgotPasswordPage() {
  const { dict } = useI18n();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <AuthLayout>
      <h1 className="text-xl font-semibold text-ink">{dict.auth.forgotTitle}</h1>
      <p className="text-sm text-muted mt-1 mb-5">{dict.auth.forgotSubtitle}</p>

      {sent ? (
        <div className="rounded-lg bg-green-50 dark:bg-green-500/15 p-4 text-sm text-green-800 dark:text-green-300 mb-4">
          If an account exists for {email}, a reset link has been queued.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label={dict.auth.emailLabel}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Button type="submit" fullWidth>
            {dict.auth.sendResetLink}
          </Button>
        </form>
      )}

      <div className="mt-4 text-center">
        <Link href="/login" className="text-xs font-medium text-muted hover:text-ink">
          {dict.auth.backToPassword}
        </Link>
      </div>
    </AuthLayout>
  );
}
