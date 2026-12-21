import React from 'react';
import { Radio } from 'lucide-react';
import { Badge } from '../ui';
import { useDashboard } from '../../context/DashboardContext';

/**
 * Hero welcome header for the Participant Dashboard.
 */
export function WelcomeSection() {
  const { team, eventName, eventStatusLabel } = useDashboard();

  return (
    <section
      id="dashboard-top"
      className="flex flex-col justify-between gap-4 rounded-2xl liquid-glass p-6 shadow-xs sm:flex-row sm:items-center sm:p-7"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#0e61ba]">
          {eventName}
        </p>
        <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#04182e] sm:text-3xl">
          Welcome Back, {team.teamId}!
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
          Your hackathon workspace is ready. Track your progress and manage your
          rounds from here.
        </p>
      </div>

      <div className="flex flex-col items-start gap-2 sm:items-end shrink-0">
        <Badge variant="cyan" dot className="px-3 py-1 text-xs font-semibold">
          <Radio className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{eventStatusLabel}</span>
        </Badge>
        <span className="text-[11px] font-medium text-slate-400">
          Frontend Demo Session Active
        </span>
      </div>
    </section>
  );
}
