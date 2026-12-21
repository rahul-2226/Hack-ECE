import React from 'react';
import { Clock } from 'lucide-react';
import { formatCountdownDuration } from '../../utilities/dateFormat';
import { cn } from '../../utilities/cn';

/**
 * Reusable live countdown displaying Days, Hours, Minutes, and Seconds,
 * or "Round Closed" once the scheduled end time passes.
 * Uses the shared `remainingMs` computed from DashboardContext's single interval.
 */
export function RoundCountdown({
  windowState,
  remainingMs,
  countdownLabel,
  compact = false,
}) {
  const { days, hours, minutes, seconds } = formatCountdownDuration(remainingMs);
  const paddedDays = days.padStart(2, '0');

  if (windowState === 'CLOSED' || windowState === 'DISABLED') {
    return (
      <div
        className={cn(
          'rounded-xl border border-slate-200/80 bg-[#f0f7ff] text-center',
          compact ? 'px-3.5 py-2.5 flex items-center justify-between' : 'p-4'
        )}
      >
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          Timer Status
        </span>
        <p
          className={cn(
            'font-semibold',
            windowState === 'DISABLED' ? 'text-slate-500' : 'text-red-600',
            compact ? 'text-xs' : 'mt-1.5 text-base'
          )}
        >
          {windowState === 'DISABLED' ? 'Round Disabled' : 'Round Closed'}
        </p>
      </div>
    );
  }

  const segments = [
    { label: 'DAYS', value: paddedDays },
    { label: 'HRS', value: hours },
    { label: 'MIN', value: minutes },
    { label: 'SEC', value: seconds },
  ];

  if (compact) {
    return (
      <div className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-slate-500">{countdownLabel}</span>
          <span
            className={cn(
              'font-mono font-semibold',
              windowState === 'ACTIVE' ? 'text-[#0e61ba]' : 'text-[#04182e]'
            )}
          >
            {paddedDays}d : {hours}h : {minutes}m : {seconds}s
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-blue-200/70 bg-blue-50/45 p-4 text-center">
      <p className="text-xs font-medium text-slate-600">{countdownLabel}</p>
      <div className="mt-2.5 grid grid-cols-4 gap-2 font-mono">
        {segments.map((seg, idx) => (
          <div
            key={seg.label}
            className="rounded-lg border border-slate-200/80 bg-white px-2 py-2 shadow-2xs"
          >
            <span
              className={cn(
                'block text-lg font-bold sm:text-xl',
                idx === 3 ? 'text-[#3f85d1]' : 'text-[#0e61ba]'
              )}
            >
              {seg.value}
            </span>
            <span className="mt-0.5 block font-sans text-[10px] font-medium text-slate-400">
              {seg.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
