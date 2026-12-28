import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Clock,
  ExternalLink,
  Loader2,
  Lock,
  LogIn,
  Maximize2,
  Minimize2,
  RefreshCw,
  Send,
} from 'lucide-react';
import { Button } from '../ui';
import { cn } from '../../utilities/cn';
import { formatCountdownDuration, formatScheduleTime } from '../../utilities/dateFormat';

/**
 * Right-side Examination Website Viewer (~65% width on desktop).
 * Embeds the active round's external website via iframe when allowed,
 * provides an explicit external-tab fallback if embedding is blocked,
 * or shows internal submission controls when no external URL is configured.
 */
export function ExamViewerPanel({ round, allRounds, transitionNotice }) {
  const [iframeState, setIframeState] = useState('loading'); // 'loading' | 'loaded' | 'blocked'
  const [iframeAttempt, setIframeAttempt] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen]);

  const toggleFullscreen = async () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      try {
        if (panelRef.current?.requestFullscreen) {
          await panelRef.current.requestFullscreen();
        }
      } catch {
        // Fallback CSS full-viewport mode remains active.
      }
    } else {
      setIsFullscreen(false);
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        }
      } catch {
        // Already exited.
      }
    }
  };

  const hasUrl = Boolean(round?.activityUrl?.trim());
  const isActive = round?.windowState === 'ACTIVE';
  const isTimeCompleted = round?.windowState === 'TIME_COMPLETED';
  const isLockedOrUpcoming =
    round?.windowState === 'LOCKED' ||
    round?.windowState === 'UPCOMING' ||
    round?.windowState === 'DISABLED';
  const isExternalExam = Boolean(round?.isExternalExam || round?.number === 1);
  const isSubmittedLocked = Boolean(round?.submission);
  const useExternalOnly =
    round?.embedMode === 'external_only' ||
    isExternalExam ||
    Boolean(round?.activityUrl?.toLowerCase().includes('compcarta.com'));

  useEffect(() => {
    if (!round?.id || !hasUrl || !isActive || useExternalOnly) {
      setIframeState('idle');
      return;
    }
    setIframeState('loading');
  }, [round?.id, round?.activityUrl, hasUrl, isActive, useExternalOnly, iframeAttempt]);

  if (!round) return null;

  const nextWaitingRound = allRounds.find(
    (r) => r.windowState === 'UPCOMING' || r.windowState === 'LOCKED'
  );

  return (
    <section
      ref={panelRef}
      aria-label="Examination Website Viewer"
      className={cn(
        'liquid-glass flex flex-col overflow-hidden',
        isFullscreen
          ? 'fixed inset-0 z-50 h-screen w-screen rounded-none border-0 bg-[#fbf9f5]'
          : 'h-full min-h-[520px] rounded-2xl'
      )}
    >
      {/* Slim Utility Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#dfd7c8] bg-[#efe9de]/75 px-3.5 py-2 text-xs">
        <div className="flex min-w-0 items-center gap-2">
          <span className="font-mono text-[11px] font-bold text-[#1c1b19]">
            ROUND {round.number}
          </span>
          <span className="truncate font-semibold text-[#1c1b19]">
            {round.title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {isSubmittedLocked && (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Read-Only
            </span>
          )}

          {hasUrl && isActive && !isSubmittedLocked && (
            <a
              href={round.activityUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open directly in a browser tab (never blocked by popup blockers)"
            >
              <Button
                variant="outline"
                size="sm"
                leftIcon={LogIn}
                className="h-7 px-2.5 text-[11px]"
              >
                Open EDA Cloud
              </Button>
            </a>
          )}

          {hasUrl && isActive && !isSubmittedLocked && (
            <Button
              variant="outline"
              size="sm"
              leftIcon={isFullscreen ? Minimize2 : Maximize2}
              onClick={toggleFullscreen}
              className="h-7 px-2.5 text-[11px]"
            >
              {isFullscreen ? 'Exit Full Screen' : 'Full Screen'}
            </Button>
          )}

          {isActive && (
            <Link
              to={
                isSubmittedLocked
                  ? `/team/rounds/${round.number}/submit/success`
                  : `/team/rounds/${round.number}/submit`
              }
            >
              <Button
                variant={isSubmittedLocked ? 'outline' : 'primary'}
                size="sm"
                leftIcon={isSubmittedLocked ? Lock : Send}
                className="h-7 px-2.5 text-[11px]"
              >
                {isSubmittedLocked
                  ? 'View Receipt'
                  : `Submit Round ${round.number}`}
              </Button>
            </Link>
          )}
        </div>
      </div>

      {transitionNotice && (
        <div className="shrink-0 border-b border-cyan-200 bg-cyan-50 px-3.5 py-1.5 text-[11px] font-medium text-cyan-900">
          {transitionNotice}
        </div>
      )}

      {/* Main Viewer Area */}
      <div className="relative flex-1 overflow-hidden bg-white">
        {isTimeCompleted && (
          <div className="flex h-full flex-col items-center justify-center p-8 text-center">
            <Clock className="h-8 w-8 text-red-600" />
            <h2 className="mt-3 font-display text-base font-bold text-[#04182e]">
              Round {round.number} — Time Completed
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Scheduled end time ({formatScheduleTime(round.endsAt)}) has passed.
            </p>
            {nextWaitingRound && (
              <p className="mt-3 rounded-lg border border-blue-200 bg-blue-50/50 px-3.5 py-2 font-mono text-xs font-semibold text-[#0e61ba]">
                Round {nextWaitingRound.number} {nextWaitingRound.countdownLabel}:{' '}
                {formatCountdownDuration(nextWaitingRound.remainingMs).formatted}
              </p>
            )}
          </div>
        )}

        {isLockedOrUpcoming && (
          <div className="flex h-full flex-col items-center justify-center p-8 text-center">
            <Lock className="h-8 w-8 text-slate-400" />
            <h2 className="mt-3 font-display text-base font-bold text-[#04182e]">
              Round {round.number} is {round.status}
            </h2>
            <p className="mt-1 max-w-md text-xs text-slate-600">
              {round.windowState === 'DISABLED'
                ? 'This round is currently disabled by the organizer.'
                : `Round ${round.number} unlocks only after the previous round's end time passes and Round ${round.number}'s start time arrives.`}
            </p>
          </div>
        )}

        {isActive && isSubmittedLocked && (
          <div className="flex h-full flex-col items-center justify-center px-6 py-12 text-center sm:px-10">
            <div className="max-w-lg space-y-5">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-700">
                <Lock className="h-6 w-6" aria-hidden="true" />
              </div>

              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700">
                  Submitted • Read-Only Mode
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                  Round {round.number} Locked After Submission
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Your submission has been recorded and editing controls for this
                  round are locked in the portal.
                </p>
              </div>

              <div className="grid gap-3 border-y border-slate-200 py-4 text-left text-xs sm:grid-cols-2">
                <div>
                  <p className="font-semibold uppercase tracking-wider text-[#64748B]">
                    Submission ID
                  </p>
                  <p className="mt-0.5 font-mono font-bold text-[#0F172A]">
                    {round.submission?.submissionId || '—'}
                  </p>
                </div>
                <div>
                  <p className="font-semibold uppercase tracking-wider text-[#64748B]">
                    Recorded Timestamp
                  </p>
                  <p className="mt-0.5 font-mono font-bold text-[#0F172A]">
                    {round.submission?.formattedTimestamp || '—'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link to={`/team/rounds/${round.number}/submit/success`}>
                  <Button variant="primary" size="md">
                    View Submission Receipt
                  </Button>
                </Link>
                <Link to="/team/submissions">
                  <Button variant="outline" size="md">
                    Submission History
                  </Button>
                </Link>
              </div>

              {hasUrl && (
                <p className="text-[11px] leading-relaxed text-[#64748B]">
                  Note: Portal editing is locked here. Locking the external{' '}
                  <strong>{round.platformLabel || 'EDA Cloud'}</strong> workspace
                  itself into read-only mode requires server-side API integration
                  from the external provider.
                </p>
              )}
            </div>
          </div>
        )}

        {isActive && !isSubmittedLocked && hasUrl && (
          <>
            {useExternalOnly || iframeState === 'blocked' ? (
              <div className="flex h-full flex-col items-center justify-center px-6 py-12 text-center sm:px-10">
                <div className="max-w-lg space-y-6">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-b from-[#257BFF] to-[#0D63F3] text-white shadow-md">
                    <ExternalLink className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#146EF5]">
                      {round.platformLabel || `Round ${round.number} Platform`}
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                      {round.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      Launch {round.platformLabel || 'the examination platform'} in its own browser tab so your login session and cookies stay signed in smoothly. Keep this tab open for your Problem Statement and countdown timer.
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-6 border-y border-slate-200 py-4 text-left text-xs">
                    <div>
                      <p className="font-semibold uppercase tracking-wider text-[#64748B]">
                        Ends At
                      </p>
                      <p className="mt-0.5 font-mono font-bold text-[#0F172A]">
                        {formatScheduleTime(round.endsAt)}
                      </p>
                    </div>
                    <span className="h-8 w-px bg-slate-200" aria-hidden="true" />
                    <div>
                      <p className="font-semibold uppercase tracking-wider text-[#64748B]">
                        Time Remaining
                      </p>
                      <p className="mt-0.5 font-mono font-bold tabular-nums text-[#146EF5]">
                        {formatCountdownDuration(round.remainingMs).formatted}
                      </p>
                    </div>
                  </div>

                  {Array.isArray(round.instructions) && round.instructions.length > 0 && (
                    <ul className="space-y-2 text-left text-xs leading-relaxed text-[#475569]">
                      {round.instructions.map((inst, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-0.5 font-mono text-[11px] font-bold text-[#146EF5]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{inst}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <a
                      href={round.activityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="primary" size="lg" rightIcon={ExternalLink}>
                        Launch {round.platformLabel || 'Exam Website'}
                      </Button>
                    </a>
                    {!useExternalOnly && (
                      <Button
                        variant="outline"
                        size="lg"
                        leftIcon={RefreshCw}
                        onClick={() => setIframeAttempt((n) => n + 1)}
                      >
                        Retry Embed
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative h-full w-full">
                {iframeState === 'loading' && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/95 p-6 text-center">
                    <Loader2 className="h-7 w-7 animate-spin text-[#0e61ba]" />
                    <p className="mt-2.5 text-xs font-semibold text-[#04182e]">
                      Loading {round.activityUrl}...
                    </p>
                  </div>
                )}

                <iframe
                  key={`${round.id}-${iframeAttempt}`}
                  src={round.activityUrl}
                  title={round.title}
                  onLoad={() => setIframeState('loaded')}
                  onError={() => setIframeState('blocked')}
                  className="h-full min-h-[520px] w-full border-0 bg-white"
                  sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
                />
              </div>
            )}
          </>
        )}

        {isActive && !hasUrl && (
          <div className="h-full overflow-y-auto p-6 space-y-4 text-xs">
            <h2 className="font-display text-base font-bold text-[#04182e]">
              {round.title}
            </h2>
            <p className="leading-relaxed text-slate-700">
              {round.detailedDescription || round.shortDescription}
            </p>
            {round.instructions?.length > 0 && (
              <ol className="space-y-2 pt-1">
                {round.instructions.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-[#f0f7ff] p-3"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0e61ba] font-mono text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="pt-0.5 text-slate-700">{step}</span>
                  </li>
                ))}
              </ol>
            )}
            <div className="pt-2">
              <Link to={`/team/rounds/${round.number}/submit`}>
                <Button variant="primary" size="md" leftIcon={Send}>
                  {round.submission
                    ? `View / Resubmit Round ${round.number}`
                    : `Open Round ${round.number} Submission`}
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
