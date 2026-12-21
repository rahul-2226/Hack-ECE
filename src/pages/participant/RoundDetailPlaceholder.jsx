import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Layers } from 'lucide-react';
import { DashboardProvider, useDashboard } from '../../context/DashboardContext';
import { MinimalExamHeader } from '../../components/exam/MinimalExamHeader';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../../components/ui';
import { formatScheduleDateTime } from '../../utilities/dateFormat';

function RoundDetailContent() {
  const { roundId } = useParams();
  const { rounds } = useDashboard();
  const round = rounds.find((item) => item.id === roundId);

  return (
    <div className="flex min-h-screen flex-col bg-transparent text-[#04182e]">
      <MinimalExamHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Card>
          <CardHeader className="border-b border-slate-100 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="cyan" dot>
                Round Workspace Placeholder
              </Badge>
              <span className="font-mono text-xs text-slate-500">
                Route: /team/rounds/{roundId}
              </span>
            </div>
            <CardTitle className="mt-4 text-xl">
              {round ? round.title : `Round Details (${roundId})`}
            </CardTitle>
            <CardDescription>
              {round
                ? round.description
                : 'Round instructions, external activity launcher, and double-confirmed submission form will be built in the upcoming step.'}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {round && (
              <div className="grid gap-3 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-4 text-xs sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#0e61ba]" aria-hidden="true" />
                  <span>
                    Starts: <strong>{formatScheduleDateTime(round.startsAt)}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#3f85d1]" aria-hidden="true" />
                  <span>
                    Ends: <strong>{formatScheduleDateTime(round.endsAt)}</strong>
                  </span>
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <Layers className="h-4 w-4 text-[#0e61ba]" aria-hidden="true" />
              <span>Upcoming Round Features</span>
            </div>
            <ul className="space-y-2 rounded-xl border border-slate-200/80 bg-white p-4 text-sm text-slate-600">
              <li>• Round instructions &amp; external activity link (new browser tab)</li>
              <li>• Configurable deliverable upload &amp; validation</li>
              <li>• Two-step submission confirmation &amp; millisecond timestamp log</li>
            </ul>
          </CardContent>

          <CardFooter>
            <Link to="/team/dashboard">
              <Button variant="outline" size="sm" leftIcon={ArrowLeft}>
                Back to Dashboard
              </Button>
            </Link>
            <Badge variant="neutral">Coming Next</Badge>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}

/**
 * Step 3 placeholder route for individual round workspaces (/team/rounds/:roundId).
 */
export function RoundDetailPlaceholder() {
  return (
    <DashboardProvider>
      <RoundDetailContent />
    </DashboardProvider>
  );
}
