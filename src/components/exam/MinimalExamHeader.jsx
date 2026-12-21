import React from 'react';
import { Clock, Cpu } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { formatCountdownDuration } from '../../utilities/dateFormat';

/**
 * Minimal Examination Header containing ONLY:
 * 1. Small ECE Examination Portal logo
 * 2. Examination name
 * 3. Team ID in small text
 * 4. Current examination timer
 *
 * Intentionally contains no navigation menus, dropdowns, announcements, or extra buttons.
 */
export function MinimalExamHeader() {
  const { team, rounds, examInstructions } = useDashboard();

  const activeRound = rounds.find((r) => r.windowState === 'ACTIVE') || null;
  const nextRound =
    !activeRound
      ? rounds.find(
          (r) => r.windowState === 'UPCOMING' || r.windowState === 'LOCKED'
        ) || null
      : null;

  const timerTarget = activeRound || nextRound;
  const timerValue = timerTarget
    ? formatCountdownDuration(timerTarget.remainingMs).formatted
    : '00:00:00';

  return (
    <header className="liquid-glass-subtle shrink-0 border-b border-white/75">
      <div className="mx-auto flex h-11 max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-5">
        {/* Small Logo + Examination Name */}
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#1c1b19] text-[#fbf9f5]">
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="truncate font-display text-xs font-bold tracking-tight text-[#1c1b19] sm:text-sm">
            {examInstructions?.examTitle || 'ECE Examination Portal'}
          </span>
        </div>

        {/* Team ID + Current Examination Timer */}
        <div className="flex shrink-0 items-center gap-3 text-xs">
          <span className="font-mono text-[11px] font-semibold text-slate-600">
            Team: <span className="text-[#04182e]">{team.teamId}</span>
          </span>

          <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />

          <div className="inline-flex items-center gap-1.5 rounded-md border border-[#d4cab8] bg-[#efe9de] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-[#1c1b19]">
            <Clock className="h-3.5 w-3.5 text-[#8c6d46]" aria-hidden="true" />
            <span>{timerValue}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
