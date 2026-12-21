import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Compass, Layers, Lock, Send, Timer } from 'lucide-react';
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

const PLANNED_PARTICIPANT_MODULES = [
  { icon: Lock, label: 'Team ID & Password Login (Mock Auth)' },
  { icon: Compass, label: 'Problem Statement Listing & Double-Confirm Lock' },
  { icon: Timer, label: '3-Round Live Countdowns & Activity Links' },
  { icon: Send, label: 'Dynamic Submission Forms & Millisecond History' },
];

/**
 * Step 1 route placeholder for all Participant Portal paths.
 */
export function ParticipantPlaceholderPage() {
  const location = useLocation();

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Card>
        <CardHeader className="border-b border-slate-100 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="primary" dot>
              Participant Portal • Route Placeholder
            </Badge>
            <span className="font-mono text-xs text-slate-500">
              {location.pathname}
            </span>
          </div>
          <CardTitle className="mt-4 text-2xl">
            Participant Workspace (Step 1 Setup Complete)
          </CardTitle>
          <CardDescription>
            This route is reserved for the Participant Portal. Authentication,
            Problem Statement selection, rounds, and submission workflows will be
            implemented step by step after Step 1 approval.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <Layers className="h-4 w-4 text-[#0e61ba]" aria-hidden="true" />
            <span>Upcoming Participant Modules</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {PLANNED_PARTICIPANT_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.label}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#0e61ba] shadow-2xs border border-slate-200/70">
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
          <Link to="/organizer">
            <Button variant="ghost" size="sm">
              Switch to Organizer Placeholder
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
