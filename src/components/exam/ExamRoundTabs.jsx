import React from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { cn } from '../../utilities/cn';

/**
 * Slim horizontal round navigation tabs (ROUND 1 | ROUND 2 | ROUND 3)
 * placed directly beneath the minimal examination header.
 */
export function ExamRoundTabs({ rounds, selectedRoundId, onSelectRound }) {
  return (
    <nav
      aria-label="Examination round tabs"
      className="liquid-glass-subtle shrink-0 border-b border-[#a8caf0]/55"
    >
      <div className="mx-auto flex max-w-[1600px] items-stretch overflow-x-auto px-4 sm:px-5">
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
            <button
              key={round.id}
              type="button"
              disabled={isLocked}
              onClick={() => {
                if (!isLocked) onSelectRound(round.id);
              }}
              aria-current={isSelected ? 'step' : undefined}
              className={cn(
                'relative flex shrink-0 items-center gap-2.5 border-b-2 px-4 py-2.5 text-left transition-colors',
                isLocked
                  ? 'cursor-not-allowed border-transparent text-slate-400'
                  : isSelected
                  ? 'cursor-pointer border-[#1c1b19] bg-[#fbf9f5] text-[#1c1b19] shadow-2xs'
                  : 'cursor-pointer border-transparent text-[#6f695e] hover:bg-[#ebe4d8]/65 hover:text-[#1c1b19]'
              )}
            >
              <span
                className={cn(
                  'font-mono text-[11px] font-bold uppercase tracking-wide',
                  isLocked
                    ? 'text-slate-400'
                    : isSelected || isActive
                    ? 'text-[#0e61ba]'
                    : 'text-[#04182e]'
                )}
              >
                ROUND {round.number}
              </span>

              <span className="text-xs font-semibold whitespace-nowrap">
                {round.name}
              </span>

              <span
                className={cn(
                  'inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                  isCompleted
                    ? 'bg-emerald-50 text-emerald-700'
                    : isActive
                    ? 'bg-[#eaf0ec] text-[#2f4f3b] border border-[#bfd0c5]'
                    : isTimeCompleted
                    ? 'bg-[#f6ebe9] text-[#803227] border border-[#e0c1bc]'
                    : 'bg-[#ebe4d8] text-[#544f46] border border-[#d4cab8]'
                )}
              >
                {isLocked && <Lock className="h-2.5 w-2.5" aria-hidden="true" />}
                {isCompleted && (
                  <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                )}
                <span>{round.status}</span>
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
