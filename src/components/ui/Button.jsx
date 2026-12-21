import React from 'react';
import { cn } from '../../utilities/cn';

const VARIANT_CLASSES = {
  primary:
    'bg-[#1c1b19] text-[#fbf9f5] font-medium hover:bg-[#33302b] active:bg-[#0e0d0c] shadow-xs border border-[#1c1b19]',
  primaryCyan:
    'bg-[#1c1b19] text-[#fbf9f5] font-medium hover:bg-[#33302b] active:bg-[#0e0d0c] shadow-xs border border-[#1c1b19]',
  secondary:
    'bg-[#8c6d46] text-[#fbf9f5] font-medium hover:bg-[#735836] active:bg-[#5b452a] shadow-xs border border-[#8c6d46]',
  outline:
    'bg-[#fbf9f5] text-[#1c1b19] border border-[#cfc5b3] hover:bg-[#ebe4d8] hover:border-[#b9ac96] shadow-2xs',
  ghost:
    'bg-transparent text-[#544f46] hover:bg-[#ebe4d8]/80 hover:text-[#1c1b19] border border-transparent',
  danger:
    'bg-[#8b2f24] text-[#fbf9f5] hover:bg-[#71251c] active:bg-[#591c15] shadow-xs border border-transparent',
};

const SIZE_CLASSES = {
  sm: 'h-9 px-3.5 text-xs gap-1.5 rounded-lg',
  md: 'h-10 px-4 text-sm gap-2 rounded-lg',
  lg: 'h-11 px-5 text-sm gap-2 rounded-xl',
};

/**
 * Reusable button component with consistent SaaS styling, loading state, and icon support.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  className,
  ...props
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-150 ease-out cursor-pointer',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b19]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3efe7]',
        'disabled:opacity-50 disabled:pointer-events-none',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {loading ? (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      ) : LeftIcon ? (
        <LeftIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : null}

      {children && <span>{children}</span>}

      {!loading && RightIcon && (
        <RightIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
    </button>
  );
}
