import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Lock,
  Radio,
  Send,
} from 'lucide-react';
import { Badge, Button } from '../ui';
import { RoundStatusBadge } from '../rounds';
import { useDashboard } from '../../context/DashboardContext';
import {
  formatCountdownDuration,
  formatScheduleDateTime,
} from '../../utilities/dateFormat';
import { cn } from '../../utilities/cn';

/**
 * Right-column Examination Rounds Panel displaying Round 1 (CompCarta EDA Cloud),
 * Round 2, and Round 3 with independent schedules, live countdowns, and actions.
 */
export function ExamRoundsPanel() {
  const { rounds } = useDashboard();

  return (
    <section
      aria-label="Examination Rounds Panel"
      className="flex flex-col rounded-2xl liquid-glass lg:h-[calc(100vh-140px)] lg:min-h-[600px]"
    >
      {/* Panel Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#f0f7ff] px-4 py-3 rounded-t-2xl">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#3f85d1]" aria-hidden="true" />
          <h2 className="font-display text-sm font-bold uppercase tracking-wide text-[#04182e]">
            Examination Rounds
          </h2>
          <Badge variant="cyan">3 Independent</Badge>
        </div>

        <span className="text-[11px] font-medium text-slate-500">
          Each round opens strictly by schedule
        </span>
      </div>

      {/* Independent Rounds Stack */}
      <div className="flex-1 space-y-3.5 overflow-y-auto p-4">
        {rounds.map((round) => {
          const isExternalExam = Boolean(round.isExternalExam || round.number === 1);
          const isActive = round.windowState === 'ACTIVE';
          const isUpcoming = round.windowState === 'UPCOMING';
          const isDisabled = round.windowState === 'DISABLED';
          const countdown = formatCountdownDuration(round.remainingMs);
          const hasActivityUrl = Boolean(round.activityUrl?.trim());

          return (
            <article
              key={round.id}
              className={cn(
                'rounded-xl border p-4 transition-colors',
                isExternalExam && isActive
                  ? 'border-[#0e61ba]/45 bg-blue-50/25'
                  : isActive
                  ? 'border-cyan-200/90 bg-white'
                  : 'border-slate-200/90 bg-[#f0f7ff]/60'
              )}
            >
              {/* Round Header */}
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-[#0e61ba] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                      ROUND {round.number}
                    </span>
                    {isExternalExam && (
                      <Badge variant="cyan" dot>
                        <Radio className="h-3 w-3" aria-hidden="true" />
                        {round.platformLabel || 'CompCarta EDA Cloud'}
                      </Badge>
                    )}
                    {round.submission && (
                      <Badge variant="success" dot>
                        <CheckCircle2 className="h-3 w-3" />
                        {round.submission.status}
                      </Badge>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-[#04182e]">
                    {round.title}
                  </h3>
                </div>

                <RoundStatusBadge status={round.roundStatus || round.status} />
              </div>

              {/* Instructions */}
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {round.shortDescription}
              </p>

              {round.instructions?.length > 0 && (
                <ul className="mt-2.5 space-y-1 rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-[11px] text-slate-600">
                  {round.instructions.slice(0, 2).map((step) => (
                    <li key={step} className="flex items-start gap-1.5">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[#3f85d1]" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Schedule & Countdown Strip */}
              <div className="mt-3 grid gap-2 rounded-lg border border-slate-200/80 bg-white p-2.5 text-[11px] sm:grid-cols-3">
                <div className="flex items-center gap-1.5 text-slate-600">
                  <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-400">Start</span>
                    <span className="font-mono font-semibold text-[#04182e]">
                      {formatScheduleDateTime(round.startsAt)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-slate-600">
                  <Clock className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-400">End</span>
                    <span className="font-mono font-semibold text-[#04182e]">
                      {formatScheduleDateTime(round.endsAt)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center sm:text-right">
                  <span className="text-[10px] text-slate-400">
                    {round.countdownLabel}
                  </span>
                  <span
                    className={cn(
                      'font-mono text-xs font-bold',
                      isActive
                        ? 'text-[#0e61ba]'
                        : isUpcoming
                        ? 'text-[#04182e]'
                        : 'text-red-600'
                    )}
                  >
                    {isActive || isUpcoming
                      ? countdown.formatted
                      : isDisabled
                      ? 'Disabled'
                      : 'Round Closed'}
                  </span>
                </div>
              </div>

              {/* Exam Destination & Action Controls */}
              {isExternalExam ? (
                <div className="mt-3 space-y-2 rounded-lg border border-blue-200/80 bg-blue-50/45 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#04182e]">
                      External Exam Destination:
                    </span>
                    <span className="break-all font-mono text-[#0e61ba]">
                      {round.activityUrl}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {isActive && hasActivityUrl ? (
                      <a
                        href={round.activityUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[200px]"
                      >
                        <Button
                          variant="primaryCyan"
                          size="sm"
                          fullWidth
                          rightIcon={ExternalLink}
                          className="font-bold tracking-wide"
                        >
                          START ROUND 1 EXAM
                        </Button>
                      </a>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled
                        leftIcon={Lock}
                        className="flex-1 min-w-[200px]"
                      >
                        START ROUND 1 EXAM (
                        {isUpcoming
                          ? 'Upcoming'
                          : isDisabled
                          ? 'Disabled'
                          : 'Closed'}
                        )
                      </Button>
                    )}

                    <Link to={`/team/rounds/${round.number}`}>
                      <Button variant="outline" size="sm" rightIcon={ArrowRight}>
                        Exam Brief
                      </Button>
                    </Link>
                  </div>

                  <p className="text-[10px] text-slate-500">
                    Opens CompCarta EDA Cloud in a new browser tab. Keep this
                    hackathon portal open in your original tab.
                  </p>
                </div>
              ) : (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {hasActivityUrl && isActive && (
                      <a
                        href={round.activityUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          rightIcon={ExternalLink}
                        >
                          Activity Link
                        </Button>
                      </a>
                    )}
                    <Link to={`/team/rounds/${round.number}`}>
                      <Button variant="outline" size="sm">
                        Round Details
                      </Button>
                    </Link>
                  </div>

                  <Link to={`/team/rounds/${round.number}/submit`}>
                    <Button
                      variant={isActive ? 'primary' : 'outline'}
                      size="sm"
                      leftIcon={isActive ? Send : Lock}
                    >
                      {round.submission
                        ? 'View / Resubmit'
                        : isActive
                        ? `Submit Round ${round.number}`
                        : `Round ${round.number} Status`}
                    </Button>
                  </Link>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
