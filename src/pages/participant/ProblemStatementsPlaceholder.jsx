import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Layers } from 'lucide-react';
import { DashboardProvider } from '../../context/DashboardContext';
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

/**
 * Step 3 placeholder route for Problem Statement catalog & double-confirmation selection (Step 4).
 */
export function ProblemStatementsPlaceholder() {
  return (
    <DashboardProvider>
      <div className="flex min-h-screen flex-col bg-transparent text-[#04182e]">
        <MinimalExamHeader />

        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
          <Card>
            <CardHeader className="border-b border-slate-100 pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="primary" dot>
                  Next Module • Step 4 Placeholder
                </Badge>
                <span className="font-mono text-xs text-slate-500">
                  Route: /team/problem-statements
                </span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0e61ba]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <CardTitle className="text-xl">
                    Problem Statements Catalog
                  </CardTitle>
                  <CardDescription>
                    Problem Statement listing, selection window checks, and
                    two-step confirmation lock will be implemented in Step 4.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Layers className="h-4 w-4 text-[#3f85d1]" aria-hidden="true" />
                <span>Planned Step 4 Features</span>
              </div>
              <ul className="space-y-2 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-4 text-sm text-slate-600">
                <li>• Filterable ECE tracks (VLSI, Embedded, IoT, Signal Processing)</li>
                <li>• Single Problem Statement selection enforced per team</li>
                <li>• Explicit double-confirmation modal before permanent lock</li>
              </ul>
            </CardContent>

            <CardFooter>
              <Link to="/team/dashboard">
                <Button variant="outline" size="sm" leftIcon={ArrowLeft}>
                  Back to Dashboard
                </Button>
              </Link>
              <Badge variant="neutral">Step 4 Pending</Badge>
            </CardFooter>
          </Card>
        </main>
      </div>
    </DashboardProvider>
  );
}
