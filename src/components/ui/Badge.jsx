import React from 'react';
import { cn } from '../../utilities/cn';

const BADGE_VARIANTS = {
  neutral: 'bg-[#ebe4d8] text-[#4a463f] border-[#d4cab8]',
  primary: 'bg-[#1c1b19] text-[#fbf9f5] border-[#1c1b19]',
  cyan: 'bg-[#f2eadc] text-[#6e5434] border-[#d6c5ab]',
  success: 'bg-[#eaf0ec] text-[#2f4f3b] border-[#bfd0c5]',
  warning: 'bg-[#f6efe2] text-[#78521c] border-[#e3d0b0]',
  danger: 'bg-[#f6ebe9] text-[#803227] border-[#e0c1bc]',
};

const DOT_VARIANTS = {
  neutral: 'bg-[#7c7568]',
  primary: 'bg-[#d6c5ab]',
  cyan: 'bg-[#8c6d46]',
  success: 'bg-[#3f6b4e]',
  warning: 'bg-[#a6742b]',
  danger: 'bg-[#9b3d30]',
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
