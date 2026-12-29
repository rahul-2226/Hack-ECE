import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  FileCheck2,
  Radio,
  RotateCcw,
  Users,
} from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { AdminConfirmationModal, AdminStatCard } from '../../components/admin';
import { Badge, Button } from '../../components/ui';
import { useAdmin } from '../../context/AdminContext';
import { evaluateSequentialRounds } from '../../utils/roundUtils';
import { formatScheduleDateTime } from '../../utilities/dateFormat';

/**
 * Clean Organizer Overview Dashboard mounted at /admin/dashboard.
 */
export function AdminDashboard() {
  const {
    now,
    stats,
    teams,
    rounds,
    recordedSubmissions,
    resetAllDemoData,
  } = useAdmin();

  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [resetNotice, setResetNotice] = useState('');

  const roundStates = evaluateSequentialRounds(now, rounds, []);
  const recentSubmissions = recordedSubmissions.slice(0, 5);

  const handleConfirmReset = () => {
    resetAllDemoData();
    setResetModalOpen(false);
    setResetNotice('Demo data restored to defaults.');
    window.setTimeout(() => setResetNotice(''), 3000);
  };

  return (
    <AdminLayout>
      {/* Page Title & Quick Actions */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
            Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Teams, Problem Statement locks, round schedule, and submissions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={RotateCcw}
            onClick={() => setResetModalOpen(true)}
            className="border-red-200 text-red-600 hover:border-red-300 hover:bg-red-50"
          >
            Reset Demo
          </Button>
          <Link to="/admin/teams">
            <Button variant="outline" size="sm">
              Teams
            </Button>
          </Link>
          <Link to="/admin/submissions">
            <Button variant="primary" size="sm" rightIcon={ArrowRight}>
              Submissions
            </Button>
          </Link>
        </div>
      </div>

      {resetNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          <span>{resetNotice}</span>
        </div>
      )}

      {/* 4 Key Metrics */}
      <section
        aria-label="Key event metrics"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <AdminStatCard
          label="Teams"
          value={stats.totalTeams}
          subtext={`${stats.teamsWithPs} locked a PS`}
          icon={Users}
          accent="blue"
        />
        <AdminStatCard
          label="Problem Statements"
          value={stats.totalPs}
          subtext="Open to all teams"
          icon={Compass}
          accent="cyan"
        />
        <AdminStatCard
          label="Submissions"
          value={stats.totalSubmissions}
          subtext={`${stats.pendingSubmissions} pending`}
          icon={FileCheck2}
          accent="emerald"
        />
        <AdminStatCard
          label="Active Rounds"
          value={`${stats.activeRounds} / ${rounds.length}`}
          subtext={stats.activeRounds > 0 ? 'Live right now' : 'Scheduled'}
          icon={Radio}
          accent="amber"
        />
      </section>

      {/* Main Split: Round Schedule + Teams & Locked PS */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Round Schedule */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="font-display text-sm font-bold text-[#0F172A]">
              Round Schedule
            </h2>
            <Link
              to="/admin/rounds"
              className="text-xs font-semibold text-[#146EF5] hover:underline"
            >
              Manage →
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {roundStates.map((round) => {
              const badgeVariant =
                round.windowState === 'ACTIVE'
                  ? 'cyan'
                  : round.windowState === 'TIME_COMPLETED'
                  ? 'danger'
                  : round.windowState === 'DISABLED'
                  ? 'warning'
                  : 'neutral';

              return (
                <div
                  key={round.id}
                  className="flex items-center justify-between gap-3 px-5 py-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#0F172A]">
                      Round {round.number} • {round.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                      {formatScheduleDateTime(round.startsAt)} –{' '}
                      {formatScheduleDateTime(round.endsAt)}
                    </p>
                  </div>
                  <Badge variant={badgeVariant} dot className="shrink-0">
                    {round.status}
                  </Badge>
                </div>
              );
            })}
          </div>
        </section>

        {/* Teams & Locked PS */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="font-display text-sm font-bold text-[#0F172A]">
              Teams &amp; Problem Statement Locks
            </h2>
            <Link
              to="/admin/teams"
              className="text-xs font-semibold text-[#146EF5] hover:underline"
            >
              Manage Teams →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-2.5">Team</th>
                  <th className="px-5 py-2.5">Selected PS</th>
                  <th className="px-5 py-2.5 text-right">Rounds</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {teams.slice(0, 6).map((team) => (
                  <tr key={team.teamId} className="hover:bg-[#F8FAFC]">
                    <td className="px-5 py-3">
                      <span className="font-mono font-bold text-[#146EF5]">
                        {team.teamId}
                      </span>
                      <span className="ml-2 font-medium text-[#0F172A]">
                        {team.teamName}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      {team.selectedPs ? (
                        <Badge variant="success" dot>
                          {team.selectedPs.psId}
                        </Badge>
                      ) : (
                        <Badge variant="neutral">Not Selected</Badge>
                      )}
                    </td>
                    <td className="px-5 py-3 text-right font-mono font-semibold text-[#0F172A]">
                      {team.completedRoundsCount} / {team.totalRounds}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Recent Submissions */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)]">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="font-display text-sm font-bold text-[#0F172A]">
            Recent Submissions
          </h2>
          <Link
            to="/admin/submissions"
            className="text-xs font-semibold text-[#146EF5] hover:underline"
          >
            View All →
          </Link>
        </div>

        {recentSubmissions.length === 0 ? (
          <p className="px-5 py-8 text-center text-xs text-slate-500">
            No submissions recorded yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-2.5">Submission ID</th>
                  <th className="px-5 py-2.5">Team</th>
                  <th className="px-5 py-2.5">Round</th>
                  <th className="px-5 py-2.5">Recorded At</th>
                  <th className="px-5 py-2.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentSubmissions.map((sub) => (
                  <tr
                    key={`${sub.submissionId}-${sub.roundId}`}
                    className="hover:bg-[#F8FAFC]"
                  >
                    <td className="px-5 py-3 font-mono font-bold text-[#146EF5]">
                      {sub.submissionId}
                    </td>
                    <td className="px-5 py-3 font-mono font-semibold text-[#0F172A]">
                      {sub.teamId}
                    </td>
                    <td className="px-5 py-3 text-slate-700">
                      Round {sub.roundNumber}
                    </td>
                    <td className="px-5 py-3 font-mono text-slate-500">
                      {sub.submissionDate}, {sub.submissionTime}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Badge
                        variant={sub.status === 'Resubmitted' ? 'cyan' : 'success'}
                        dot
                      >
                        {sub.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <AdminConfirmationModal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        onConfirm={handleConfirmReset}
        title="Reset Demo Data"
        confirmLabel="Reset Data"
        message="This clears local demo submissions and PS locks, and restores the default teams, Problem Statements, and round schedule."
      />
    </AdminLayout>
  );
}
