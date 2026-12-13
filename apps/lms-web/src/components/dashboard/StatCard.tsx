import React from 'react';
import { Badge } from '@/components/ui/Badge';

interface StatCardProps {
  label: string;
  value: string;
  meta: string;
  icon: React.ReactNode;
  tone?: 'primary' | 'neutral';
}

export function StatCard({ label, value, meta, icon, tone = 'neutral' }: StatCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 flex flex-col justify-between gap-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-muted">{label}</span>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-2xl font-bold tracking-tight text-ink">{value}</span>
        <Badge tone={tone}>{meta}</Badge>
      </div>
    </div>
  );
}
