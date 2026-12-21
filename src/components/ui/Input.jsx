import React, { useId } from 'react';
import { cn } from '../../utilities/cn';

/**
 * Accessible form input with label, helper text, error feedback, and icon slots.
 */
export const Input = React.forwardRef(function Input(
  {
    label,
    id,
    type = 'text',
    error,
    helperText,
    leftIcon: LeftIcon,
    rightElement,
    required = false,
    className,
    containerClassName,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;

  const describedBy = error ? errorId : helperText ? helperId : undefined;

  return (
    <div className={cn('w-full space-y-1.5', containerClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-[#04182e]"
        >
          {label}
          {required && (
            <span className="ml-1 text-red-500" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div className="relative flex items-center">
        {LeftIcon && (
          <LeftIcon
            className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
        )}

        <input
          ref={ref}
          id={inputId}
          type={type}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={cn(
            'w-full h-10 rounded-lg border bg-[#fdfcfa] px-3.5 text-sm text-[#1c1b19] placeholder:text-[#8c8577]',
            'transition-colors duration-150',
            'focus:outline-none focus:ring-2 focus:ring-[#1c1b19]/15 focus:border-[#1c1b19] focus:bg-white',
            'disabled:bg-[#efe9de] disabled:text-[#7c7568] disabled:cursor-not-allowed',
            error
              ? 'border-[#9b3d30] focus:border-[#9b3d30] focus:ring-[#9b3d30]/15'
              : 'border-[#d5cbb9] hover:border-[#b9ac96]',
            LeftIcon && 'pl-9',
            rightElement && 'pr-10',
            className
          )}
          {...props}
        />

        {rightElement && (
          <div className="absolute right-2.5 flex items-center">
            {rightElement}
          </div>
        )}
      </div>

      {error ? (
        <p
          id={errorId}
          className="animate-error-in text-xs font-medium text-red-600"
          role="alert"
        >
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-xs text-slate-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );
});
