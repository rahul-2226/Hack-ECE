import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Lock, ShieldAlert } from 'lucide-react';
import { DashboardProvider, useDashboard } from '../../context/DashboardContext';
import { MinimalExamHeader } from '../../components/exam/MinimalExamHeader';
import {
  ActivityAccessCard,
  RoundHeader,
  RoundInstructions,
  RoundSchedule,
  SubmissionRequirements,
} from '../../components/rounds';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/ui';
import { findRoundByParam } from '../../utils/roundUtils';

function RoundDetailsContent({ explicitRoundNumber }) {
  const { roundId } = useParams();
  const { rounds, team } = useDashboard();

  const targetParam = explicitRoundNumber ?? roundId;
  const round = findRoundByParam(rounds, targetParam);

  if (!round) {
    return (
      <div className="flex min-h-screen flex-col bg-transparent text-[#04182e]">
        <MinimalExamHeader />
        <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 sm:px-6">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-xl">Round Not Found</CardTitle>
              <CardDescription>
                The requested round ({String(targetParam)}) does not exist in
                this event configuration.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-2 pb-6">
              <Link to="/team/exam">
                <Button variant="primary" leftIcon={ArrowLeft}>
                  Back to Exam Workspace
                </Button>
              </Link>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  const isSequentiallyLocked =
    round.windowState === 'LOCKED' ||
    round.windowState === 'UPCOMING' ||
    round.windowState === 'DISABLED';

  if (isSequentiallyLocked) {
    return (
      <div className="flex min-h-screen flex-col bg-transparent text-[#04182e]">
        <MinimalExamHeader />
        <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 sm:px-6">
          <Card className="text-center border-slate-200">
            <CardHeader>
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                <Lock className="h-6 w-6" />
              </span>
              <CardTitle className="mt-3 text-xl">
                Round {round.number} is {round.status}
              </CardTitle>
              <CardDescription>
                Sequential access rule: Round {round.number} cannot be accessed
                until the previous round&apos;s scheduled end time has passed and
                this round&apos;s start time arrives.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-2 pb-6">
              <Link to="/team/exam">
                <Button variant="primary" leftIcon={ArrowLeft}>
                  Return to Examination Workspace
                </Button>
              </Link>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  const prevRound = rounds.find((r) => r.number === round.number - 1) || null;
  const nextRound = rounds.find((r) => r.number === round.number + 1) || null;

  return (
    <div className="flex min-h-screen flex-col bg-transparent text-[#04182e]">
      <MinimalExamHeader />

      <main className="mx-auto w-full max-w-[1600px] flex-1 space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <RoundHeader round={round} allRounds={rounds} teamId={team.teamId} />

        {/* Two-column workspace */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RoundInstructions round={round} />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <RoundSchedule round={round} />
            <ActivityAccessCard round={round} />
            <SubmissionRequirements round={round} />
          </div>
        </div>

        {/* Footer Round Navigation & Demo Notice */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl liquid-glass p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2 text-xs text-slate-500">
            <ShieldAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-[#0e61ba]"
              aria-hidden="true"
            />
            <span>
              Frontend demonstration data: Round schedules, external example
              URLs, and countdowns operate locally in the browser.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {prevRound && (
              <Link to={`/team/rounds/${prevRound.number}`}>
                <Button variant="outline" size="sm" leftIcon={ArrowLeft}>
                  Round {prevRound.number}
                </Button>
              </Link>
            )}
            {nextRound && (
              <Link to={`/team/rounds/${nextRound.number}`}>
                <Button variant="primary" size="sm" rightIcon={ArrowRight}>
                  Round {nextRound.number}
                </Button>
              </Link>
            )}
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <span>
            CircuitForge ECE Hackathon Portal • {round.title}
          </span>
          <span>Step 5 • Round Management Demonstration</span>
        </div>
      </footer>
    </div>
  );
}

/**
 * Round Detail Page mounted at /team/rounds/1, /team/rounds/2, /team/rounds/3.
 */
export function RoundDetails({ roundNumber }) {
  return (
    <DashboardProvider>
      <RoundDetailsContent explicitRoundNumber={roundNumber} />
    </DashboardProvider>
  );
}
