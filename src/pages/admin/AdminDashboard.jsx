import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  FileCheck2,
  Layers,
  Lock,
  Radio,
  RotateCcw,
  Users,
} from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { AdminConfirmationModal, AdminStatCard } from '../../components/admin';
import {
  Badge,
  BeamBorder,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../../components/ui';
import { useAdmin } from '../../context/AdminContext';
import { evaluateSequentialRounds } from '../../utils/roundUtils';
import { formatScheduleDateTime } from '../../utilities/dateFormat';

/**
 * Organizer Overview Dashboard mounted at /admin/dashboard.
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

  const recentSubmissions = recordedSubmissions.slice(0, 4);

  const handleConfirmReset = () => {
    resetAllDemoData();
    setResetModalOpen(false);
    setResetNotice(
      'Demo data restored to initial mock baseline (local browser storage reset).'
    );
    window.setTimeout(() => setResetNotice(''), 3500);
  };

  return (
    <AdminLayout>
      {/* Welcome Banner */}
      <BeamBorder
        size="md"
        colorVariant="ocean"
        theme="light"
        borderRadius={16}
        duration={4.5}
        strength={0.75}
        beamWidth={1.5}
      >
        <section className="liquid-glass-strong flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <Badge variant="primary" dot className="mb-2">
            Organizer Overview
          </Badge>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#04182e]">
            Hackathon Control Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Monitor team onboarding, Problem Statement locks, independent round
            schedules, and submission timestamps.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant="outline"
            size="sm"
            leftIcon={RotateCcw}
            onClick={() => setResetModalOpen(true)}
            className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
          >
            Demo Reset
          </Button>
          <Link to="/admin/teams">
            <Button variant="outline" size="sm">
              Manage Teams
            </Button>
          </Link>
          <Link to="/admin/submissions">
            <Button variant="primary" size="sm" rightIcon={ArrowRight}>
              Monitor Submissions
            </Button>
          </Link>
        </div>
      </section>
      </BeamBorder>

      {resetNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          <span>{resetNotice}</span>
        </div>
      )}

      {/* 8 Overview KPIs */}
      <section aria-label="Event statistics" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AdminStatCard
          label="Total Registered Teams"
          value={stats.totalTeams}
          subtext="Mock & demo teams"
          icon={Users}
          accent="blue"
        />
        <AdminStatCard
          label="Total PS Available"
          value={stats.totalPs}
          subtext="Configured challenges"
          icon={Compass}
          accent="cyan"
        />
        <AdminStatCard
          label="Teams Selected PS"
          value={stats.teamsWithPs}
          subtext="Locked selections"
          icon={Lock}
          accent="emerald"
        />
        <AdminStatCard
          label="Teams Yet to Select PS"
          value={stats.teamsWithoutPs}
          subtext="Awaiting selection"
          icon={Clock}
          accent="amber"
        />
        <AdminStatCard
          label="Total Submissions"
          value={stats.totalSubmissions}
          subtext="Recorded across rounds"
          icon={FileCheck2}
          accent="blue"
        />
        <AdminStatCard
          label="Pending Submissions"
          value={stats.pendingSubmissions}
          subtext="Open or upcoming rounds"
          icon={Activity}
          accent="amber"
        />
        <AdminStatCard
          label="Active Rounds"
          value={stats.activeRounds}
          subtext="Currently accepting work"
          icon={Radio}
          accent="cyan"
        />
        <AdminStatCard
          label="Completed Rounds"
          value={stats.completedRounds}
          subtext="Windows closed"
          icon={CheckCircle2}
          accent="emerald"
        />
      </section>

      {/* Middle Row: Round Status Overview + Team Selection Summary */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-6">
          <CardHeader className="border-b border-slate-100 pb-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle className="text-base">Round Status Overview</CardTitle>
                <CardDescription className="text-xs">
                  Independent schedule state across all 3 rounds
                </CardDescription>
              </div>
              <Link to="/admin/rounds">
                <Button variant="ghost" size="sm">
                  Configure
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100 py-2">
            {evaluateSequentialRounds(now, rounds, []).map((round) => {
              const badgeVariant =
                round.windowState === 'ACTIVE'
                  ? 'cyan'
                  : round.windowState === 'UPCOMING' ||
                    round.windowState === 'LOCKED'
                  ? 'neutral'
                  : round.windowState === 'DISABLED'
                  ? 'warning'
                  : 'danger';
              return (
                <div
                  key={round.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#04182e]">
                      Round {round.number}: {round.name}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-slate-500">
                      {formatScheduleDateTime(round.startsAt)} →{' '}
                      {formatScheduleDateTime(round.endsAt)}
                    </p>
                  </div>
                  <Badge variant={badgeVariant} dot>
                    {round.status}
                  </Badge>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader className="border-b border-slate-100 pb-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle className="text-base">Team Selection Summary</CardTitle>
                <CardDescription className="text-xs">
                  Per-team Problem Statement lock status
                </CardDescription>
              </div>
              <Link to="/admin/scheduling">
                <Button variant="ghost" size="sm">
                  Scheduling
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100 py-2">
            {teams.slice(0, 5).map((team) => (
              <div
                key={team.teamId}
                className="flex flex-wrap items-center justify-between gap-3 py-3.5"
              >
                <div>
                  <p className="text-sm font-semibold text-[#04182e]">
                    <span className="font-mono text-[#0e61ba]">{team.teamId}</span>{' '}
                    • {team.teamName}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {team.selectedPs
                      ? `${team.selectedPs.psId} — ${team.selectedPs.title}`
                      : 'No Problem Statement selected yet'}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Instructions:{' '}
                    {team.instructionsAck
                      ? `Acknowledged (${team.instructionsAck.formattedTimestamp})`
                      : 'Pending'}
                  </p>
                </div>
                <Badge variant={team.selectedPs ? 'success' : 'warning'} dot>
                  {team.selectedPs ? 'Locked' : 'Pending'}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row: Submission Activity Summary & Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader className="border-b border-slate-100 pb-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle className="text-base">Recent Submission Activity</CardTitle>
                <CardDescription className="text-xs">
                  Latest recorded submissions across all teams (demo data)
                </CardDescription>
              </div>
              <Link to="/admin/timestamps">
                <Button variant="ghost" size="sm">
                  Timestamp Audit
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100 py-2">
            {recentSubmissions.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                No submission activity recorded yet.
              </p>
            ) : (
              recentSubmissions.map((sub) => (
                <div
                  key={`${sub.submissionId}-${sub.roundId}`}
                  className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[#04182e]">
                      <span className="font-mono text-[#0e61ba]">
                        {sub.teamId}
                      </span>{' '}
                      submitted Round {sub.roundNumber} ({sub.submissionId})
                    </p>
                    <p className="mt-0.5 font-mono text-slate-500">
                      {sub.submissionDate}, {sub.submissionTime}
                    </p>
                  </div>
                  <Badge
                    variant={sub.status === 'Resubmitted' ? 'cyan' : 'success'}
                    dot
                  >
                    {sub.status}
                  </Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between lg:col-span-5">
          <CardHeader className="border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#0e61ba]">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <CardTitle className="text-base">
                  Submission Breakdown by Round
                </CardTitle>
                <CardDescription className="text-xs">
                  Recorded deliverables vs total teams
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {rounds.map((round) => {
              const count = recordedSubmissions.filter(
                (r) => r.roundId === round.id
              ).length;
              const pct =
                stats.totalTeams > 0
                  ? Math.min(100, Math.round((count / stats.totalTeams) * 100))
                  : 0;
              return (
                <div key={round.id} className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[#04182e]">
                      Round {round.number}: {round.name}
                    </span>
                    <span className="font-mono font-semibold text-[#0e61ba]">
                      {count} / {stats.totalTeams}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#0e61ba] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
          <CardFooter>
            <span className="text-xs text-slate-500">
              Shared live with Participant Portal
            </span>
            <Link to="/admin/submission-settings">
              <Button variant="outline" size="sm">
                Submission Settings
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>

      <AdminConfirmationModal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        onConfirm={handleConfirmReset}
        title="Reset Frontend Demonstration Data"
        confirmLabel="Confirm Demo Reset"
        message="This will clear all local browser demonstration submissions, reset team Problem Statement locks, and restore initial mock teams, Problem Statements, rounds, and submission settings. This deletes local demo data only."
      />
    </AdminLayout>
  );
}
