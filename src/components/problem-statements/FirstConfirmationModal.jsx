import React from 'react';
import { ArrowRight, HelpCircle } from 'lucide-react';
import { Badge, Button, Modal } from '../ui';

/**
 * First stage of the two-step Problem Statement selection confirmation flow.
 */
export function FirstConfirmationModal({
  ps,
  isOpen,
  onCancel,
  onContinue,
}) {
  if (!ps) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      title="Confirm Problem Statement Selection"
      size="md"
      footer={
        <>
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="primary" rightIcon={ArrowRight} onClick={onContinue}>
            Continue
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 rounded-xl border border-blue-200/80 bg-blue-50/60 p-4">
          <HelpCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-[#0e61ba]"
            aria-hidden="true"
          />
          <p className="text-sm leading-relaxed text-[#04182e]">
            You are about to select this Problem Statement for your team.
          </p>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-200 bg-[#f0f7ff] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-500">PS ID</span>
            <span className="rounded-md border border-blue-200 bg-white px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0e61ba]">
              {ps.id}
            </span>
          </div>
          <div className="flex items-start justify-between gap-4">
            <span className="text-xs font-medium text-slate-500">PS Title</span>
            <span className="text-right text-sm font-semibold text-[#04182e]">
              {ps.title}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-500">Category</span>
            <Badge variant="cyan">{ps.category}</Badge>
          </div>
        </div>
      </div>
    </Modal>
  );
}
