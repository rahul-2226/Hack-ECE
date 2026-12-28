import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Clock, Cpu, LogOut, Users } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import { useEventData } from '../../context/EventDataContext';
import { formatCountdownDuration } from '../../utilities/dateFormat';
import { cn } from '../../utilities/cn';

/**
 * Top Examination Header:
 * - Logo + Examination name on the left
 * - Clickable Team Name dropdown (shows current team members + all team names)
 * - Live countdown timer pill
 * - Logout button at the far top-right end
 */
export function MinimalExamHeader() {
  const { team, rounds, examInstructions, logout } = useDashboard();
  const { teams } = useEventData();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!dropdownOpen) return undefined;

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen]);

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

  const memberNames = Array.isArray(team?.members) ? team.members : [];
  const allTeams = Array.isArray(teams) ? teams : [];

  return (
    <header
      className="relative z-40 shrink-0 border-b border-white/10 text-white"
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

        {/* Right: Team Dropdown + Timer + Logout */}
        <div className="flex shrink-0 items-center gap-2.5 text-xs sm:gap-3.5">
          {/* Clickable Team Name Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((open) => !open)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] font-medium text-sky-100 transition-colors hover:bg-white/[0.12] hover:text-white cursor-pointer"
            >
              <span className="hidden text-sky-200/75 sm:inline">Team:</span>
              <span className="font-bold text-white">{team.teamId}</span>
              {team.teamName && (
                <span className="hidden font-sans font-medium text-sky-200/90 md:inline">
                  • {team.teamName}
                </span>
              )}
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 text-sky-200/80 transition-transform',
                  dropdownOpen && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-72 overflow-hidden rounded-xl border border-[#35B6FF]/30 bg-[#050E26]/98 text-white shadow-2xl backdrop-blur-md"
              >
                {/* Current Team Members */}
                <div className="border-b border-white/10 px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#56E0E8]">
                      <Users className="h-3 w-3" aria-hidden="true" />
                      {team.teamName || team.teamId} Members
                    </span>
                    <span className="font-mono text-[10px] text-sky-200/65">
                      {team.teamId}
                    </span>
                  </div>

                  <ul className="mt-2 space-y-1">
                    {memberNames.length > 0 ? (
                      memberNames.map((member) => (
                        <li
                          key={member}
                          className="flex items-center justify-between rounded-md bg-white/[0.05] px-2.5 py-1.5 text-xs text-sky-50"
                        >
                          <span className="font-medium">{member}</span>
                          {team.teamLeader && member === team.teamLeader && (
                            <span className="rounded bg-[#35B6FF]/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#99F4EE]">
                              Leader
                            </span>
                          )}
                        </li>
                      ))
                    ) : (
                      <li className="text-xs text-sky-200/60">
                        No members listed.
                      </li>
                    )}
                  </ul>
                </div>

                {/* All Registered Team Names */}
                {allTeams.length > 0 && (
                  <div className="px-4 py-3">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-sky-200/65">
                      All Teams ({allTeams.length})
                    </p>
                    <ul className="mt-2 max-h-40 space-y-1 overflow-y-auto">
                      {allTeams.map((t) => {
                        const isCurrent = t.teamId === team.teamId;
                        return (
                          <li
                            key={t.teamId}
                            className={cn(
                              'flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs',
                              isCurrent
                                ? 'bg-[#257BFF]/25 font-semibold text-white ring-1 ring-[#35B6FF]/35'
                                : 'text-sky-100/80 hover:bg-white/[0.05]'
                            )}
                          >
                            <span className="truncate">{t.teamName}</span>
                            <span className="ml-2 shrink-0 font-mono text-[10px] text-sky-200/70">
                              {t.teamId}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" aria-hidden="true" />

          {/* Countdown Timer Pill */}
          <div className="inline-flex items-center gap-1.5 rounded-md border border-[#35B6FF]/35 bg-[#35B6FF]/12 px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-[#56E0E8]">
            <Clock className="h-3.5 w-3.5 text-[#56E0E8]" aria-hidden="true" />
            <span>{timerValue}</span>
          </div>

          {/* Logout Option at Top End */}
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-sky-100 transition-colors hover:border-rose-400/45 hover:bg-rose-500/20 hover:text-rose-200 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
