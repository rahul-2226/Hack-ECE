import React from 'react';
import { Button, Modal } from '../ui';

/**
 * Reusable form modal wrapper for Organizer create/edit workflows.
 */
export function AdminFormModal({
  isOpen,
  onClose,
  onSubmit,
  title,
  description,
  submitLabel = 'Save Changes',
  isSubmitting = false,
  size = 'lg',
  children,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={isSubmitting ? undefined : onClose}
      title={title}
      description={description}
      size={size}
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="admin-modal-form"
            variant="primary"
            loading={isSubmitting}
          >
            {submitLabel}
          </Button>
        </>
      }
    >
      <form id="admin-modal-form" onSubmit={onSubmit} noValidate className="space-y-4">
        {children}
      </form>
    </Modal>
  );
}
