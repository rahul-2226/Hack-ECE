import React from 'react';
import { ArrowRight, CheckSquare, ExternalLink, FileText } from 'lucide-react';
import { Badge, Button, Modal } from '../ui';
import { formatFileSize } from '../../utils/submissionUtils';
import { formatScheduleDateTime } from '../../utilities/dateFormat';

/**
 * First verification screen: allows the team to review all staged deliverables
 * before entering the final confirmation modal. Does NOT submit anything yet.
 */
export function SubmissionReview({
  isOpen,
  onEdit,
  onContinue,
  teamId,
  problemStatementId,
  round,
  config,
  files,
  urls,
  description,
}) {
  if (!round || !config) return null;

  const activeUrls = (config.urlFields || []).filter((f) =>
    Boolean(urls?.[f.id]?.trim())
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onEdit}
      title="Review Submission"
      description="Verify your staged deliverables carefully before proceeding to final confirmation."
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={onEdit}>
            Go Back and Edit
          </Button>
          <Button variant="primary" rightIcon={ArrowRight} onClick={onContinue}>
            Continue to Final Confirmation
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        {/* Core Identifiers */}
        <div className="grid gap-3 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-4 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Team ID
            </p>
            <p className="mt-0.5 font-mono text-sm font-bold text-[#04182e]">
              {teamId}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Problem Statement ID
            </p>
            <p className="mt-0.5 font-mono text-sm font-bold text-[#0e61ba]">
              {problemStatementId || 'Not Selected'}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Round
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#04182e]">
              {round.title} ({round.id})
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Submission Deadline
            </p>
            <p className="mt-0.5 font-mono text-xs font-semibold text-[#04182e]">
              {formatScheduleDateTime(round.endsAt)}
            </p>
          </div>
        </div>

        {/* Uploaded Files */}
        {config.fileUpload?.enabled && (
          <div className="space-y-2">
            <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <FileText className="h-3.5 w-3.5 text-[#0e61ba]" aria-hidden="true" />
              Staged Files ({files.length})
            </h4>
            {files.length === 0 ? (
              <p className="text-xs text-slate-500">No files selected.</p>
            ) : (
              <ul className="space-y-1.5">
                {files.map((file, idx) => (
                  <li
                    key={`${file.name}-${idx}`}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs"
                  >
                    <span className="truncate font-medium text-[#04182e]">
                      {file.name}
                    </span>
                    <Badge variant="neutral">{formatFileSize(file.size)}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Submitted URLs */}
        {config.urlFields && config.urlFields.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Submitted Links ({activeUrls.length})
            </h4>
            {activeUrls.length === 0 ? (
              <p className="text-xs text-slate-500">No URLs provided.</p>
            ) : (
              <div className="space-y-2">
                {activeUrls.map((field) => (
                  <div
                    key={field.id}
                    className="rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs"
                  >
                    <p className="font-medium text-slate-500">{field.label}</p>
                    <a
                      href={urls[field.id].trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 break-all font-mono text-[#0e61ba] hover:underline"
                    >
                      <span>{urls[field.id].trim()}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Written Description */}
        {config.textField?.enabled && (
          <div className="space-y-1.5">
            <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <CheckSquare className="h-3.5 w-3.5 text-[#3f85d1]" aria-hidden="true" />
              {config.textField.label}
            </h4>
            <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3 text-xs leading-relaxed text-slate-700 whitespace-pre-wrap">
              {description?.trim() || 'No text notes provided.'}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
