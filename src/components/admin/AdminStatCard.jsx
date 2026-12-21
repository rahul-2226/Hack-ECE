import React from 'react';
import { MistCardSurface } from '../ui';

/**
 * Compact frosted-glass MistCard statistic card for Organizer overview metrics.
 */
export function AdminStatCard({
  label,
  value,
  subtext,
  icon: Icon,
  accent = 'blue',
}) {
  const toneMap = {
    blue: 'blue',
    cyan: 'cyan',
    emerald: 'emerald',
    amber: 'amber',
    teal: 'teal',
    rose: 'rose',
    navy: 'navy',
  };

  return (
    <MistCardSurface
      tone={toneMap[accent] || 'blue'}
      className="min-h-[136px] p-5"
    >
      <div className="flex h-full flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-3">
          <span className="max-w-[160px] text-sm font-medium leading-snug text-white/90">
            {label}
          </span>
          {Icon && (
            <span className="card-mist__icon-oval flex h-12 w-10 shrink-0 items-center justify-center rounded-full text-white">
              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
          )}
        </div>

        <div>
          <p className="font-display text-3xl font-light leading-none tracking-tight text-white tabular-nums">
            {value}
          </p>
          {subtext && (
            <p className="mt-1.5 text-xs font-medium text-white/80">
              {subtext}
            </p>
          )}
        </div>
      </div>
    </MistCardSurface>
  );
}
