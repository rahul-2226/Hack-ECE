import React, { useState } from 'react';
import { CheckCircle2, Clock, Lock } from 'lucide-react';
import { cn } from '../../utilities/cn';
import {
  formatCountdownDuration,
  formatScheduleDateTime,
} from '../../utilities/dateFormat';

/**
 * Slim dark sapphire horizontal round navigation tabs (ROUND 1 | ROUND 2 | ROUND 3)
 * placed directly beneath the minimal examination header.
 *
 * Hovering over ANY locked/upcoming round shows a live countdown tooltip
 * displaying how much time remains until that round unlocks.
 */
export function ExamRoundTabs({ rounds, selectedRoundId, onSelectRound }) {
  const [hoveredRoundId, setHoveredRoundId] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ left: 0, top: 0 });

  const hoveredRound = hoveredRoundId
    ? rounds.find((r) => r.id === hoveredRoundId) || null
    : null;

  const handleEnter = (event, round, isLocked) => {
    if (!isLocked) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setTooltipPos({
      left: Math.max(12, Math.min(window.innerWidth - 260, rect.left + rect.width / 2 - 120)),
      top: rect.bottom + 8,
    });
    setHoveredRoundId(round.id);
  };

  const handleLeave = () => {
    setHoveredRoundId(null);
  };

  const hoveredIsDisabled = hoveredRound?.windowState === 'DISABLED';
  const hoveredRemaining =
    hoveredRound && !hoveredIsDisabled
      ? formatCountdownDuration(hoveredRound.remainingMs).formatted
      : null;

  return (
    <>
      <nav
        aria-label="Examination round tabs"
        className="shrink-0 border-b border-slate-200 bg-[#071636]"
      >
        <div className="mx-auto flex w-full max-w-[1920px] items-stretch overflow-x-auto px-4 sm:px-6">
          {rounds.map((round) => {
            const isSelected = round.id === selectedRoundId;
            const isActive = round.windowState === 'ACTIVE';
            const isCompleted = round.status === 'Completed';
            const isLocked =
              round.windowState === 'LOCKED' ||
              round.windowState === 'UPCOMING' ||
              round.windowState === 'DISABLED';
            const isTimeCompleted = round.windowState === 'TIME_COMPLETED';

            return (
              <div
                key={round.id}
                onMouseEnter={(e) => handleEnter(e, round, isLocked)}
                onMouseLeave={handleLeave}
                className="flex shrink-0 items-stretch"
              >
                <button
                  type="button"
                  disabled={isLocked}
                  aria-disabled={isLocked || undefined}
                  onClick={() => {
                    if (!isLocked) onSelectRound(round.id);
                  }}
                  aria-current={isSelected ? 'step' : undefined}
                  className={cn(
                    'relative flex shrink-0 items-center gap-2.5 border-b-2 px-5 py-2.5 text-left transition-colors',
                    isLocked
                      ? 'cursor-not-allowed border-transparent text-sky-200/45 hover:bg-white/[0.04] hover:text-sky-100/75'
                      : isSelected
                      ? 'cursor-pointer border-[#56E0E8] bg-white/[0.08] text-white'
                      : 'cursor-pointer border-transparent text-sky-100/70 hover:bg-white/[0.04] hover:text-white'
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-[11px] font-bold uppercase tracking-wider',
                      isLocked
                        ? 'text-sky-200/45'
                        : isSelected || isActive
                        ? 'text-[#56E0E8]'
                        : 'text-sky-200/80'
                    )}
                  >
                    ROUND {round.number}
                  </span>

                  <span className="text-xs font-semibold whitespace-nowrap">
                    {round.name}
                  </span>

                  <span
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                      isCompleted
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : isActive
                        ? 'bg-[#35B6FF]/20 text-[#99F4EE]'
                        : isTimeCompleted
                        ? 'bg-rose-500/20 text-rose-300'
                        : 'bg-white/10 text-sky-200/60'
                    )}
                  >
                    {isLocked && <Lock className="h-2.5 w-2.5" aria-hidden="true" />}
                    {isCompleted && (
                      <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                    )}
                    <span>{round.status}</span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Fixed Live Countdown Tooltip for Any Locked Round */}
      {hoveredRound && (
        <div
          role="tooltip"
          style={{ left: tooltipPos.left, top: tooltipPos.top }}
          className="pointer-events-none fixed z-50 w-[240px] rounded-xl border border-[#35B6FF]/35 bg-[#050E26]/95 px-3.5 py-2.5 text-white shadow-xl backdrop-blur-md"
        >
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#56E0E8]">
            <Clock className="h-3 w-3" aria-hidden="true" />
            <span>
              {hoveredIsDisabled
                ? `Round ${hoveredRound.number} Disabled`
                : `Round ${hoveredRound.number} Unlocks In`}
            </span>
          </div>

          {hoveredIsDisabled ? (
            <p className="mt-1 text-xs text-sky-100/75">
              Access is currently disabled by the organizer.
            </p>
          ) : (
            <>
              <p className="mt-1 font-mono text-lg font-bold tabular-nums leading-none text-white">
                {hoveredRemaining}
              </p>
              <p className="mt-1.5 font-mono text-[10px] text-sky-200/65">
                Opens: {formatScheduleDateTime(hoveredRound.startsAt)}
              </p>
            </>
          )}
        </div>
      )}
    </>
  );
}
