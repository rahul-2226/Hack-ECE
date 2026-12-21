import React from 'react';
import { AlertTriangle, CheckCircle2, Lock } from 'lucide-react';
import { Badge, Button, Modal } from '../ui';

/**
 * Second verification screen: requires explicit confirmation before recording
 * the frontend demo submission with a client-generated millisecond timestamp.
 */
export function FinalConfirmationModal({
  isOpen,
  onCancel,
  onConfirm,
  isSubmitting,
  error,
  teamId,
  problemStatementId,
  round,
  config,
  files,
  urls,
  description,
  isResubmission,
}) {
  if (!round || !config) return null;

  const urlCount = (config.urlFields || []).filter((f) =>
    Boolean(urls?.[f.id]?.trim())
  ).length;

  return (
    <Modal
      isOpen={isOpen}
      onClose={isSubmitting ? undefined : onCancel}
      closeOnBackdrop={!isSubmitting}
      hideCloseButton={isSubmitting}
      title="Final Submission Confirmation"
      size="md"
      footer={
        <>
          <Button variant="outline" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button
            variant="primary"
            leftIcon={isResubmission ? CheckCircle2 : Lock}
            loading={isSubmitting}
            disabled={isSubmitting}
            onClick={onConfirm}
          >
            {isSubmitting
              ? 'Recording Submission...'
              : 'Confirm Final Submission'}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/85 p-4">
          <AlertTriangle
            className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
            aria-hidden="true"
          />
          <p className="text-sm leading-relaxed text-amber-950">
            Please verify your deliverables carefully. Once you confirm, your
            submission will be recorded in this frontend demonstration and
            cannot be modified unless resubmission is explicitly enabled.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="animate-error-in rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
          >
            {error}
          </div>
        )}

        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-[#f0f7ff] p-4 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Team ID</span>
            <span className="font-mono font-semibold text-[#04182e]">
              {teamId}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Problem Statement</span>
            <span className="font-mono font-semibold text-[#0e61ba]">
              {problemStatementId || 'Not Selected'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Round</span>
            <span className="font-semibold text-[#04182e]">
              Round {round.number} ({round.id})
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Deliverables Summary</span>
            <span className="font-medium text-[#04182e]">
              {files.length} file(s) • {urlCount} link(s) •{' '}
              {description?.trim() ? `${description.trim().length} chars` : 'No text'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Resubmission Policy</span>
            <Badge variant={config.allowResubmission ? 'cyan' : 'warning'}>
              {config.allowResubmission
                ? 'Resubmission Allowed'
                : 'Single Final Submission'}
            </Badge>
          </div>
        </div>
      </div>
    </Modal>
  );
}
