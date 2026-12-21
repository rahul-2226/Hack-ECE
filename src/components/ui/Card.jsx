import React from 'react';
import { cn } from '../../utilities/cn';

const SURFACE_STYLES = {
  default: 'liquid-glass',
  muted: 'liquid-glass-subtle border',
  elevated: 'liquid-glass-strong',
};

/**
 * Clean container card using the Liquid Glass surface system.
 */
export function Card({
  children,
  surface = 'default',
  interactive = false,
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        'rounded-2xl transition-all duration-200',
        SURFACE_STYLES[surface] || SURFACE_STYLES.default,
        interactive && 'liquid-glass-interactive hover:-translate-y-0.5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className, ...props }) {
  return (
    <div className={cn('px-6 pt-6 pb-3', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className, ...props }) {
  return (
    <h3
      className={cn('text-base font-semibold text-[#04182e] leading-snug', className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ children, className, ...props }) {
  return (
    <p className={cn('mt-1 text-sm text-slate-600 leading-relaxed', className)} {...props}>
      {children}
    </p>
  );
}

export function CardContent({ children, className, ...props }) {
  return (
    <div className={cn('px-6 py-4', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className, ...props }) {
  return (
    <div
      className={cn(
        'px-6 py-4 border-t border-white/60 bg-white/35 rounded-b-2xl flex items-center justify-between gap-3',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
