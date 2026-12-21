import React from 'react';
import { Clock, ExternalLink, FileText, ShieldAlert } from 'lucide-react';
import { Badge } from '../ui';

const STATUS_BADGE_MAP = {
  Submitted: 'success',
  Resubmitted: 'cyan',
  Pending: 'primary',
  'Missed Deadline': 'danger',
};

/**
 * Reusable submission receipt showing exact client-generated millisecond timestamp,
 * deliverables metadata, and transparent frontend-demo disclosure.
 */
export function SubmissionReceipt({ record }) {
  if (!record) return null;

  const files = record.deliverables?.files || [];
  const urlEntries = Object.entries(record.deliverables?.urls || {}).filter(
    ([, val]) => Boolean(String(val || '').trim())
  );
  const description = record.deliverables?.description || '';

  return (
    <div className="space-y-4">
      {/* Header Metadata Grid */}
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-[#f0f7ff] p-4 text-xs sm:grid-cols-2">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Submission ID
          </p>
          <p className="mt-0.5 font-mono text-sm font-bold text-[#0e61ba]">
            {record.submissionId}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Status &amp; Source
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <Badge variant={STATUS_BADGE_MAP[record.status] || 'neutral'} dot>
              {record.status}
            </Badge>
            <Badge variant="neutral">
              {record.recordSource === 'mock_sample'
                ? 'Mock Sample Record'
                : record.recordSource === 'demo_submission'
                ? 'Demo Submission'
                : 'Round Status'}
            </Badge>
          </div>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Team ID
          </p>
          <p className="mt-0.5 font-mono font-semibold text-[#04182e]">
            {record.teamId}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Problem Statement ID
          </p>
          <p className="mt-0.5 font-mono font-semibold text-[#04182e]">
            {record.problemStatementId}
          </p>
        </div>
        <div className="sm:col-span-2">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Round
          </p>
          <p className="mt-0.5 font-semibold text-[#04182e]">
            Round {record.roundNumber}: {record.roundName} ({record.roundId})
          </p>
        </div>
      </div>

      {/* Millisecond Timestamp Breakdown */}
      {record.isRecorded !== false && (
        <div className="rounded-xl border border-blue-200/80 bg-blue-50/40 p-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#04182e]">
              <Clock className="h-4 w-4 text-[#0e61ba]" aria-hidden="true" />
              Client-Generated Demo Timestamp
            </span>
            <Badge variant="primary">ms Precision</Badge>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg bg-white px-3 py-2 border border-slate-200/80">
              <p className="text-[11px] text-slate-500">Submission Date</p>
              <p className="mt-0.5 font-mono text-sm font-bold text-[#04182e]">
                {record.submissionDate}
              </p>
            </div>
            <div className="rounded-lg bg-white px-3 py-2 border border-slate-200/80">
              <p className="text-[11px] text-slate-500">
                Time (HH:mm:ss.SSS)
              </p>
              <p className="mt-0.5 font-mono text-sm font-bold text-[#0e61ba]">
                {record.submissionTime}
              </p>
            </div>
          </div>

          <div className="mt-2 space-y-1 font-mono text-[11px] text-slate-600">
            <p>
              Breakdown: {record.hours}h : {record.minutes}m : {record.seconds}s
              . {record.milliseconds}ms
            </p>
            <p>Timezone: {record.timezone}</p>
            <p className="break-all">ISO 8601: {record.isoTimestamp}</p>
          </div>
        </div>
      )}

      {/* Deliverables Metadata */}
      {record.deliverables && (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 text-xs">
          <h4 className="font-semibold uppercase tracking-wider text-slate-500 text-[11px]">
            Recorded Deliverables Metadata
          </h4>

          {files.length > 0 && (
            <ul className="space-y-1.5">
              {files.map((file, i) => (
                <li
                  key={`${file.name}-${i}`}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-[#f0f7ff] px-3 py-2"
                >
                  <span className="inline-flex items-center gap-2 truncate font-medium text-[#04182e]">
                    <FileText className="h-3.5 w-3.5 text-[#0e61ba]" aria-hidden="true" />
                    <span className="truncate">{file.name}</span>
                  </span>
                  <span className="font-mono text-slate-500 shrink-0">
                    {file.formattedSize}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {urlEntries.length > 0 && (
            <div className="space-y-1.5">
              {urlEntries.map(([key, val]) => (
                <div
                  key={key}
                  className="rounded-lg border border-slate-200/80 bg-[#f0f7ff] px-3 py-2"
                >
                  <p className="font-medium text-slate-500">{key}</p>
                  <a
                    href={val}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1 break-all font-mono text-[#0e61ba] hover:underline"
                  >
                    <span>{val}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          )}

          {description && (
            <div className="rounded-lg border border-slate-200/80 bg-[#f0f7ff] p-3 text-slate-700 whitespace-pre-wrap leading-relaxed">
              {description}
            </div>
          )}
        </div>
      )}

      {/* Mandatory Client-Clock Disclaimer */}
      <div className="flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 text-[11px] leading-relaxed text-amber-900">
        <ShieldAlert
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
          aria-hidden="true"
        />
        <span>
          <strong>Frontend Demonstration Timestamp:</strong> Generated locally
          from the participant&apos;s browser clock. This is NOT server-verified,
          tamper-proof, or an authoritative event deadline record.
        </span>
      </div>
    </div>
  );
}
