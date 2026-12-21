import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Hash } from 'lucide-react';
import { Badge, Button } from '../ui';
import { RoundStatusBadge } from './RoundStatusBadge';
import { cn } from '../../utilities/cn';

/**
 * Header block for individual Round Detail pages (/team/rounds/:roundNumber).
 */
export function RoundHeader({ round, allRounds, teamId }) {
  return (
    <section className="rounded-2xl liquid-glass p-6 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/team/rounds">
          <Button variant="outline" size="sm" leftIcon={ArrowLeft}>
            Back to Rounds
          </Button>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="neutral">
            <Hash className="h-3 w-3" aria-hidden="true" />
            <span>{teamId}</span>
          </Badge>
          <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0e61ba]">
            Round 0{round.number}
          </span>
          <RoundStatusBadge status={round.roundStatus || round.status} />
        </div>
      </div>

      <div className="mt-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0e61ba]">
            ECE Hackathon • Round Workspace
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#04182e] sm:text-3xl">
            {round.title}
          </h1>
        </div>

        {/* Quick Round Switcher */}
        <nav
          aria-label="Switch between rounds"
          className="inline-flex rounded-xl border border-slate-200 bg-[#f0f7ff] p-1"
        >
          {allRounds.map((item) => {
            const isCurrent = item.number === round.number;
            return (
              <Link
                key={item.id}
                to={`/team/rounds/${item.number}`}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                  isCurrent
                    ? 'bg-[#0e61ba] text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-white hover:text-[#04182e]'
                )}
              >
                Round {item.number}
              </Link>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
