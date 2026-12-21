import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button, Modal } from '../ui';

/**
 * Reusable confirmation modal for destructive organizer actions (e.g. delete team/PS).
 */
export function AdminConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message,
  confirmLabel = 'Confirm Delete',
  variant = 'danger',
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant={variant} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/75 p-4 text-sm text-amber-950">
        <AlertTriangle
          className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
          aria-hidden="true"
        />
        <p className="leading-relaxed">{message}</p>
      </div>
    </Modal>
  );
}
