import React from 'react';
import { ExternalLink, Link2 } from 'lucide-react';
import { Input } from '../ui';
import { isValidHttpUrl } from '../../utils/submissionUtils';

/**
 * URL input field with inline format validation and new-tab verification link.
 */
export function URLInput({
  field,
  value,
  onChange,
  error,
  disabled = false,
}) {
  const canPreviewLink = Boolean(value?.trim()) && isValidHttpUrl(value);

  return (
    <div className="space-y-1.5">
      <Input
        id={`url-field-${field.id}`}
        label={field.label}
        type="url"
        placeholder={field.placeholder}
        leftIcon={Link2}
        value={value}
        onChange={(e) => onChange(field.id, e.target.value)}
        error={error}
        helperText={field.helperText}
        required={field.required}
        disabled={disabled}
        rightElement={
          canPreviewLink ? (
            <a
              href={value.trim()}
              target="_blank"
              rel="noopener noreferrer"
              title="Open and verify URL in new tab"
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-[#f0f7ff] px-2 py-1 text-[11px] font-medium text-[#0e61ba] transition-colors hover:border-[#0e61ba]/40 hover:bg-blue-50"
            >
              <span>Test</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : null
        }
      />
    </div>
  );
}
