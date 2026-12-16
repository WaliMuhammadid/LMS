'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';

interface ModuleUpgradeCardProps {
  moduleName: string;
  currentPlanName: string;
  description: string;
  features: string[];
  isInstitutionAdmin: boolean;
}

export function ModuleUpgradeCard({
  moduleName,
  currentPlanName,
  description,
  features,
  isInstitutionAdmin,
}: ModuleUpgradeCardProps) {
  const { dict } = useI18n();

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-xl border border-border bg-surface p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <ShieldAlert className="h-6 w-6" />
        </div>

        <p className="mt-4 inline-flex items-center rounded-full border border-border bg-canvas px-3 py-1 text-xs font-medium text-muted">
          Current Plan: {currentPlanName}
        </p>

        <h1 className="mt-3 text-xl font-semibold text-ink">
          {moduleName} is not included in your {currentPlanName}
        </h1>
        <p className="mt-2 text-sm text-muted">{description}</p>

        <ul className="mt-5 space-y-2 rounded-xl border border-border bg-canvas p-4 text-start text-sm text-ink">
          {features.map((feat) => (
            <li key={feat} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col items-center gap-3">
          {isInstitutionAdmin ? (
            <button
              type="button"
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-white hover:bg-primary/90"
            >
              {dict.optionalModules.upgradeCardButton}
            </button>
          ) : (
            <div className="w-full rounded-lg border border-border bg-canvas px-4 py-3 text-sm font-medium text-muted">
              {dict.optionalModules.contactAdminNote}
            </div>
          )}

          <Link
            href="/dashboard"
            className="text-sm font-medium text-muted hover:text-ink"
          >
            {dict.optionalModules.returnDashboard}
          </Link>
        </div>
      </div>
    </div>
  );
}
