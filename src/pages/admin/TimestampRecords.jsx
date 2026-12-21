import React, { useMemo, useState } from 'react';
import { Clock, Eye, Search, ShieldAlert } from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { AdminDataTable } from '../../components/admin';
import { SubmissionReceipt } from '../../components/submissions';
import { Badge, Button, Input, Modal } from '../../components/ui';
import { useAdmin } from '../../context/AdminContext';

const STATUS_BADGE = {
  Submitted: 'success',
  Resubmitted: 'cyan',
};

/**
 * Dedicated Millisecond Timestamp Records audit page at /admin/timestamps.
 */
export function TimestampRecords() {
  const { recordedSubmissions, rawTeams } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [roundFilter, setRoundFilter] = useState('ALL');
  const [teamFilter, setTeamFilter] = useState('ALL');
  const [sortOrder, setSortOrder] = useState('newest');
  const [selectedRecord, setSelectedRecord] = useState(null);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = recordedSubmissions.filter((rec) => {
      if (q) {
        const hit =
          rec.submissionId.toLowerCase().includes(q) ||
          rec.teamId.toLowerCase().includes(q) ||
          rec.problemStatementId.toLowerCase().includes(q) ||
          (rec.isoTimestamp || '').toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (roundFilter !== 'ALL' && String(rec.roundNumber) !== roundFilter)
        return false;
      if (teamFilter !== 'ALL' && rec.teamId !== teamFilter) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      const diff = (a.epochMs || 0) - (b.epochMs || 0);
      return sortOrder === 'oldest' ? diff : -diff;
    });
  }, [recordedSubmissions, searchQuery, roundFilter, teamFilter, sortOrder]);

  const columns = [
    { key: 'submissionId', label: 'Submission ID' },
    { key: 'teamId', label: 'Team ID' },
    { key: 'psId', label: 'PS ID' },
    { key: 'roundId', label: 'Round ID' },
    { key: 'date', label: 'Date' },
    { key: 'time', label: 'Time (s.ms)' },
    { key: 'secMs', label: 'Sec / Ms' },
    { key: 'tz', label: 'Timezone' },
    { key: 'status', label: 'Status' },
    { key: 'action', label: 'Inspect', align: 'right' },
  ];

  return (
    <AdminLayout>
      <section className="rounded-2xl liquid-glass p-6 shadow-xs">
        <Badge variant="cyan" dot className="mb-2">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          Millisecond Audit Log
        </Badge>
        <h1 className="font-display text-2xl font-bold text-[#04182e]">
          Timestamp Records
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Inspect exact submission date, seconds, milliseconds, ISO 8601
          timestamp, and browser timezone across all recorded deliverables.
        </p>
      </section>

      {/* Mandatory Client-Clock Disclaimer */}
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs leading-relaxed text-amber-950">
        <ShieldAlert
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
          aria-hidden="true"
        />
        <span>
          These timestamps are generated from the participant browser clock for
          frontend demonstration purposes. They are not server-verified or
          authoritative event records.
        </span>
      </div>

      {/* Filters */}
      <section className="rounded-2xl liquid-glass p-5 shadow-xs">
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Input
              label="Search Timestamps"
              placeholder="Search Submission ID, Team ID, PS ID, ISO..."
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
              Team Filter
            </label>
            <select
              value={teamFilter}
              onChange={(e) => setTeamFilter(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e]"
            >
              <option value="ALL">All Teams</option>
              {rawTeams.map((t) => (
                <option key={t.teamId} value={t.teamId}>
                  {t.teamId} ({t.teamName})
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2 space-y-1.5">
            <label className="block text-sm font-medium text-[#04182e]">
              Sort Date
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
        rows={filteredRecords}
        keyExtractor={(row) => `${row.submissionId}-${row.isoTimestamp}`}
        emptyMessage="No recorded submission timestamps match your filters."
        renderRow={(row) => (
          <tr className="hover:bg-[#f0f7ff]/80">
            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-bold text-[#0e61ba]">
              {row.submissionId}
            </td>
            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-semibold text-[#04182e]">
              {row.teamId}
            </td>
            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-slate-700">
              {row.problemStatementId}
            </td>
            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-slate-700">
              {row.roundId}
            </td>
            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-[#04182e]">
              {row.submissionDate}
            </td>
            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-bold text-[#04182e]">
              {row.submissionTime}
            </td>
            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-slate-600">
              {row.seconds}s / {row.milliseconds}ms
            </td>
            <td className="whitespace-nowrap px-5 py-4 font-mono text-[11px] text-slate-500">
              {row.timezone}
            </td>
            <td className="whitespace-nowrap px-5 py-4">
              <Badge variant={STATUS_BADGE[row.status] || 'success'} dot>
                {row.status}
              </Badge>
            </td>
            <td className="whitespace-nowrap px-5 py-4 text-right">
              <Button
                variant="outline"
                size="sm"
                leftIcon={Eye}
                onClick={() => setSelectedRecord(row)}
              >
                Details
              </Button>
            </td>
          </tr>
        )}
      />

      <Modal
        isOpen={Boolean(selectedRecord)}
        onClose={() => setSelectedRecord(null)}
        title="Detailed Timestamp Record"
        description={
          selectedRecord
            ? `${selectedRecord.submissionId} • ${selectedRecord.isoTimestamp}`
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
    </AdminLayout>
  );
}
