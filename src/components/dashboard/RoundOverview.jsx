import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { Badge, Button } from '../ui';
import { useDashboard } from '../../context/DashboardContext';
import { RoundCard } from './RoundCard';

/**
 * Three-round overview grid showing independent schedules and statuses.
 */
export function RoundOverview() {
  const { rounds } = useDashboard();

  return (
    <section aria-labelledby="rounds-heading" className="space-y-4">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#0e61ba]" aria-hidden="true" />
            <h2
              id="rounds-heading"
              className="font-display text-xl font-bold text-[#04182e]"
            >
              Competition Rounds
            </h2>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            All three rounds open independently based on their scheduled start
            time—prior round submission is not required.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Badge variant="neutral">3 Independent Rounds</Badge>
          <Link to="/team/rounds">
            <Button variant="outline" size="sm" rightIcon={ArrowRight}>
              All Rounds
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {rounds.map((round) => (
          <RoundCard key={round.id} round={round} />
        ))}
      </div>
    </section>
  );
}
