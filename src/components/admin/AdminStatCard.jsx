import React from 'react';
import { cn } from '../../utilities/cn';

const ACCENT_STYLES = {
  blue: 'bg-[#EFF6FF] text-[#146EF5]',
  cyan: 'bg-cyan-50 text-cyan-700',
  emerald: 'bg-emerald-50 text-emerald-700',
  amber: 'bg-amber-50 text-amber-700',
};

/**
 * Clean SaaS KPI statistic card for Organizer overview metrics.
 */
export function AdminStatCard({
  label,
  value,
  subtext,
  icon: Icon,
  accent = 'blue',
  className,
}) {
  return (
    <div
      className={cn(
        'flex items-start justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)]',
        className
      )}
    >
      <div className="min-w-0">
        <p className="text-xs font-semibold text-slate-500">{label}</p>
        <p className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
          {value}
        </p>
        {subtext && (
          <p className="mt-1 text-[11px] font-medium text-slate-400">
            {subtext}
          </p>
        )}
      </div>

      {Icon && (
        <span
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
            ACCENT_STYLES[accent] || ACCENT_STYLES.blue
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      )}
    </div>
  );
}
