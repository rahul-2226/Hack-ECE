import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileCode2,
  FileText,
  Image as ImageIcon,
  Lock,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import { Button, Modal } from '../ui';
import { useDashboard, useEventData } from '../../context';
import { cn } from '../../utilities/cn';
import {
  formatCountdownDuration,
  formatScheduleTime,
} from '../../utilities/dateFormat';
import {
  formatFileSize,
  getFileExtension,
  getOrCreateSessionPreviewUrl,
  getSessionPreviewUrlByKey,
  readFileAsDataUrl,
  validateSelectedFiles,
} from '../../utils/submissionUtils';

const UPLOAD_CONFIG = {
  allowedExtensions: ['.pdf', '.zip', '.png', '.jpg', '.jpeg', '.v', '.sv', '.txt', '.csv'],
  maxFileSizeMb: 10,
  maxFiles: 5,
};

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);
const TEXT_EXTENSIONS = new Set(['.txt', '.csv', '.v', '.sv', '.md', '.json']);

function getFileIcon(extension) {
  if (IMAGE_EXTENSIONS.has(extension)) return ImageIcon;
  if (TEXT_EXTENSIONS.has(extension)) return FileCode2;
  return FileText;
}

function resolvePreviewUrl(item) {
  if (!item) return null;
  if (item.file) {
    return getOrCreateSessionPreviewUrl(`${item.file.name}::${item.file.size}`, item.file);
  }
  return item.previewUrl || getSessionPreviewUrlByKey(item.sessionPreviewKey) || null;
}

/**
 * Right-side Examination Round Workspace Panel (~65% width on desktop).
 * - Shows clear step-by-step instructions for Round 1, Round 2, and Round 3.
 * - Provides a direct external link to CompCarta EDA Cloud (no broken iframe).
 * - Provides inline file upload with a View preview option before submitting.
 * - Locks into Read-Only mode after submission (view-only; only admin can unlock).
 */
