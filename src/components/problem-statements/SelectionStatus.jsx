import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Hash,
  Lock,
} from 'lucide-react';
import { Badge, Button, Card, CardContent } from '../ui';
import { useDashboard } from '../../context/DashboardContext';
import {
  formatCountdownDuration,
  formatDemoTimestamp,
} from '../../utilities/dateFormat';

/**
 * Stage 3/4 Header Summary: PS Selection Window status (Not Started / Selection Open /
 * Selection Closed), live countdown, closed-window instructions, and locked PS banner.
 */
export function SelectionStatus({ windowCounts, totalCount }) {
  const { team, psWindow, selectedProblemStatement, examInstructions } =
    useDashboard();
  const isLocked = Boolean(selectedProblemStatement);
  const psCountdown = formatCountdownDuration(psWindow.remainingMs);

  const windowStatusLabel =
    windowCounts.OPEN > 0
      ? 'Selection Open'
      : windowCounts.UPCOMING > 0
      ? 'Not Started'
      : 'Selection Closed';

  const isClosedWithoutSelection = !isLocked && windowStatusLabel === 'Selection Closed';

  return (
    <section className="space-y-4">
      <div className="rounded-2xl liquid-glass p-5 shadow-xs sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" dot>
                Stage 3 &amp; 4 • Problem Statement Selection
              </Badge>
              <Badge
                variant={
                  windowStatusLabel === 'Selection Open'
                    ? 'success'
                    : windowStatusLabel === 'Not Started'
                    ? 'neutral'
                    : 'danger'
                }
                dot
              >
                {windowStatusLabel}
              </Badge>
            </div>
            <h1 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#04182e]">
              Choose Your Problem Statement
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              Inspect available ECE challenges, review full requirements, and
              lock exactly one Problem Statement to enter the examination workspace.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link to="/team/instructions">
              <Button variant="outline" size="sm" leftIcon={ArrowLeft}>
                Instructions
              </Button>
            </Link>
            {isLocked && (
              <Link to="/team/exam">
                <Button variant="primaryCyan" size="sm" rightIcon={ArrowRight}>
                  Enter Examination Workspace
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Team ID</span>
              <Hash className="h-4 w-4 text-[#0e61ba]" />
            </div>
            <p className="mt-1 font-mono text-base font-bold text-[#04182e]">
              {team.teamId}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                Selection Status
              </span>
              {isLocked ? (
                <Lock className="h-4 w-4 text-emerald-600" />
              ) : (
                <Clock className="h-4 w-4 text-amber-600" />
              )}
            </div>
            <div className="mt-1.5">
              <Badge variant={isLocked ? 'success' : 'warning'} dot>
                {isLocked ? 'Locked' : 'Not Selected'}
              </Badge>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                Selection Window
              </span>
              <Clock className="h-4 w-4 text-[#3f85d1]" />
            </div>
            <p className="mt-1 font-mono text-sm font-bold text-[#04182e]">
              {windowStatusLabel}{' '}
              {psWindow.state !== 'Closed' && (
                <span className="text-[#0e61ba]">({psCountdown.formatted})</span>
              )}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                Available Challenges
              </span>
              <Compass className="h-4 w-4 text-[#0e61ba]" />
            </div>
            <p className="mt-1 font-mono text-base font-bold text-[#04182e]">
              {windowCounts.OPEN}{' '}
              <span className="font-sans text-xs font-normal text-slate-500">
                of {totalCount} open
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Closed Without Selection Banner */}
      {isClosedWithoutSelection && (
        <Card className="border-red-200 bg-red-50/55">
          <CardContent className="flex items-start gap-3 p-5 text-xs leading-relaxed text-red-950">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <div>
              <p className="text-sm font-bold">Selection Closed</p>
              <p className="mt-1">
                {examInstructions?.closedWindowInstructions ||
                  'The Problem Statement selection window has closed without a locked selection. Contact your event organizers.'}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Already-Selected Locked Banner */}
      {isLocked && (
        <Card className="border-emerald-200 bg-emerald-50/45">
          <CardContent className="p-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="success" dot>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Selected &amp; Locked
                  </Badge>
                  <span className="rounded-md border border-blue-200 bg-white px-2 py-0.5 font-mono text-xs font-semibold text-[#0e61ba]">
                    {selectedProblemStatement.psId}
                  </span>
                </div>
                <h2 className="text-base font-bold text-[#04182e]">
                  {selectedProblemStatement.title}
                </h2>
                <p className="text-xs text-slate-600">
                  Selection timestamp:{' '}
                  <span className="font-mono font-semibold text-[#04182e]">
                    {selectedProblemStatement.demoTimestampLabel ||
                      formatDemoTimestamp(selectedProblemStatement.selectedAt)}
                  </span>
                </p>
              </div>

              <Link to="/team/exam" className="shrink-0">
                <Button variant="primary" size="md" rightIcon={ArrowRight}>
                  Proceed to Examination Workspace
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
