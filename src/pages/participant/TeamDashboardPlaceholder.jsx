import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Cpu,
  Layers,
  LogOut,
  ShieldAlert,
  Users,
} from 'lucide-react';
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
import { clearTeamSession, getTeamSession } from '../../services/mockAuth';

/**
 * Minimal Participant Dashboard placeholder for Step 2 login navigation verification.
 */
export function TeamDashboardPlaceholder() {
  const navigate = useNavigate();
  const session = getTeamSession();

  const handleLogout = () => {
    clearTeamSession();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-transparent text-[#04182e]">
      {/* Minimal Top Bar */}
      <header className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0e61ba] text-white">
              <Cpu className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-[#04182e]">
                ECE HACKATHON
              </p>
              <p className="text-[11px] text-slate-500">Team Portal</p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            {session && (
              <Badge variant="primary" dot>
                {session.teamId}
              </Badge>
            )}
            <Button
              variant="outline"
              size="sm"
              leftIcon={LogOut}
              onClick={handleLogout}
            >
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Placeholder Content */}
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Card>
          <CardHeader className="border-b border-slate-100 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="success" dot>
                Demo Login Successful
              </Badge>
              <span className="font-mono text-xs text-slate-500">
                Route: /team/dashboard
              </span>
            </div>
            <CardTitle className="mt-4 text-2xl">
              Welcome, {session?.teamName || 'Participant Team'}
            </CardTitle>
            <CardDescription>
              This is the Step 2 minimal dashboard placeholder confirming
              frontend mock session navigation. Full participant dashboard,
              Problem Statement selection, rounds, and submissions will be built
              in the next steps.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            {session && (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5">
                  <p className="text-xs font-medium text-slate-500">Team ID</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-[#0e61ba]">
                    {session.teamId}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5">
                  <p className="text-xs font-medium text-slate-500">Team Name</p>
                  <p className="mt-1 text-sm font-semibold text-[#04182e]">
                    {session.teamName}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5">
                  <p className="text-xs font-medium text-slate-500">Track</p>
                  <p className="mt-1 text-sm font-semibold text-[#04182e]">
                    {session.track}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5">
                  <p className="text-xs font-medium text-slate-500">Members</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#04182e]">
                    <Users className="h-3.5 w-3.5 text-[#3f85d1]" aria-hidden="true" />
                    {session.membersCount}
                  </p>
                </div>
              </div>
            )}

            <div className="rounded-xl border border-slate-200/80 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Layers className="h-4 w-4 text-[#0e61ba]" aria-hidden="true" />
                <span>Upcoming Steps</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>Participant Dashboard Overview &amp; Team Status</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>Problem Statement Listing &amp; Double-Confirm Lock</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>Three-Round Timers, Activity Links &amp; Submissions</span>
                </li>
              </ul>
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-800">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <span>
                Demo session guard active via{' '}
                <code className="font-mono">sessionStorage</code>. This is a
                frontend UI demonstration only, not real authentication security.
              </span>
            </div>
          </CardContent>

          <CardFooter>
            <Link to="/">
              <Button variant="ghost" size="sm">
                Return to Landing Page
              </Button>
            </Link>
            <Button
              variant="outline"
              size="sm"
              leftIcon={LogOut}
              onClick={handleLogout}
            >
              Sign Out to Login
            </Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
