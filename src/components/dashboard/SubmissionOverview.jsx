import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, FileCheck2, ShieldAlert } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui';
import { useDashboard } from '../../context/DashboardContext';

/**
 * Compact summary of round submission counts and latest demonstration timestamp.
 */
export function SubmissionOverview() {
  const { submissionSummary } = useDashboard();

  return (
    <Card id="submissions" className="flex flex-col justify-between">
      <CardHeader className="border-b border-slate-100 pb-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-50 text-[#3f85d1]">
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <CardTitle className="text-lg">Submission Overview</CardTitle>
              <p className="text-xs text-slate-500">
                Round deliverable summary
              </p>
            </div>
          </div>
          <Badge variant="neutral">Demo Data</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3 text-center">
            <p className="text-xs text-slate-500">Total Rounds</p>
            <p className="mt-1 font-mono text-xl font-bold text-[#04182e]">
              {submissionSummary.totalRounds}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3 text-center">
            <p className="text-xs text-slate-500">Submitted</p>
            <p className="mt-1 font-mono text-xl font-bold text-emerald-600">
              {submissionSummary.submittedCount}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3 text-center">
            <p className="text-xs text-slate-500">Pending</p>
            <p className="mt-1 font-mono text-xl font-bold text-[#0e61ba]">
              {submissionSummary.pendingCount}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Clock className="h-3.5 w-3.5 text-[#0e61ba]" aria-hidden="true" />
              Latest Submission Timestamp
            </span>
            <Badge variant="primary">ms Precision</Badge>
          </div>
          <p className="mt-2 font-mono text-sm font-semibold text-[#04182e]">
            {submissionSummary.latestTimestamp || 'No demo submissions recorded yet'}
          </p>
        </div>

        <Link to="/team/submissions" className="block">
          <Button variant="outline" size="sm" fullWidth rightIcon={ArrowRight}>
            View Submission History
          </Button>
        </Link>
      </CardContent>

      <CardFooter className="items-start text-[11px] leading-relaxed text-slate-500">
        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
        <span>
          Displayed timestamps are frontend demonstration timestamps only, not
          authoritative server records.
        </span>
      </CardFooter>
    </Card>
  );
}
