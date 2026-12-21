import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, CheckCircle2, Clock, Lock } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui';
import {
  formatCountdownDuration,
  formatScheduleDateTime,
} from '../../utilities/dateFormat';

const STATUS_BADGE_VARIANT = {
  Upcoming: 'neutral',
  Active: 'cyan',
  Completed: 'success',
  'Submission Pending': 'primary',
  'Missed Deadline': 'danger',
};

/**
 * Individual round summary card with schedule, dynamic countdown, status badge,
 * and schedule-gated View Round action.
 */
export function RoundCard({ round }) {
  const countdown = formatCountdownDuration(round.remainingMs);
  const badgeVariant = STATUS_BADGE_VARIANT[round.status] || 'neutral';
  const isUpcoming = round.windowPhase === 'upcoming';
  const isClosed = round.windowPhase === 'closed';

  return (
    <Card interactive className="flex flex-col justify-between">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0e61ba]">
            Round 0{round.number}
          </span>
          <Badge variant={badgeVariant} dot>
            {round.status}
          </Badge>
        </div>

        <CardTitle className="mt-3 text-base">
          {round.title.replace(/^Round \d+:\s*/, '')}
        </CardTitle>
        <CardDescription className="text-xs leading-relaxed">
          {round.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-3 pt-1">
        {/* Start & End Times */}
        <div className="space-y-1.5 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              Starts
            </span>
            <span className="font-mono font-medium text-[#04182e]">
              {formatScheduleDateTime(round.startsAt)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              Ends
            </span>
            <span className="font-mono font-medium text-[#04182e]">
              {formatScheduleDateTime(round.endsAt)}
            </span>
          </div>
        </div>

        {/* Live Countdown / Post-Deadline Summary */}
        <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs">
          <span className="font-medium text-slate-500">
            {round.countdownLabel}
          </span>
          {isClosed ? (
            <span
              className={`font-semibold ${
                round.status === 'Completed' ? 'text-emerald-700' : 'text-red-600'
              }`}
            >
              {round.status === 'Completed' ? 'Submitted' : 'Closed'}
            </span>
          ) : (
            <span className="font-mono font-semibold text-[#0e61ba]">
              {countdown.formatted}
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter>
        {isUpcoming ? (
          <Button
            variant="outline"
            size="sm"
            fullWidth
            disabled
            leftIcon={Lock}
          >
            View Round (Locked Until Start)
          </Button>
        ) : isClosed ? (
          <Button
            variant="outline"
            size="sm"
            fullWidth
            disabled
            leftIcon={round.status === 'Completed' ? CheckCircle2 : Clock}
          >
            {round.status === 'Completed'
              ? 'Round Completed'
              : 'Deadline Passed'}
          </Button>
        ) : (
          <Link to={`/team/rounds/${round.number}`} className="w-full">
            <Button
              variant="primary"
              size="sm"
              fullWidth
              rightIcon={ArrowRight}
            >
              View Round
            </Button>
          </Link>
        )}
      </CardFooter>
    </Card>
  );
}
