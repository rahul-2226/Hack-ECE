import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Compass,
  Hash,
  Layers,
  Radio,
  ShieldAlert,
} from 'lucide-react';
import { DashboardProvider, useDashboard } from '../../context/DashboardContext';
import { MinimalExamHeader } from '../../components/exam/MinimalExamHeader';
import { RoundCard } from '../../components/rounds';
import { Badge, Button, Card, CardContent } from '../../components/ui';

function RoundsOverviewContent() {
  const {
    team,
    selectedProblemStatement,
    rounds,
    eventStatusLabel,
    submissionSummary,
  } = useDashboard();

  const activeCount = rounds.filter((r) => r.windowState === 'ACTIVE').length;
  const upcomingCount = rounds.filter((r) => r.windowState === 'UPCOMING').length;
  const progressPct = Math.round(
    (submissionSummary.submittedCount / Math.max(1, rounds.length)) * 100
  );

  return (
    <div className="flex min-h-screen flex-col bg-transparent text-[#04182e]">
      <MinimalExamHeader />

      <main className="mx-auto w-full max-w-[1600px] flex-1 space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Intro & Status Summary */}
        <section className="rounded-2xl liquid-glass p-6 shadow-xs sm:p-7">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary" dot>
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  3-Round Competition Schedule
                </Badge>
                <Badge variant="cyan" dot>
                  <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                  {eventStatusLabel}
                </Badge>
              </div>
              <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#04182e] sm:text-3xl">
                Hackathon Rounds
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
                Explore your challenges, track your schedules and access round
                activities.
              </p>
            </div>

            <Link to="/team/dashboard" className="shrink-0">
              <Button variant="outline" size="sm" leftIcon={ArrowLeft}>
                Back to Dashboard
              </Button>
            </Link>
          </div>

          {/* Summary Strip */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  Team ID
                </span>
                <Hash className="h-4 w-4 text-[#0e61ba]" aria-hidden="true" />
              </div>
              <p className="mt-1.5 font-mono text-base font-bold text-[#04182e]">
                {team.teamId}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">{team.teamName}</p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  Selected Problem Statement
                </span>
                <Compass className="h-4 w-4 text-[#3f85d1]" aria-hidden="true" />
              </div>
              {selectedProblemStatement ? (
                <>
                  <p className="mt-1.5 font-mono text-sm font-bold text-[#0e61ba]">
                    {selectedProblemStatement.psId}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-slate-600">
                    {selectedProblemStatement.title}
                  </p>
                </>
              ) : (
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <Badge variant="warning" dot>
                    Not Selected
                  </Badge>
                  <Link
                    to="/team/problem-statements"
                    className="text-xs font-semibold text-[#0e61ba] hover:underline"
                  >
                    Select PS
                  </Link>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-4 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  Overall Round Progress
                </span>
                <CheckCircle2
                  className="h-4 w-4 text-emerald-600"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-1.5 flex items-baseline justify-between gap-2">
                <p className="font-mono text-base font-bold text-[#04182e]">
                  {submissionSummary.submittedCount} / {rounds.length}{' '}
                  <span className="font-sans text-xs font-normal text-slate-500">
                    Completed
                  </span>
                </p>
                <span className="text-xs font-medium text-slate-500">
                  {activeCount} Active • {upcomingCount} Upcoming
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-[#0e61ba] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Independent Schedule Notice */}
        <Card surface="default" className="border-blue-100 bg-blue-50/40">
          <CardContent className="flex items-start gap-2.5 px-5 py-3.5 text-xs leading-relaxed text-slate-700">
            <ShieldAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-[#0e61ba]"
              aria-hidden="true"
            />
            <span>
              <strong>Independent Round Schedules:</strong> Each round unlocks
              solely according to its configured start and end time. Completing
              an earlier round is not required to access Round 2 or Round 3. All
              schedules shown use client browser time for frontend demonstration.
            </span>
          </CardContent>
        </Card>

        {/* Three Round Cards */}
        <section aria-label="All hackathon rounds" className="grid gap-5 lg:grid-cols-3">
          {rounds.map((round) => (
            <RoundCard key={round.id} round={round} />
          ))}
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <span>CircuitForge ECE Hackathon Portal • Round Management</span>
          <span>Mock round schedules &amp; countdowns for frontend demo.</span>
        </div>
      </footer>
    </div>
  );
}

/**
 * Main Hackathon Rounds Overview page mounted at /team/rounds.
 */
export function RoundsOverview() {
  return (
    <DashboardProvider>
      <RoundsOverviewContent />
    </DashboardProvider>
  );
}
