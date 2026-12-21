import React from 'react';
import { CalendarClock, Clock } from 'lucide-react';
import {
  Badge,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui';
import { useDashboard } from '../../context/DashboardContext';
import {
  formatCountdownDuration,
  formatScheduleTime,
} from '../../utilities/dateFormat';

const STATE_BADGE_MAP = {
  Upcoming: 'neutral',
  Open: 'cyan',
  Closed: 'danger',
};

/**
 * Displays the Problem Statement selection window and live frontend countdown.
 */
export function EventCountdown() {
  const { psWindow } = useDashboard();
  const countdown = formatCountdownDuration(psWindow.remainingMs);

  return (
    <Card className="flex flex-col justify-between">
      <CardHeader className="border-b border-slate-100 pb-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-50 text-[#3f85d1]">
              <CalendarClock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <CardTitle className="text-base">PS Selection Window</CardTitle>
              <p className="text-xs text-slate-500">Live Event Countdown</p>
            </div>
          </div>
          <Badge variant={STATE_BADGE_MAP[psWindow.state]} dot>
            {psWindow.state}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Schedule Window */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3">
            <p className="text-[11px] font-medium text-slate-500">
              Selection Opens
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-[#04182e]">
              {formatScheduleTime(psWindow.opensAt)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3">
            <p className="text-[11px] font-medium text-slate-500">
              Selection Closes
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-[#04182e]">
              {formatScheduleTime(psWindow.closesAt)}
            </p>
          </div>
        </div>

        {/* Countdown Display */}
        <div className="rounded-xl border border-blue-200/70 bg-blue-50/50 p-4 text-center">
          <p className="text-xs font-medium text-slate-600">{psWindow.label}</p>
          {psWindow.state === 'Closed' ? (
            <p className="mt-1.5 font-mono text-xl font-bold text-slate-500">
              00:00:00
            </p>
          ) : (
            <div className="mt-2 flex items-center justify-center gap-2 font-mono">
              <div className="rounded-lg bg-white px-3 py-1.5 shadow-2xs border border-slate-200/80">
                <span className="text-xl font-bold text-[#0e61ba]">
                  {countdown.hours}
                </span>
                <span className="block text-[10px] font-sans text-slate-400">
                  HRS
                </span>
              </div>
              <span className="text-lg font-bold text-slate-400">:</span>
              <div className="rounded-lg bg-white px-3 py-1.5 shadow-2xs border border-slate-200/80">
                <span className="text-xl font-bold text-[#0e61ba]">
                  {countdown.minutes}
                </span>
                <span className="block text-[10px] font-sans text-slate-400">
                  MIN
                </span>
              </div>
              <span className="text-lg font-bold text-slate-400">:</span>
              <div className="rounded-lg bg-white px-3 py-1.5 shadow-2xs border border-slate-200/80">
                <span className="text-xl font-bold text-[#3f85d1]">
                  {countdown.seconds}
                </span>
                <span className="block text-[10px] font-sans text-slate-400">
                  SEC
                </span>
              </div>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          Frontend demonstration timer (not enforced by server)
        </span>
      </CardFooter>
    </Card>
  );
}
