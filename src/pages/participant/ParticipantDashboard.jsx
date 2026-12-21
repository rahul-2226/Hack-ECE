import React from 'react';
import { Clock, ShieldCheck } from 'lucide-react';
import { DashboardProvider, useDashboard } from '../../context/DashboardContext';
import { MinimalExamHeader } from '../../components/exam/MinimalExamHeader';
import { ExamProblemStatementsPanel } from '../../components/dashboard/ExamProblemStatementsPanel';
import { ExamRoundsPanel } from '../../components/dashboard/ExamRoundsPanel';
import { Badge } from '../../components/ui';
import { formatCountdownDuration } from '../../utilities/dateFormat';

function ParticipantDashboardContent() {
  const { team, psWindow, selectedProblemStatement, rounds } = useDashboard();
  const psCountdown = formatCountdownDuration(psWindow.remainingMs);

  return (
    <div className="flex min-h-screen flex-col bg-transparent text-[#04182e]">
      <MinimalExamHeader />

      <main className="mx-auto w-full max-w-[1440px] flex-1 space-y-3.5 px-4 py-4 sm:px-6">
        {/* Compact Examination Status Bar */}
        <section
          aria-label="Examination status bar"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs shadow-2xs"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#04182e]">
              <ShieldCheck className="h-4 w-4 text-[#0e61ba]" />
              <span className="font-mono text-[#0e61ba]">{team.teamId}</span>
              <span>• {team.teamName}</span>
            </span>

            <span className="hidden h-3.5 w-px bg-slate-200 sm:inline-block" />

            <span className="inline-flex items-center gap-1.5 text-slate-600">
              <Clock className="h-3.5 w-3.5 text-[#3f85d1]" />
              <span>PS Window:</span>
              <Badge
                variant={psWindow.state === 'Open' ? 'success' : 'neutral'}
                dot
              >
                {psWindow.state}
                {psWindow.state !== 'Closed' ? ` (${psCountdown.formatted})` : ''}
              </Badge>
            </span>

            {selectedProblemStatement && (
              <Badge variant="primary">
                Locked PS: {selectedProblemStatement.psId}
              </Badge>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {rounds.map((r) => (
              <span
                key={r.id}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-[#f0f7ff] px-2 py-0.5 font-mono text-[11px]"
              >
                <span className="font-semibold text-[#04182e]">R{r.number}:</span>
                <span
                  className={
                    r.windowState === 'ACTIVE'
                      ? 'font-bold text-[#0e61ba]'
                      : r.windowState === 'UPCOMING'
                        ? 'text-slate-600'
                        : 'text-red-600'
                  }
                >
                  {r.windowState === 'ACTIVE' || r.windowState === 'UPCOMING'
                    ? formatCountdownDuration(r.remainingMs).formatted
                    : r.windowState}
                </span>
              </span>
            ))}
          </div>
        </section>

        {/* TWO SIDE-BY-SIDE PANELS: LEFT = PROBLEM STATEMENTS, RIGHT = EXAMINATION ROUNDS */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ExamProblemStatementsPanel />
          </div>
          <div className="lg:col-span-6">
            <ExamRoundsPanel />
          </div>
        </div>
      </main>
    </div>
  );
}

/**
 * Examination-style Participant Dashboard mounted at /team/dashboard.
 */
export function ParticipantDashboard() {
  return (
    <DashboardProvider>
      <ParticipantDashboardContent />
    </DashboardProvider>
  );
}
