import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarClock,
  ClipboardCheck,
  FileSliders,
  Layers,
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

const PLANNED_ORGANIZER_MODULES = [
  { icon: Users, label: 'Team & Credential Provisioning' },
  { icon: FileSliders, label: 'Problem Statement & Selection Window Config' },
  { icon: CalendarClock, label: '3-Round Scheduling & Submission Rules' },
  { icon: ClipboardCheck, label: 'Submission Monitoring & Timestamp Audit' },
];

/**
 * Step 1 route placeholder for all Organizer Portal paths.
 */
export function OrganizerPlaceholderPage() {
  const location = useLocation();

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Card>
        <CardHeader className="border-b border-slate-100 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="cyan" dot>
              Organizer Portal • Route Placeholder
            </Badge>
            <span className="font-mono text-xs text-slate-500">
              {location.pathname}
            </span>
          </div>
          <CardTitle className="mt-4 text-2xl">
            Organizer Admin Console (Step 1 Setup Complete)
          </CardTitle>
          <CardDescription>
            This route is reserved for the Organizer Portal. Admin login, team
            management, PS windows, round scheduling, and submission monitoring
            will be built in upcoming steps.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <Layers className="h-4 w-4 text-[#3f85d1]" aria-hidden="true" />
            <span>Upcoming Organizer Modules</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {PLANNED_ORGANIZER_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.label}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-cyan-600 shadow-2xs border border-slate-200/70">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-[#04182e]">
                    {mod.label}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>

        <CardFooter>
          <Link to="/">
            <Button variant="outline" size="sm" leftIcon={ArrowLeft}>
              Back to Landing Page
            </Button>
          </Link>
          <Link to="/participant">
            <Button variant="ghost" size="sm">
              Switch to Participant Placeholder
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
