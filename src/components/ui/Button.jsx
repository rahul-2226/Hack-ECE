import React from 'react';
import { cn } from '../../utilities/cn';

const VARIANT_CLASSES = {
  primary:
    'bg-gradient-to-b from-[#257BFF] to-[#0D63F3] text-white font-semibold hover:brightness-110 active:translate-y-[0.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(4,24,82,0.3)] border border-[#0B53C6]/50',
  primaryCyan:
    'bg-gradient-to-b from-[#257BFF] to-[#0D63F3] text-white font-semibold hover:brightness-110 active:translate-y-[0.5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(4,24,82,0.3)] border border-[#0B53C6]/50',
  secondary:
    'bg-[#0F172A] text-white font-medium hover:bg-[#1E293B] active:bg-[#020617] shadow-xs border border-[#0F172A]',
  outline:
    'bg-white text-[#0F172A] border border-slate-300 hover:bg-[#F1F5FB] hover:border-[#146EF5]/50 shadow-2xs',
  ghost:
    'bg-transparent text-[#475569] hover:bg-[#E9EFF8] hover:text-[#0F172A] border border-transparent',
  danger:
    'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-xs border border-transparent',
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
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146EF5]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#E9EFF8]',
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
