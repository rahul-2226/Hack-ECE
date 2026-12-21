import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, ExternalLink } from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui';
import {
  formatScheduleDate,
  formatScheduleTime,
} from '../../utilities/dateFormat';
import { RoundCountdown } from './RoundCountdown';
import { RoundStatusBadge } from './RoundStatusBadge';

/**
 * Overview card for an independently scheduled hackathon round on /team/rounds.
 */
export function RoundCard({ round }) {
  return (
    <Card interactive className="flex flex-col justify-between">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0e61ba]">
            Round 0{round.number}
          </span>
          <RoundStatusBadge status={round.roundStatus || round.status} />
        </div>

        <CardTitle className="mt-3 text-base">{round.name}</CardTitle>
        <CardDescription className="text-xs leading-relaxed">
          {round.shortDescription}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-3 pt-1">
        {/* Scheduled Date, Start Time, End Time */}
        <div className="space-y-1.5 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              Date
            </span>
            <span className="font-mono font-medium text-[#04182e]">
              {formatScheduleDate(round.startsAt)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              Window
            </span>
            <span className="font-mono font-medium text-[#04182e]">
              {formatScheduleTime(round.startsAt)} –{' '}
              {formatScheduleTime(round.endsAt)}
            </span>
          </div>
        </div>

        <RoundCountdown
          windowState={round.windowState}
          remainingMs={round.remainingMs}
          countdownLabel={round.countdownLabel}
          compact
        />
      </CardContent>

      <CardFooter className="gap-2">
        {Boolean(round.isExternalExam || round.number === 1) &&
          round.windowState === 'ACTIVE' && (
            <a
              href={round.activityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button
                variant="primaryCyan"
                size="sm"
                fullWidth
                rightIcon={ExternalLink}
              >
                START EXAM
              </Button>
            </a>
          )}
        <Link to={`/team/rounds/${round.number}`} className="flex-1">
          <Button
            variant={round.windowState === 'ACTIVE' ? 'outline' : 'outline'}
            size="sm"
            fullWidth
            rightIcon={ArrowRight}
          >
            View Round
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
