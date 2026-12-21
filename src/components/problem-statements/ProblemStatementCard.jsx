import React from 'react';
import { Calendar, CheckCircle2, Clock, Eye, Lock } from 'lucide-react';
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
  formatScheduleTime,
} from '../../utilities/dateFormat';
import { cn } from '../../utilities/cn';

const AVAILABILITY_BADGE = {
  UPCOMING: 'neutral',
  OPEN: 'success',
  CLOSED: 'danger',
  DISABLED: 'neutral',
};

const DIFFICULTY_BADGE = {
  Beginner: 'cyan',
  Intermediate: 'primary',
  Advanced: 'warning',
};

/**
 * Problem Statement card displaying per-PS metadata, selection window,
 * live countdown, View Details trigger, and state-aware Select PS action.
 */
export function ProblemStatementCard({
  ps,
  windowStatus,
  isTeamLocked,
  isSelectedByTeam,
  onViewDetails,
  onSelectPs,
}) {
  const countdown = formatCountdownDuration(windowStatus.remainingMs);
  const canSelect = windowStatus.state === 'OPEN' && !isTeamLocked;

  return (
    <Card
      interactive
      className={cn(
        'flex flex-col justify-between',
        isSelectedByTeam && 'border-emerald-300 ring-1 ring-emerald-200'
      )}
    >
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0e61ba]">
            {ps.id}
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            {isSelectedByTeam && (
              <Badge variant="success" dot>
                Selected
              </Badge>
            )}
            <Badge variant={AVAILABILITY_BADGE[windowStatus.state]} dot>
              {windowStatus.state}
            </Badge>
          </div>
        </div>

        <CardTitle className="mt-3 text-base leading-snug">{ps.title}</CardTitle>
        <CardDescription className="text-xs leading-relaxed">
          {ps.shortDescription}
        </CardDescription>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge variant="neutral">{ps.category}</Badge>
          <Badge variant={DIFFICULTY_BADGE[ps.difficulty] || 'neutral'}>
            {ps.difficulty}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pt-1">
        {/* Per-PS Window Times */}
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3 text-xs">
          <div>
            <p className="inline-flex items-center gap-1 text-[11px] text-slate-500">
              <Calendar className="h-3 w-3 text-slate-400" aria-hidden="true" />
              Opens
            </p>
            <p className="mt-0.5 font-mono font-semibold text-[#04182e]">
              {formatScheduleTime(ps.opensAt)}
            </p>
          </div>
          <div>
            <p className="inline-flex items-center gap-1 text-[11px] text-slate-500">
              <Clock className="h-3 w-3 text-slate-400" aria-hidden="true" />
              Closes
            </p>
            <p className="mt-0.5 font-mono font-semibold text-[#04182e]">
              {formatScheduleTime(ps.closesAt)}
            </p>
          </div>
        </div>

        {/* Individual Live Countdown */}
        <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs">
          <span className="font-medium text-slate-500">
            {windowStatus.countdownLabel}
          </span>
          {windowStatus.state === 'CLOSED' || windowStatus.state === 'DISABLED' ? (
            <span className="font-semibold text-red-600">
              {windowStatus.state === 'DISABLED' ? 'Disabled' : 'Closed'}
            </span>
          ) : (
            <span
              className={cn(
                'font-mono font-semibold',
                windowStatus.state === 'OPEN' ? 'text-[#0e61ba]' : 'text-slate-700'
              )}
            >
              {countdown.formatted}
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="grid grid-cols-2 gap-2.5">
        <Button
          variant="outline"
          size="sm"
          leftIcon={Eye}
          onClick={() => onViewDetails(ps)}
        >
          View Details
        </Button>

        {isSelectedByTeam ? (
          <Button
            variant="outline"
            size="sm"
            disabled
            leftIcon={CheckCircle2}
            className="border-emerald-200 text-emerald-700"
          >
            Selected
          </Button>
        ) : isTeamLocked ? (
          <Button variant="outline" size="sm" disabled leftIcon={Lock}>
            Select PS
          </Button>
        ) : (
          <Button
            variant={canSelect ? 'primary' : 'outline'}
            size="sm"
            disabled={!canSelect}
            leftIcon={canSelect ? undefined : Lock}
            onClick={() => onSelectPs(ps)}
          >
            Select PS
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
