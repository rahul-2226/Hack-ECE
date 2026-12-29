import React, { useMemo, useState } from 'react';
import { Eye, MonitorCheck, Search, Unlock } from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { AdminConfirmationModal, AdminDataTable } from '../../components/admin';
import { SubmissionReceipt } from '../../components/submissions';
import { Badge, Button, Input, Modal } from '../../components/ui';
import { useAdmin } from '../../context/AdminContext';

const STATUS_BADGE = {
  Submitted: 'success',
  Resubmitted: 'cyan',
  Pending: 'primary',
  'Missed Deadline': 'danger',
};

/**
 * Organizer Submission Monitoring page at /admin/submissions.
 */
export function SubmissionMonitoring() {
  const { submissionRows, unlockTeamSubmission } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [roundFilter, setRoundFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortOrder, setSortOrder] = useState('newest');
  const [selectedRow, setSelectedRow] = useState(null);
  const [unlockingRow, setUnlockingRow] = useState(null);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = submissionRows.filter((row) => {
      if (q) {
        const hit =
          row.teamId.toLowerCase().includes(q) ||
          row.submissionId.toLowerCase().includes(q) ||
          (row.teamName || '').toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (roundFilter !== 'ALL' && String(row.roundNumber) !== roundFilter)
        return false;
      if (statusFilter !== 'ALL' && row.status !== statusFilter) return false;
      return true;
    });

    return [...filtered].sort((a, b) => {
      const diff = (a.epochMs || 0) - (b.epochMs || 0);
      return sortOrder === 'oldest' ? diff : -diff;
    });
  }, [submissionRows, searchQuery, roundFilter, statusFilter, sortOrder]);

  const columns = [
    { key: 'submissionId', label: 'Submission ID' },
    { key: 'team', label: 'Team' },
    { key: 'ps', label: 'Selected PS' },
    { key: 'round', label: 'Round' },
    { key: 'date', label: 'Date' },
    { key: 'time', label: 'Time' },
    { key: 'status', label: 'Status' },
    { key: 'action', label: 'Action', align: 'right' },
  ];

  return (
    <AdminLayout>
      <section className="rounded-2xl liquid-glass p-6 shadow-xs">
        <Badge variant="primary" dot className="mb-2">
          <MonitorCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Live Deliverable Tracking
        </Badge>
        <h1 className="font-display text-2xl font-bold text-[#04182e]">
          Submission Monitoring
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Inspect team submissions, file metadata, submitted URLs, and round
          statuses across the competition.
        </p>
      </section>

      {/* Filters */}
      <section className="rounded-2xl liquid-glass p-5 shadow-xs">
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Input
              label="Search by Team ID or Submission ID"
              placeholder="e.g. TEAM001, SUB-1042..."
              leftIcon={Search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="lg:col-span-2 space-y-1.5">
            <label className="block text-sm font-medium text-[#04182e]">
              Round
            </label>
            <select
              value={roundFilter}
              onChange={(e) => setRoundFilter(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e]"
            >
              <option value="ALL">All Rounds</option>
              <option value="1">Round 1</option>
              <option value="2">Round 2</option>
              <option value="3">Round 3</option>
            </select>
          </div>

          <div className="lg:col-span-3 space-y-1.5">
            <label className="block text-sm font-medium text-[#04182e]">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e]"
            >
              <option value="ALL">All Statuses</option>
              <option value="Submitted">Submitted</option>
              <option value="Resubmitted">Resubmitted</option>
              <option value="Pending">Pending</option>
              <option value="Missed Deadline">Missed Deadline</option>
            </select>
          </div>

          <div className="lg:col-span-2 space-y-1.5">
            <label className="block text-sm font-medium text-[#04182e]">
              Sort Timestamp
            </label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e]"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>
      </section>

      <AdminDataTable
        columns={columns}
        rows={filteredRows}
        keyExtractor={(row) => `${row.submissionId}-${row.teamId}-${row.roundId}`}
        emptyMessage="No submission records match the selected filters."
        renderRow={(row) => (
          <tr className="hover:bg-[#f0f7ff]/80">
            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-bold text-[#0e61ba]">
              {row.submissionId}
            </td>
            <td className="px-5 py-4">
              <p className="font-mono text-xs font-bold text-[#04182e]">
                {row.teamId}
              </p>
              <p className="text-xs text-slate-500">{row.teamName}</p>
            </td>
            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-[#04182e]">
              {row.problemStatementId}
            </td>
            <td className="whitespace-nowrap px-5 py-4 text-xs font-medium text-[#04182e]">
              Round {row.roundNumber}
            </td>
            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-slate-600">
              {row.submissionDate}
            </td>
            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-semibold text-[#04182e]">
              {row.submissionTime}
            </td>
            <td className="whitespace-nowrap px-5 py-4">
              <Badge variant={STATUS_BADGE[row.status] || 'neutral'} dot>
                {row.status}
              </Badge>
            </td>
            <td className="whitespace-nowrap px-5 py-4 text-right">
              <div className="inline-flex items-center gap-1.5">
                {row.isRecorded && (
                  <button
                    type="button"
                    onClick={() => setUnlockingRow(row)}
                    title={`Unlock Round ${row.roundNumber} for ${row.teamId} to allow re-upload`}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100 cursor-pointer"
                  >
                    <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                    Unlock
                  </button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={Eye}
                  onClick={() => setSelectedRow(row)}
                >
                  View Details
                </Button>
              </div>
            </td>
          </tr>
        )}
      />

      <Modal
        isOpen={Boolean(selectedRow)}
        onClose={() => setSelectedRow(null)}
        title="Submission Inspection"
        description={
          selectedRow
            ? `${selectedRow.submissionId} • ${selectedRow.teamId}`
            : ''
        }
        size="lg"
        footer={
          <div className="flex w-full items-center justify-between gap-2">
            <div>
              {selectedRow?.isRecorded && (
                <Button
                  variant="outline"
                  leftIcon={Unlock}
                  onClick={() => {
                    setUnlockingRow(selectedRow);
                    setSelectedRow(null);
                  }}
                >
                  Unlock Round {selectedRow.roundNumber} for Re-upload
                </Button>
              )}
            </div>
            <Button variant="primary" onClick={() => setSelectedRow(null)}>
              Close
            </Button>
          </div>
        }
      >
        <SubmissionReceipt record={selectedRow} />
      </Modal>

      <AdminConfirmationModal
        isOpen={Boolean(unlockingRow)}
        onClose={() => setUnlockingRow(null)}
        onConfirm={() => {
          unlockTeamSubmission(unlockingRow.teamId, unlockingRow.roundId);
          setUnlockingRow(null);
        }}
        title="Unlock Round Submission"
        confirmLabel="Unlock & Give Access"
        variant="primary"
        message={
          unlockingRow
            ? `Unlock Round ${unlockingRow.roundNumber} submission for ${unlockingRow.teamId} (${unlockingRow.teamName || unlockingRow.teamId})? This clears their current Read-Only lock and allows the team to upload and submit a new file.`
            : ''
        }
      />
    </AdminLayout>
  );
}
