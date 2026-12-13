import React from 'react';
import { Layers } from 'lucide-react';

interface QuotaBarProps {
  title: string;
  summary: string;
  percent: number;
}

export function QuotaBar({ title, summary, percent }: QuotaBarProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Layers className="h-4 w-4 text-primary" />
          <span>{title}</span>
        </div>
        <span className="text-xs text-muted">{summary}</span>
      </div>
      <div className="h-2 w-full rounded-full bg-subtle overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${Math.min(Math.max(percent, 0), 100)}%` }}
        />
      </div>
    </div>
  );
}
