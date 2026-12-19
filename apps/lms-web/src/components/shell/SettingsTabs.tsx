'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/lib/i18n-context';

export function SettingsTabs() {
  const pathname = usePathname();
  const { dict } = useI18n();

  const items = [
    { href: '/settings/branding', label: dict.settings.brandingTitle },
    { href: '/settings/roles', label: dict.settings.rolesTitle },
    { href: '/settings/audit-logs', label: dict.settings.auditTitle },
    { href: '/settings/bulk-import', label: dict.settings.bulkImportTitle },
    { href: '/settings/notifications', label: 'Notifications' },
    { href: '/settings/backup', label: 'Backup & Export' },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-border pb-3">
      {items.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              active ? 'bg-primary/10 text-primary' : 'text-muted hover:text-ink'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
