import React from 'react';
import { AlertTriangle, CheckCircle2, Lock } from 'lucide-react';
import { Badge, Button, Modal } from '../ui';

/**
 * Second (final) explicit confirmation modal before locking a team's Problem Statement.
 */
export function FinalConfirmationModal({
  ps,
  teamId,
  isOpen,
  isSubmitting,
  isSuccess,
  error,
  onGoBack,
  onConfirmLock,
}) {
  if (!ps) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={isSubmitting || isSuccess ? undefined : onGoBack}
      closeOnBackdrop={!isSubmitting && !isSuccess}
      hideCloseButton={isSubmitting || isSuccess}
      title="Final Confirmation"
      size="md"
      footer={
        isSuccess ? null : (
          <>
            <Button
              variant="outline"
              onClick={onGoBack}
              disabled={isSubmitting}
            >
              Go Back
            </Button>
            <Button
              variant="primary"
              leftIcon={Lock}
              loading={isSubmitting}
              onClick={onConfirmLock}
            >
              {isSubmitting
                ? 'Locking Selection...'
                : 'Confirm and Lock Selection'}
            </Button>
          </>
        )
      }
    >
      {isSuccess ? (
        <div className="flex flex-col items-center py-4 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <h3 className="mt-3 text-base font-bold text-[#04182e]">
            Problem Statement Locked!
          </h3>
          <p className="mt-1.5 text-sm text-slate-600">
            <strong>{ps.id}</strong> has been locked for team{' '}
            <strong>{teamId}</strong>. Entering Examination Workspace...
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-amber-950">
              Are you absolutely sure? Once your team confirms this Problem
              Statement, your selection will be locked and cannot be changed
              through the participant portal.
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

          <div className="space-y-2.5 rounded-xl border border-slate-200 bg-[#f0f7ff] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500">Team ID</span>
              <span className="font-mono text-xs font-semibold text-[#04182e]">
                {teamId}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500">PS ID</span>
              <span className="font-mono text-xs font-semibold text-[#0e61ba]">
                {ps.id}
              </span>
            </div>
            <div className="flex items-start justify-between gap-4">
              <span className="text-xs font-medium text-slate-500">Title</span>
              <span className="text-right text-sm font-semibold text-[#04182e]">
                {ps.title}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500">
                Category &amp; Level
              </span>
              <div className="flex items-center gap-1.5">
                <Badge variant="neutral">{ps.category}</Badge>
                <Badge variant="primary">{ps.difficulty}</Badge>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
