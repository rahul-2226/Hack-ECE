import React from 'react';
import { Calendar, CheckCircle2, Clock, Cpu } from 'lucide-react';
import { Badge, Button, Modal } from '../ui';
import { formatScheduleDateTime } from '../../utilities/dateFormat';

const AVAILABILITY_BADGE = {
  UPCOMING: 'neutral',
  OPEN: 'success',
  CLOSED: 'danger',
};

/**
 * Responsive modal displaying complete Problem Statement specifications.
 */
export function ProblemStatementDetailsModal({
  ps,
  windowStatus,
  isOpen,
  onClose,
}) {
  if (!ps) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={ps.title}
      description={`${ps.id} • ${ps.category} • ${ps.difficulty}`}
      size="lg"
      footer={
        <Button variant="primary" onClick={onClose}>
          Close
        </Button>
      }
    >
      <div className="space-y-5">
        {/* Top Metadata Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0e61ba]">
            {ps.id}
          </span>
          <Badge variant="neutral">{ps.category}</Badge>
          <Badge variant="cyan">{ps.difficulty}</Badge>
          {windowStatus && (
            <Badge variant={AVAILABILITY_BADGE[windowStatus.state]} dot>
              {windowStatus.state}
            </Badge>
          )}
        </div>

        {/* Selection Window */}
        <div className="grid gap-3 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5 text-xs sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#0e61ba]" aria-hidden="true" />
            <span>
              Selection Opens:{' '}
              <strong className="font-mono text-[#04182e]">
                {formatScheduleDateTime(ps.opensAt)}
              </strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#3f85d1]" aria-hidden="true" />
            <span>
              Selection Closes:{' '}
              <strong className="font-mono text-[#04182e]">
                {formatScheduleDateTime(ps.closesAt)}
              </strong>
            </span>
          </div>
        </div>

        {/* Detailed Problem Description */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Detailed Problem Description
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            {ps.fullDescription}
          </p>
        </div>

        {/* Expected Solution */}
        <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-4">
          <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0e61ba]">
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            Expected Solution
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            {ps.expectedSolution}
          </p>
        </div>

        {/* Technical Requirements */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Technical Requirements
          </h4>
          <ul className="mt-2 space-y-2">
            {(ps.technicalRequirements || []).map((req) => (
              <li
                key={req}
                className="flex items-start gap-2 text-sm text-slate-700"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#3f85d1]"
                  aria-hidden="true"
                />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Evaluation Criteria */}
        {ps.evaluationCriteria?.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Evaluation Criteria
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              {ps.evaluationCriteria.map((criterion) => (
                <li key={criterion}>{criterion}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Modal>
  );
}
