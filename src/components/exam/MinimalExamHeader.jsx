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
    <header
      className="shrink-0 border-b border-white/10 text-white"
      style={{
        background: 'linear-gradient(90deg, #050E26 0%, #0A2050 60%, #0E2B6B 100%)',
      }}
    >
      <div className="mx-auto flex h-12 w-full max-w-[1920px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* Small Logo + Examination Name */}
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#257BFF] text-white ring-1 ring-white/20">
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="truncate font-display text-xs font-semibold tracking-tight text-white sm:text-sm">
            {examInstructions?.examTitle || 'ECE Examination Portal'}
          </span>
        </div>

        {/* Team ID + Current Examination Timer */}
        <div className="flex shrink-0 items-center gap-3.5 text-xs">
          <span className="font-mono text-[11px] font-medium text-sky-200/80">
            Team: <span className="font-bold text-white">{team.teamId}</span>
          </span>

          <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />

          <div className="inline-flex items-center gap-1.5 rounded-md border border-[#35B6FF]/35 bg-[#35B6FF]/12 px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-[#56E0E8]">
            <Clock className="h-3.5 w-3.5 text-[#56E0E8]" aria-hidden="true" />
            <span>{timerValue}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
