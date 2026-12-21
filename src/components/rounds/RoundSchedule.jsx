import React from 'react';
import { CalendarClock, Clock } from 'lucide-react';
import {
  Card,
  CardContent,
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
 * Schedule panel displaying exact start/end dates, times, and live countdown.
 */
export function RoundSchedule({ round }) {
  return (
    <Card>
      <CardHeader className="border-b border-slate-100 pb-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-50 text-[#3f85d1]">
              <CalendarClock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <CardTitle className="text-base">Round Schedule</CardTitle>
              <p className="text-xs text-slate-500">Independent Time Window</p>
            </div>
          </div>
          <RoundStatusBadge status={round.roundStatus || round.status} />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3">
            <p className="text-[11px] font-medium text-slate-500">Start Date</p>
            <p className="mt-0.5 font-mono text-xs font-semibold text-[#04182e]">
              {formatScheduleDate(round.startsAt)}
            </p>
            <p className="mt-2 text-[11px] font-medium text-slate-500">
              Start Time
            </p>
            <p className="mt-0.5 font-mono text-sm font-bold text-[#04182e]">
              {formatScheduleTime(round.startsAt)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3">
            <p className="text-[11px] font-medium text-slate-500">End Date</p>
            <p className="mt-0.5 font-mono text-xs font-semibold text-[#04182e]">
              {formatScheduleDate(round.endsAt)}
            </p>
            <p className="mt-2 text-[11px] font-medium text-slate-500">
              End Time
            </p>
            <p className="mt-0.5 font-mono text-sm font-bold text-[#04182e]">
              {formatScheduleTime(round.endsAt)}
            </p>
          </div>
        </div>

        <RoundCountdown
          windowState={round.windowState}
          remainingMs={round.remainingMs}
          countdownLabel={round.countdownLabel}
        />
      </CardContent>

      <CardFooter className="text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          Simulated using local browser time (mock schedule)
        </span>
      </CardFooter>
    </Card>
  );
}
