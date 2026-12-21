import React, { useId } from 'react';
import { cn } from '../../utilities/cn';

/**
 * Multiline submission text area with live character counter and min/max validation.
 */
export function TextSubmission({
  config,
  value,
  onChange,
  error,
  disabled = false,
}) {
  const textareaId = useId();
  if (!config?.enabled) return null;

  const length = (value || '').length;
  const maxLength = config.maxLength || 1500;
  const minLength = config.minLength || 0;

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor={textareaId}
          className="block text-sm font-medium text-[#04182e]"
        >
          {config.label}
          {config.required && (
            <span className="ml-1 text-red-500" aria-hidden="true">
              *
            </span>
          )}
        </label>

        <span
          className={cn(
            'font-mono text-xs',
            length > maxLength
              ? 'font-semibold text-red-600'
              : minLength > 0 && length > 0 && length < minLength
              ? 'text-amber-600'
              : 'text-slate-500'
          )}
        >
          {length} / {maxLength} chars
        </span>
      </div>

      <textarea
        id={textareaId}
        rows={5}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={config.placeholder}
        disabled={disabled}
        maxLength={maxLength + 100}
        aria-invalid={Boolean(error)}
        className={cn(
          'w-full rounded-xl border bg-white p-3.5 text-sm text-[#04182e] placeholder:text-slate-400',
          'transition-colors duration-150 focus:outline-none focus:ring-2',
          'disabled:cursor-not-allowed disabled:bg-[#f0f7ff] disabled:text-slate-500',
          error
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
            : 'border-slate-200 hover:border-slate-300 focus:border-[#0e61ba] focus:ring-[#0e61ba]/20'
        )}
      />

      {error ? (
        <p className="animate-error-in text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : (
        <p className="text-xs text-slate-500">
          {minLength > 0
            ? `Minimum ${minLength} characters required (max ${maxLength}).`
            : `Optional summary up to ${maxLength} characters.`}
        </p>
      )}
    </div>
  );
}
