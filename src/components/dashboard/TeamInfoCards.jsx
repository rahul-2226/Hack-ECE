import React from 'react';
import { Award, CheckCircle2, Clock, Hash, Users } from 'lucide-react';
import { Badge, Card, CardContent } from '../ui';
import { useDashboard } from '../../context/DashboardContext';

/**
 * Four-column team overview cards sourced from the logged-in mock session and workspace.
 */
export function TeamInfoCards() {
  const { team, selectedProblemStatement } = useDashboard();
  const isPsSelected = Boolean(selectedProblemStatement);

  return (
    <section aria-label="Team summary metrics" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card interactive>
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Team ID</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-[#0e61ba]">
              <Hash className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 font-mono text-xl font-bold text-[#04182e]">
            {team.teamId}
          </p>
          <p className="mt-1 text-xs text-slate-500">{team.institution}</p>
        </CardContent>
      </Card>

      <Card interactive>
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Team Name</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-50 text-[#3f85d1]">
              <Award className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-xl font-bold text-[#04182e] truncate">
            {team.teamName}
          </p>
          <p className="mt-1 text-xs text-slate-500 truncate">{team.track}</p>
        </CardContent>
      </Card>

      <Card interactive>
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Team Members</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-[#0e61ba]">
              <Users className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-xl font-bold text-[#04182e]">
            {team.membersCount}
          </p>
          <p className="mt-1 text-xs text-slate-500 truncate" title={team.members.join(', ')}>
            {team.members.length > 0 ? team.members.join(', ') : 'Registered members'}
          </p>
        </CardContent>
      </Card>

      <Card interactive>
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">PS Status</span>
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                isPsSelected
                  ? 'bg-emerald-50 text-emerald-600'
                  : 'bg-amber-50 text-amber-600'
              }`}
            >
              {isPsSelected ? (
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Clock className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <Badge variant={isPsSelected ? 'success' : 'warning'} dot>
              {isPsSelected ? 'Confirmed & Locked' : 'Not Selected'}
            </Badge>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            {isPsSelected
              ? `${selectedProblemStatement.psId} locked`
              : 'Select 1 Problem Statement'}
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
