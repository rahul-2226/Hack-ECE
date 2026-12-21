import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Lock, ShieldCheck } from 'lucide-react';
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
import { useDashboard } from '../../context/DashboardContext';
import { formatDemoTimestamp } from '../../utilities/dateFormat';

const WINDOW_BADGE_VARIANT = {
  Upcoming: 'neutral',
  Open: 'success',
  Closed: 'danger',
};

/**
 * Displays the team's Problem Statement selection state (unselected or locked).
 */
export function ProblemStatementCard() {
  const { selectedProblemStatement, psWindow } = useDashboard();

  if (selectedProblemStatement) {
    const selectionTime =
      selectedProblemStatement.demoTimestampLabel ||
      formatDemoTimestamp(selectedProblemStatement.selectedAt);

    return (
      <Card className="flex flex-col justify-between">
        <CardHeader className="border-b border-slate-100 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <CardTitle className="text-lg">Problem Statement</CardTitle>
                <p className="text-xs text-slate-500">
                  Assigned &amp; Locked Selection
                </p>
              </div>
            </div>
            <Badge variant="success" dot>
              {selectedProblemStatement.status}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-xs font-semibold text-[#0e61ba]">
              {selectedProblemStatement.psId}
            </span>
            <h4 className="text-base font-semibold text-[#04182e]">
              {selectedProblemStatement.title}
            </h4>
          </div>

          <p className="text-sm leading-relaxed text-slate-600">
            {selectedProblemStatement.description}
          </p>

          <div className="grid gap-3 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5 sm:grid-cols-2">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Selection Status
              </p>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Locked (Cannot be changed)
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Selection Date &amp; Time (Demo)
              </p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-[#04182e]">
                {selectionTime}
              </p>
            </div>
          </div>
        </CardContent>

        <CardFooter>
          <span className="text-xs text-slate-500">
            Confirmed selections are final for this hackathon.
          </span>
          <Badge variant="neutral">Read-Only</Badge>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col justify-between">
      <CardHeader className="border-b border-slate-100 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#0e61ba]">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <CardTitle className="text-lg">Problem Statement</CardTitle>
              <p className="text-xs text-slate-500">
                Single-Selection &amp; Double-Confirm Lock
              </p>
            </div>
          </div>
          <Badge variant={WINDOW_BADGE_VARIANT[psWindow.state]} dot>
            Selection {psWindow.state}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="rounded-xl border border-dashed border-slate-300 bg-[#f0f7ff] p-5">
          <p className="text-sm font-semibold text-[#04182e]">
            No Problem Statement selected.
          </p>
          <CardDescription className="mt-1.5">
            Each team must select exactly one Problem Statement during the
            configured selection window. Once confirmed through the two-step
            verification dialog, your selection is permanently locked.
          </CardDescription>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-xs">
          <span className="font-medium text-slate-600">
            Selection Availability
          </span>
          <span className="font-semibold text-[#04182e]">
            {psWindow.state === 'Open'
              ? 'Window is currently open for selection'
              : psWindow.state === 'Upcoming'
              ? 'Window has not opened yet'
              : 'Selection window has closed'}
          </span>
        </div>
      </CardContent>

      <CardFooter>
        <span className="text-xs text-slate-500">
          Browse tracks and hardware specifications
        </span>
        <Link to="/team/problem-statements">
          <Button variant="primary" size="sm" rightIcon={ArrowRight}>
            View Problem Statements
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
