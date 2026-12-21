import React from 'react';
import { Badge } from '../ui';

const STATUS_MAP = {
  UPCOMING: { label: 'Upcoming', variant: 'neutral' },
  Upcoming: { label: 'Upcoming', variant: 'neutral' },
  ACTIVE: { label: 'Active', variant: 'cyan' },
  Active: { label: 'Active', variant: 'cyan' },
  COMPLETED: { label: 'Completed', variant: 'success' },
  Completed: { label: 'Completed', variant: 'success' },
  LOCKED: { label: 'Locked', variant: 'neutral' },
  Locked: { label: 'Locked', variant: 'neutral' },
  TIME_COMPLETED: { label: 'Time Completed', variant: 'danger' },
  'Time Completed': { label: 'Time Completed', variant: 'danger' },
  CLOSED: { label: 'Closed', variant: 'danger' },
  Closed: { label: 'Closed', variant: 'danger' },
  DISABLED: { label: 'Disabled', variant: 'neutral' },
  Disabled: { label: 'Disabled', variant: 'neutral' },
  'MISSED DEADLINE': { label: 'Missed Deadline', variant: 'danger' },
  'Missed Deadline': { label: 'Missed Deadline', variant: 'danger' },
};

/**
 * Consistent status badge for Round Overview and Round Details views.
 */
export function RoundStatusBadge({ status, className }) {
  const mapped = STATUS_MAP[status] || {
    label: status || 'Unknown',
    variant: 'neutral',
  };

  return (
    <Badge variant={mapped.variant} dot className={className}>
      {mapped.label}
    </Badge>
  );
}
