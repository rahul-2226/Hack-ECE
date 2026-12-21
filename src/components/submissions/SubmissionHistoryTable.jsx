import React from 'react';
import { Eye } from 'lucide-react';
import { Badge, Button } from '../ui';

const STATUS_BADGE = {
  Submitted: 'success',
  Resubmitted: 'cyan',
  Pending: 'primary',
  'Missed Deadline': 'danger',
};

const SOURCE_LABEL = {
  demo_submission: { text: 'Live Demo', variant: 'primary' },
  mock_sample: { text: 'Mock Sample', variant: 'neutral' },
  round_status: { text: 'Schedule Status', variant: 'neutral' },
};

/**
 * Responsive submission history table with millisecond timestamps and detail modal trigger.
 */
export function SubmissionHistoryTable({ rows, onViewDetails }) {
  if (!rows || rows.length === 0) {
    return (
      <div className="rounded-2xl liquid-glass p-10 text-center text-sm text-slate-500">
        No submission records match the selected filters.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl liquid-glass">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-[#f0f7ff] text-xs font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th scope="col" className="px-5 py-3.5">
                Submission ID
              </th>
              <th scope="col" className="px-5 py-3.5">
                Round
              </th>
              <th scope="col" className="px-5 py-3.5">
                Problem Statement
              </th>
              <th scope="col" className="px-5 py-3.5">
                Submission Date
              </th>
              <th scope="col" className="px-5 py-3.5">
                Time (ms)
              </th>
              <th scope="col" className="px-5 py-3.5">
                Status
              </th>
              <th scope="col" className="px-5 py-3.5">
                Record Type
              </th>
              <th scope="col" className="px-5 py-3.5 text-right">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white text-xs sm:text-sm">
            {rows.map((row) => {
              const sourceInfo =
                SOURCE_LABEL[row.recordSource] || SOURCE_LABEL.mock_sample;

              return (
                <tr
                  key={`${row.submissionId}-${row.roundId}`}
                  className="transition-colors hover:bg-[#f0f7ff]/80"
                >
                  <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-semibold text-[#0e61ba]">
                    {row.submissionId}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[#04182e]">
                      Round {row.roundNumber}
                    </p>
                    <p className="text-xs text-slate-500">{row.roundName}</p>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-medium text-[#04182e]">
                    {row.problemStatementId}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-slate-700">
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
                  <td className="whitespace-nowrap px-5 py-4">
                    <Badge variant={sourceInfo.variant}>{sourceInfo.text}</Badge>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={Eye}
                      onClick={() => onViewDetails(row)}
                    >
                      View Details
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
