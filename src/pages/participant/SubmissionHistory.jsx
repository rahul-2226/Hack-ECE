import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpDown,
  History,
  Search,
  ShieldAlert,
} from 'lucide-react';
import {
  DashboardProvider,
  SubmissionProvider,
  useDashboard,
  useSubmissions,
} from '../../context';
import { MinimalExamHeader } from '../../components/exam/MinimalExamHeader';
import {
  SubmissionHistoryTable,
  SubmissionReceipt,
} from '../../components/submissions';
import { Badge, Button, Input, Modal } from '../../components/ui';

function SubmissionHistoryContent() {
  const { team, rounds } = useDashboard();
  const { historyRows } = useSubmissions();

  const [searchQuery, setSearchQuery] = useState('');
  const [roundFilter, setRoundFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortOrder, setSortOrder] = useState('newest');
  const [selectedRecord, setSelectedRecord] = useState(null);

  const filteredRows = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = historyRows.filter((row) => {
      if (query) {
        const matches =
          row.submissionId.toLowerCase().includes(query) ||
          row.problemStatementId.toLowerCase().includes(query) ||
          row.roundName.toLowerCase().includes(query);
        if (!matches) return false;
      }

      if (roundFilter !== 'ALL' && String(row.roundNumber) !== roundFilter) {
        return false;
      }

      if (statusFilter !== 'ALL' && row.status !== statusFilter) {
        return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      const diff = (a.epochMs || 0) - (b.epochMs || 0);
      return sortOrder === 'oldest' ? diff : -diff;
    });
  }, [historyRows, searchQuery, roundFilter, statusFilter, sortOrder]);

  const recordedCount = historyRows.filter((r) => r.isRecorded).length;
  const demoLiveCount = historyRows.filter(
    (r) => r.recordSource === 'demo_submission'
  ).length;
  const mockSampleCount = historyRows.filter(
    (r) => r.recordSource === 'mock_sample'
  ).length;

  return (
    <div className="flex min-h-screen flex-col bg-transparent text-[#04182e]">
      <MinimalExamHeader />

      <main className="mx-auto w-full max-w-[1600px] flex-1 space-y-6 px-5 py-7 sm:px-8 lg:px-10">
        {/* Intro Card */}
        <section className="rounded-2xl liquid-glass p-6 shadow-xs sm:p-7">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary" dot>
                  <History className="h-3.5 w-3.5" aria-hidden="true" />
                  Submission Audit Log
                </Badge>
                <Badge variant="cyan">{team.teamId}</Badge>
              </div>
              <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#04182e] sm:text-3xl">
                Submission History
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
                Inspect all submitted, pending, and missed round deliverables
                for your team with millisecond-resolution client demonstration
                timestamps.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link to="/team/rounds">
                <Button variant="primary" size="sm">
                  Go to Rounds
                </Button>
              </Link>
              <Link to="/team/dashboard">
                <Button variant="outline" size="sm" leftIcon={ArrowLeft}>
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
            <Badge variant="success">
              {recordedCount} Recorded ({demoLiveCount} Live Demo •{' '}
              {mockSampleCount} Mock Sample)
            </Badge>
            <span className="text-slate-500">
              Total Rounds Configured: {rounds.length}
            </span>
          </div>
        </section>

        {/* Search, Filters & Sort */}
        <section
          aria-label="Filter submission history"
          className="rounded-2xl liquid-glass p-5 shadow-xs"
        >
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-12">
            <div className="sm:col-span-2 lg:col-span-5">
              <Input
                id="history-search"
                label="Search Records"
                placeholder="Search by Submission ID, PS ID, or Round..."
                leftIcon={Search}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="lg:col-span-2 space-y-1.5">
              <label
                htmlFor="history-round-filter"
                className="block text-sm font-medium text-[#04182e]"
              >
                Round
              </label>
              <select
                id="history-round-filter"
                value={roundFilter}
                onChange={(e) => setRoundFilter(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e] focus:border-[#0e61ba] focus:outline-none focus:ring-2 focus:ring-[#0e61ba]/20"
              >
                <option value="ALL">All Rounds</option>
                <option value="1">Round 1</option>
                <option value="2">Round 2</option>
                <option value="3">Round 3</option>
              </select>
            </div>

            <div className="lg:col-span-3 space-y-1.5">
              <label
                htmlFor="history-status-filter"
                className="block text-sm font-medium text-[#04182e]"
              >
                Status
              </label>
              <select
                id="history-status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e] focus:border-[#0e61ba] focus:outline-none focus:ring-2 focus:ring-[#0e61ba]/20"
              >
                <option value="ALL">All Statuses</option>
                <option value="Submitted">Submitted</option>
                <option value="Resubmitted">Resubmitted</option>
                <option value="Pending">Pending</option>
                <option value="Missed Deadline">Missed Deadline</option>
              </select>
            </div>

            <div className="lg:col-span-2 space-y-1.5">
              <label
                htmlFor="history-sort-order"
                className="block text-sm font-medium text-[#04182e]"
              >
                Sort by Date
              </label>
              <div className="relative flex items-center">
                <ArrowUpDown
                  className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
                <select
                  id="history-sort-order"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-[#04182e] focus:border-[#0e61ba] focus:outline-none focus:ring-2 focus:ring-[#0e61ba]/20"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Table */}
        <SubmissionHistoryTable
          rows={filteredRows}
          onViewDetails={(row) => setSelectedRecord(row)}
        />

        {/* Transparency Disclaimer */}
        <div className="flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/65 px-4 py-3 text-xs leading-relaxed text-amber-900">
          <ShieldAlert
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
            aria-hidden="true"
          />
          <span>
            <strong>Record Distinction:</strong> Entries badged{' '}
            <em>Live Demo</em> were created during your browser session and
            saved as metadata in <code className="font-mono">localStorage</code>;
            entries badged <em>Mock Sample</em> are pre-seeded demo data. All
            timestamps are client-generated for demonstration only.
          </span>
        </div>
      </main>

      <Modal
        isOpen={Boolean(selectedRecord)}
        onClose={() => setSelectedRecord(null)}
        title="Submission Details"
        description={
          selectedRecord
            ? `${selectedRecord.submissionId} • Round ${selectedRecord.roundNumber}`
            : ''
        }
        size="lg"
        footer={
          <Button variant="primary" onClick={() => setSelectedRecord(null)}>
            Close
          </Button>
        }
      >
        <SubmissionReceipt record={selectedRecord} />
      </Modal>
    </div>
  );
}

/**
 * Submission History Page mounted at /team/submissions.
 */
export function SubmissionHistory() {
  return (
    <DashboardProvider>
      <SubmissionProvider>
        <SubmissionHistoryContent />
      </SubmissionProvider>
    </DashboardProvider>
  );
}
