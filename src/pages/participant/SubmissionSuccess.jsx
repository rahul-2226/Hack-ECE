import React, { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileCheck2,
  History,
  LayoutDashboard,
  ShieldAlert,
} from 'lucide-react';
import {
  DashboardProvider,
  SubmissionProvider,
  useDashboard,
  useSubmissions,
} from '../../context';
import { MinimalExamHeader } from '../../components/exam/MinimalExamHeader';
import { SubmissionReceipt } from '../../components/submissions';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Modal,
} from '../../components/ui';
import { findRoundByParam } from '../../utils/roundUtils';

function SubmissionSuccessContent() {
  const { roundId } = useParams();
  const location = useLocation();
  const { rounds } = useDashboard();
  const { getLatestSubmissionForRound } = useSubmissions();
  const [receiptOpen, setReceiptOpen] = useState(false);

  const round = findRoundByParam(rounds, roundId);
  const record =
    location.state?.record ||
    (round ? getLatestSubmissionForRound(round.id) : null);

  if (!record) {
    return (
      <div className="flex min-h-screen flex-col bg-transparent text-[#04182e]">
        <MinimalExamHeader />
        <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 sm:px-6">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-xl">No Recent Submission Found</CardTitle>
              <CardDescription>
                We could not locate a submission record for this round in your
                demo session.
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-6">
              <Link to="/team/dashboard">
                <Button variant="primary" leftIcon={ArrowLeft}>
                  Return to Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-transparent text-[#04182e]">
      <MinimalExamHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Card className="overflow-hidden border-emerald-200/90">
          <CardHeader className="border-b border-emerald-100 bg-emerald-50/45 text-center pb-6 pt-8">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 shadow-2xs">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </span>
            <Badge variant="success" dot className="mx-auto mt-4">
              {record.status}
            </Badge>
            <CardTitle className="mt-3 text-2xl font-bold text-[#04182e]">
              Demo Submission Recorded Successfully
            </CardTitle>
            <CardDescription className="mx-auto max-w-lg">
              Your deliverables for <strong>{record.roundName}</strong> have
              been recorded in this frontend demonstration.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5 p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Submission ID
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-[#0e61ba]">
                  {record.submissionId}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Team ID
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-[#04182e]">
                  {record.teamId}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Round Name
                </p>
                <p className="mt-1 text-sm font-semibold text-[#04182e]">
                  Round {record.roundNumber}: {record.roundName}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Problem Statement ID
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-[#04182e]">
                  {record.problemStatementId}
                </p>
              </div>
            </div>

            {/* Exact Timestamp with Milliseconds */}
            <div className="rounded-xl border border-blue-200/80 bg-blue-50/45 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#04182e]">
                  <Clock className="h-4 w-4 text-[#0e61ba]" aria-hidden="true" />
                  Client-Generated Demo Timestamp
                </span>
                <Badge variant="primary">Milliseconds Included</Badge>
              </div>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-mono text-lg font-bold text-[#04182e]">
                  {record.submissionDate}{' '}
                  <span className="text-[#0e61ba]">{record.submissionTime}</span>
                </p>
                <span className="font-mono text-xs text-slate-500">
                  {record.timezone}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-900">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                aria-hidden="true"
              />
              <span>
                <strong>Client Clock Notice:</strong> This timestamp was
                generated from your browser&apos;s local clock for frontend
                demonstration only and is not an authoritative server-verified
                deadline record.
              </span>
            </div>
          </CardContent>

          <CardFooter className="flex-wrap justify-center gap-3 sm:justify-between">
            <Button
              variant="outline"
              size="sm"
              leftIcon={FileCheck2}
              onClick={() => setReceiptOpen(true)}
            >
              View Submission Receipt
            </Button>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link to="/team/submissions">
                <Button variant="secondary" size="sm" leftIcon={History}>
                  View Submission History
                </Button>
              </Link>
              <Link to="/team/dashboard">
                <Button variant="primary" size="sm" leftIcon={LayoutDashboard}>
                  Return to Dashboard
                </Button>
              </Link>
            </div>
          </CardFooter>
        </Card>
      </main>

      <Modal
        isOpen={receiptOpen}
        onClose={() => setReceiptOpen(false)}
        title="Submission Receipt"
        description="Complete client-generated demonstration record."
        size="lg"
        footer={
          <Button variant="primary" onClick={() => setReceiptOpen(false)}>
            Close
          </Button>
        }
      >
        <SubmissionReceipt record={record} />
      </Modal>
    </div>
  );
}

/**
 * Submission Success Page mounted at /team/rounds/:roundId/submit/success.
 */
export function SubmissionSuccess() {
  return (
    <DashboardProvider>
      <SubmissionProvider>
        <SubmissionSuccessContent />
      </SubmissionProvider>
    </DashboardProvider>
  );
}
