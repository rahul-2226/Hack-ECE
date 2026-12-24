import React from 'react';
import { cn } from '../../utilities/cn';

const BADGE_VARIANTS = {
  neutral: 'bg-[#F1F5FB] text-[#475569] border-[#CBD5E1]',
  primary: 'bg-[#EFF6FF] text-[#146EF5] border-[#BFDBFE]',
  cyan: 'bg-[#ECFEFF] text-[#0E7490] border-[#A5F3FC]',
  success: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
  warning: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
  danger: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]',
};

const DOT_VARIANTS = {
  neutral: 'bg-[#64748B]',
  primary: 'bg-[#146EF5]',
  cyan: 'bg-[#06B6D4]',
  success: 'bg-[#10B981]',
  warning: 'bg-[#F59E0B]',
  danger: 'bg-[#EF4444]',
};

/**
 * Status pill badge used across portals, schedules, and submission states.
 */
export function Badge({
  children,
  variant = 'neutral',
  dot = false,
  className,
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral,
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn('h-1.5 w-1.5 rounded-full', DOT_VARIANTS[variant] || DOT_VARIANTS.neutral)}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
