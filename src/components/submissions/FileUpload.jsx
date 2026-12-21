import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { Badge, Button } from '../ui';
import { formatFileSize, validateSelectedFiles } from '../../utils/submissionUtils';
import { cn } from '../../utilities/cn';

/**
 * Frontend drag-and-drop and browse file selector with extension, size, and count validation.
 * Selected File objects remain strictly in React memory for demonstration purposes.
 */
export function FileUpload({
  config,
  files,
  onChange,
  error,
  disabled = false,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [localErrors, setLocalErrors] = useState([]);

  if (!config?.enabled) return null;

  const processFiles = (fileList) => {
    if (disabled) return;
    const candidates = Array.from(fileList || []);
    if (candidates.length === 0) return;

    const { validFiles, errors } = validateSelectedFiles(
      candidates,
      config,
      files.length
    );

    setLocalErrors(errors);
    if (validFiles.length > 0) {
      onChange([...files, ...validFiles]);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    processFiles(event.dataTransfer.files);
  };

  const handleFileInput = (event) => {
    processFiles(event.target.files);
    event.target.value = '';
  };

  const handleRemove = (indexToRemove) => {
    setLocalErrors([]);
    onChange(files.filter((_, index) => index !== indexToRemove));
  };

  const combinedErrors = [
    ...(error ? [error] : []),
    ...localErrors,
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="block text-sm font-medium text-[#04182e]">
          {config.label}
          {config.required && (
            <span className="ml-1 text-red-500" aria-hidden="true">
              *
            </span>
          )}
        </label>
        <span className="text-xs text-slate-500">
          Max {config.maxFiles} file(s) • {config.maxFileSizeMb} MB each
        </span>
      </div>

      {config.helperText && (
        <p className="text-xs text-slate-600">{config.helperText}</p>
      )}

      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          'rounded-2xl border-2 border-dashed p-6 text-center transition-colors duration-150',
          disabled
            ? 'cursor-not-allowed border-slate-200 bg-slate-50 opacity-60'
            : isDragging
            ? 'border-[#0e61ba] bg-blue-50/70'
            : error || localErrors.length > 0
            ? 'border-red-300 bg-red-50/30'
            : 'border-slate-300 bg-[#f0f7ff] hover:border-[#0e61ba]/60 hover:bg-blue-50/30'
        )}
      >
        <input
          ref={inputRef}
          type="file"
          multiple={config.maxFiles > 1}
          accept={config.allowedExtensions.join(',')}
          onChange={handleFileInput}
          disabled={disabled}
          className="hidden"
          aria-label={config.label}
        />

        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0e61ba] shadow-2xs border border-slate-200/80">
          <UploadCloud className="h-5 w-5" aria-hidden="true" />
        </span>

        <p className="mt-3 text-sm font-medium text-[#04182e]">
          Drag and drop files here, or browse from your device
        </p>
        <p className="mt-1 font-mono text-xs text-slate-500">
          Accepted formats: {config.allowedExtensions.join(', ')}
        </p>

        <div className="mt-4">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled || files.length >= config.maxFiles}
            onClick={() => inputRef.current?.click()}
          >
            Browse Files
          </Button>
        </div>
      </div>

      {/* Validation Messages */}
      {combinedErrors.length > 0 && (
        <div
          role="alert"
          className="animate-error-in space-y-1 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
        >
          {combinedErrors.map((msg) => (
            <p key={msg} className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{msg}</span>
            </p>
          ))}
        </div>
      )}

      {/* Selected Files List */}
      {files.length > 0 && (
        <ul className="space-y-2" aria-label="Selected files">
          {files.map((file, idx) => (
            <li
              key={`${file.name}-${file.size}-${idx}`}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-2xs"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#0e61ba]">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#04182e]">
                    {file.name}
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono">{formatFileSize(file.size)}</span>
                    <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Staged in browser memory
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="neutral">
                  {file.name.split('.').pop()?.toUpperCase() || 'FILE'}
                </Badge>
                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  disabled={disabled}
                  aria-label={`Remove ${file.name}`}
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:pointer-events-none cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="text-[11px] text-slate-500">
        Demo notice: Files are held in browser component state only and are not
        uploaded to an external server or stored permanently.
      </p>
    </div>
  );
}