export function ExamViewerPanel({ round, allRounds, transitionNotice }) {
  const { recordTeamSubmission } = useEventData();
  const { team, selectedProblemStatement } = useDashboard();

  const fileInputRef = useRef(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [notes, setNotes] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadErrors, setUploadErrors] = useState([]);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [previewItem, setPreviewItem] = useState(null);
  const [previewTextContent, setPreviewTextContent] = useState('');

  // Clear staged selection when switching rounds
  useEffect(() => {
    setSelectedFiles([]);
    setNotes('');
    setUploadErrors([]);
    setConfirmOpen(false);
    setPreviewItem(null);
  }, [round?.id]);

  // Load text preview content when previewing text/HDL files
  useEffect(() => {
    let cancelled = false;
    setPreviewTextContent('');
    if (!previewItem) return;

    const ext = (previewItem.extension || getFileExtension(previewItem.name)).toLowerCase();
    if (!TEXT_EXTENSIONS.has(ext)) return;

    const url = resolvePreviewUrl(previewItem);
    if (previewItem.file) {
      previewItem.file
        .text()
        .then((txt) => {
          if (!cancelled) setPreviewTextContent(txt.slice(0, 20000));
        })
        .catch(() => {
          if (!cancelled) setPreviewTextContent('Unable to read file preview.');
        });
    } else if (url) {
      fetch(url)
        .then((r) => r.text())
        .then((txt) => {
          if (!cancelled) setPreviewTextContent(txt.slice(0, 20000));
        })
        .catch(() => {
          if (!cancelled) setPreviewTextContent('Unable to read file preview.');
        });
    }

    return () => {
      cancelled = true;
    };
  }, [previewItem]);

  const previewUrl = useMemo(() => resolvePreviewUrl(previewItem), [previewItem]);

  if (!round) return null;

  const hasUrl = Boolean(round.activityUrl?.trim());
  const isActive = round.windowState === 'ACTIVE';
  const isTimeCompleted = round.windowState === 'TIME_COMPLETED';
  const isLockedOrUpcoming =
    round.windowState === 'LOCKED' ||
    round.windowState === 'UPCOMING' ||
    round.windowState === 'DISABLED';
  const submission = round.submission || null;
  const isSubmittedLocked = Boolean(submission);
  const uploadedFiles = submission?.deliverables?.files || [];

  const nextWaitingRound = allRounds.find(
    (r) => r.windowState === 'UPCOMING' || r.windowState === 'LOCKED'
  );

  const handleAddFiles = (fileList) => {
    const incoming = Array.from(fileList || []);
    if (incoming.length === 0) return;

    const { validFiles, errors } = validateSelectedFiles(
      incoming,
      UPLOAD_CONFIG,
      selectedFiles.length
    );

    setUploadErrors(errors);

    if (validFiles.length > 0) {
      // Pre-register session object URLs so View works instantly
      validFiles.forEach((f) => getOrCreateSessionPreviewUrl(`${f.name}::${f.size}`, f));
      setSelectedFiles((prev) => {
        const existingKeys = new Set(prev.map((f) => `${f.name}::${f.size}`));
        const deduped = validFiles.filter((f) => !existingKeys.has(`${f.name}::${f.size}`));
        return [...prev, ...deduped];
      });
    }
  };

  const handleRemoveFile = (index) => {
    setSelectedFiles((prev) => prev.filter((_, idx) => idx !== index));
    setUploadErrors([]);
  };

  const handleOpenConfirm = () => {
    if (selectedFiles.length === 0) {
      setUploadErrors(['Please select at least one file before uploading.']);
      return;
    }
    setUploadErrors([]);
    setConfirmOpen(true);
  };

  const handleFinalUploadSubmit = async () => {
    if (isSubmitting || selectedFiles.length === 0) return;
    setIsSubmitting(true);

    try {
      const filePreviewMap = {};
      for (const f of selectedFiles) {
        const key = `${f.name}::${f.size}`;
        getOrCreateSessionPreviewUrl(key, f);
        const dataUrl = await readFileAsDataUrl(f);
        if (dataUrl) {
          filePreviewMap[key] = dataUrl;
        }
      }

      recordTeamSubmission({
        teamId: team?.teamId,
        problemStatementId: selectedProblemStatement?.psId || 'Not Selected',
        round,
        files: selectedFiles,
        filePreviewMap,
        urls: {},
        description: notes.trim(),
        isResubmission: false,
      });

      setSelectedFiles([]);
      setNotes('');
      setConfirmOpen(false);
    } catch (err) {
      setUploadErrors([
        err instanceof Error ? err.message : 'Unable to save submission.',
      ]);
      setConfirmOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderPreviewBody = () => {
    if (!previewItem) return null;
    const ext = (previewItem.extension || getFileExtension(previewItem.name)).toLowerCase();

    if (!previewUrl) {
      return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
          <FileText className="h-9 w-9 text-slate-400" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-[#0F172A]">
            Preview not persisted for large file
          </p>
          <p className="mt-1 max-w-sm text-xs text-slate-500">
            This frontend demo stores inline previews up to 1.5 MB across page refreshes. Larger files remain viewable during the active session.
          </p>
        </div>
      );
    }

    if (IMAGE_EXTENSIONS.has(ext)) {
      return (
        <div className="flex max-h-[65vh] items-center justify-center overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-3">
          <img
            src={previewUrl}
            alt={previewItem.name}
            className="max-h-[60vh] max-w-full rounded-lg object-contain"
          />
        </div>
      );
    }

    if (ext === '.pdf') {
      return (
        <iframe
          src={previewUrl}
          title={previewItem.name}
          className="h-[65vh] w-full rounded-xl border border-slate-200 bg-white"
        />
      );
    }

    if (TEXT_EXTENSIONS.has(ext)) {
      return (
        <pre className="max-h-[65vh] overflow-auto rounded-xl border border-slate-200 bg-[#0F172A] p-4 font-mono text-xs leading-relaxed text-slate-100">
          {previewTextContent || 'Loading file content...'}
        </pre>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-6 py-12 text-center">
        <FileText className="h-10 w-10 text-[#146EF5]" aria-hidden="true" />
        <p className="mt-3 text-sm font-bold text-[#0F172A]">{previewItem.name}</p>
        <p className="mt-1 text-xs text-slate-500">
          {previewItem.formattedSize || formatFileSize(previewItem.size || previewItem.file?.size || 0)} • Binary/archive files cannot be rendered inline.
        </p>
        <a
          href={previewUrl}
          download={previewItem.name}
          className="mt-4 inline-flex h-9 items-center gap-2 rounded-lg bg-[#0D63F3] px-4 text-xs font-semibold text-white hover:brightness-110"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          Download File
        </a>
      </div>
    );
  };

  return (
    <section
      aria-label="Round Instructions and File Submission"
      className="liquid-glass flex h-full min-h-[520px] flex-col overflow-hidden rounded-2xl"
    >
      {/* Slim Utility Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-[#F8FAFC] px-4 py-2.5 text-xs">
        <div className="flex min-w-0 items-center gap-2">
          <span className="rounded bg-[#0A2050] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#56E0E8]">
            ROUND {round.number}
          </span>
          <span className="truncate font-semibold text-[#0F172A]">
            {round.title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {isSubmittedLocked && (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Submitted • Read-Only
            </span>
          )}
          {isActive && (
            <span className="font-mono text-[11px] font-semibold text-[#146EF5]">
              Ends {formatScheduleTime(round.endsAt)}
            </span>
          )}
        </div>
      </div>

      {transitionNotice && (
        <div className="shrink-0 border-b border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-medium text-cyan-900">
          {transitionNotice}
        </div>
      )}

      {/* Main Scrollable Body */}
      <div className="flex-1 overflow-y-auto bg-white p-5 sm:p-6">
        {isLockedOrUpcoming && (
          <div className="flex h-full flex-col items-center justify-center py-14 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-3 font-display text-lg font-bold text-[#0F172A]">
              Round {round.number} is {round.status}
            </h2>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-500">
              {round.windowState === 'DISABLED'
                ? 'This round is currently disabled by the organizer.'
                : `Round ${round.number} unlocks only after the previous round's scheduled end time passes and Round ${round.number}'s start time arrives.`}
            </p>
          </div>
        )}

        {isTimeCompleted && !isSubmittedLocked && (
          <div className="flex h-full flex-col items-center justify-center py-14 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <Clock className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-3 font-display text-lg font-bold text-[#0F172A]">
              Round {round.number} — Time Completed
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Scheduled end time ({formatScheduleTime(round.endsAt)}) has passed. No file was uploaded for this round.
            </p>
            {nextWaitingRound && (
              <p className="mt-4 rounded-lg border border-blue-200 bg-blue-50/70 px-3.5 py-2 font-mono text-xs font-semibold text-[#0e61ba]">
                Round {nextWaitingRound.number} {nextWaitingRound.countdownLabel}:{' '}
                {formatCountdownDuration(nextWaitingRound.remainingMs).formatted}
              </p>
            )}
          </div>
        )}

        {(isActive || isSubmittedLocked) && (
          <div className="mx-auto max-w-3xl space-y-6">
            {/* 1. What You Should Do in This Round */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
                  What You Should Do — Round {round.number}
                </h2>
                {isTimeCompleted && (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    Window Ended
                  </span>
                )}
              </div>

              <p className="text-sm leading-relaxed text-[#334155]">
                {round.detailedDescription || round.shortDescription}
              </p>

              {Array.isArray(round.instructions) && round.instructions.length > 0 && (
                <ol className="space-y-2 pt-1">
                  {round.instructions.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3.5 py-2.5 text-xs leading-relaxed text-[#334155]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0D63F3] font-mono text-[10px] font-bold text-white">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              )}
            </section>

            {/* 2. External Tool Link (CompCarta EDA Cloud) */}
            {hasUrl && (
              <section className="flex flex-col justify-between gap-4 rounded-2xl border border-blue-200/80 bg-gradient-to-r from-[#EFF6FF] to-[#F8FAFC] p-4 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#146EF5]">
                    {round.platformLabel || 'External Platform Link'}
                  </p>
                  <p className="mt-0.5 truncate text-xs font-medium text-[#475569]">
                    {round.activityUrl}
                  </p>
                </div>

                <a
                  href={round.activityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0"
                >
                  <Button variant="primary" size="sm" rightIcon={ExternalLink}>
                    Open {round.platformLabel || 'Platform'}
                  </Button>
                </a>
              </section>
            )}

            {/* 3. File Upload OR Read-Only Submitted File View */}
            <section className="space-y-4 border-t border-slate-200 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
                  {isSubmittedLocked
                    ? 'Uploaded File (Read-Only)'
                    : `Upload Round ${round.number} File`}
                </h2>
                {!isSubmittedLocked && (
                  <span className="text-[11px] text-slate-500">
                    PDF, ZIP, PNG, JPG, Verilog, TXT, CSV • Max {UPLOAD_CONFIG.maxFileSizeMb} MB
                  </span>
                )}
              </div>

              {isSubmittedLocked ? (
                <div className="space-y-4">
                  {/* Locked Read-Only Banner */}
                  <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-xs text-emerald-950">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="font-bold text-emerald-900">
                        Uploaded Successfully — Locked to View Only
                      </p>
                      <p className="leading-relaxed text-emerald-800/90">
                        Submission ID:{' '}
                        <strong className="font-mono">{submission.submissionId}</strong>
                        {' • '}
                        Recorded:{' '}
                        <strong className="font-mono">
                          {submission.demoTimestampLabel || submission.formattedTimestamp || '—'}
                        </strong>
                      </p>
                      <p className="text-[11px] text-emerald-800/80">
                        Your team cannot upload or submit again for Round {round.number}. Only an admin can unlock this round to give access.
                      </p>
                    </div>
                  </div>

                  {/* Submitted Files (View Only) */}
                  {uploadedFiles.length > 0 ? (
                    <ul className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
                      {uploadedFiles.map((file, idx) => {
                        const Icon = getFileIcon(file.extension || getFileExtension(file.name));
                        return (
                          <li
                            key={`${file.name}-${idx}`}
                            className="flex items-center justify-between gap-3 px-4 py-3"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#146EF5]">
                                <Icon className="h-4 w-4" aria-hidden="true" />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-[#0F172A]">
                                  {file.name}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  {file.formattedSize || formatFileSize(file.size)} • Read-Only
                                </p>
                              </div>
                            </div>

                            <Button
                              variant="outline"
                              size="sm"
                              leftIcon={Eye}
                              onClick={() => setPreviewItem(file)}
                            >
                              View File
                            </Button>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
                      This round was recorded without file attachments.
                    </div>
                  )}

                  {submission?.deliverables?.description && (
                    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs">
                      <p className="font-semibold uppercase tracking-wider text-slate-500">
                        Submitted Notes
                      </p>
                      <p className="mt-1 whitespace-pre-line text-[#334155]">
                        {submission.deliverables.description}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Dropzone */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      handleAddFiles(e.dataTransfer.files);
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className={cn(
                      'flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors',
                      isDragging
                        ? 'border-[#146EF5] bg-[#EFF6FF]'
                        : 'border-slate-300 bg-[#F8FAFC] hover:border-[#257BFF] hover:bg-[#F0F6FF]'
                    )}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept={UPLOAD_CONFIG.allowedExtensions.join(',')}
                      className="hidden"
                      onChange={(e) => {
                        handleAddFiles(e.target.files);
                        e.target.value = '';
                      }}
                    />
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#146EF5] shadow-xs ring-1 ring-slate-200">
                      <UploadCloud className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-3 text-sm font-semibold text-[#0F172A]">
                      Click to choose file(s) or drag &amp; drop here
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Up to {UPLOAD_CONFIG.maxFiles} files • Max {UPLOAD_CONFIG.maxFileSizeMb} MB each
                    </p>
                  </div>

                  {/* Validation Errors */}
                  {uploadErrors.length > 0 && (
                    <div
                      role="alert"
                      className="space-y-1 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
                    >
                      {uploadErrors.map((err, idx) => (
                        <p key={idx} className="flex items-start gap-2">
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>{err}</span>
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Selected Files List with View & Remove */}
                  {selectedFiles.length > 0 && (
                    <ul className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
                      {selectedFiles.map((file, idx) => {
                        const ext = getFileExtension(file.name);
                        const Icon = getFileIcon(ext);
                        return (
                          <li
                            key={`${file.name}-${file.size}-${idx}`}
                            className="flex items-center justify-between gap-3 px-4 py-3"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#146EF5]">
                                <Icon className="h-4 w-4" aria-hidden="true" />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-[#0F172A]">
                                  {file.name}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  {formatFileSize(file.size)} • Ready to upload
                                </p>
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                leftIcon={Eye}
                                onClick={() =>
                                  setPreviewItem({
                                    file,
                                    name: file.name,
                                    size: file.size,
                                    formattedSize: formatFileSize(file.size),
                                    extension: ext,
                                  })
                                }
                              >
                                View
                              </Button>
                              <button
                                type="button"
                                onClick={() => handleRemoveFile(idx)}
                                aria-label={`Remove ${file.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {/* Optional Notes */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor={`round-${round.number}-notes`}
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Notes / Summary (Optional)
                    </label>
                    <textarea
                      id={`round-${round.number}-notes`}
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add a brief summary of your schematic, simulation, or prototype files..."
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-[#146EF5] focus:outline-none focus:ring-2 focus:ring-[#146EF5]/20"
                    />
                  </div>

                  {/* Upload & Submit Button */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-[11px] text-slate-500">
                      Once uploaded, you can only view the file—only an admin can allow resubmission.
                    </p>
                    <Button
                      variant="primary"
                      size="md"
                      leftIcon={UploadCloud}
                      disabled={selectedFiles.length === 0}
                      onClick={handleOpenConfirm}
                    >
                      Upload &amp; Submit Round {round.number}
                    </Button>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}
      </div>

      {/* File Preview Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewItem.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050E26]/70 p-4 backdrop-blur-[2px]"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-[#F8FAFC] px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#0F172A]">
                  {previewItem.name}
                </p>
                <p className="text-[11px] text-slate-500">
                  {previewItem.formattedSize || formatFileSize(previewItem.size || 0)}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {previewUrl && (
                  <a
                    href={previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-[#334155] hover:bg-slate-100"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Open
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close preview"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </header>
            <div className="flex-1 overflow-auto p-5">{renderPreviewBody()}</div>
          </div>
        </div>
      )}

      {/* Upload Confirmation Modal */}
      <Modal
        isOpen={confirmOpen}
        onClose={() => !isSubmitting && setConfirmOpen(false)}
        title={`Confirm Round ${round.number} Upload`}
        size="md"
        footer={
          <>
            <Button
              variant="outline"
              disabled={isSubmitting}
              onClick={() => setConfirmOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              leftIcon={Lock}
              loading={isSubmitting}
              onClick={handleFinalUploadSubmit}
            >
              {isSubmitting ? 'Uploading...' : 'Confirm & Lock Submission'}
            </Button>
          </>
        }
      >
        <div className="space-y-4 text-sm text-[#334155]">
          <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-950">
            After uploading, your team will only be able to <strong>view</strong>{' '}
            the submitted file(s) and <strong>cannot submit again</strong>. Only an
            admin can unlock Round {round.number} to give access.
          </div>

          <div className="space-y-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs">
            <p className="font-semibold text-[#0F172A]">
              Files to upload ({selectedFiles.length}):
            </p>
            <ul className="space-y-1">
              {selectedFiles.map((f, i) => (
                <li key={i} className="flex items-center justify-between gap-2">
                  <span className="truncate font-medium">{f.name}</span>
                  <span className="shrink-0 font-mono text-slate-500">
                    {formatFileSize(f.size)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Modal>
    </section>
  );
}
