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
  const useExternalOnly = round?.embedMode === 'external_only';
  const isExternalExam = Boolean(round?.isExternalExam || round?.number === 1);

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
          {hasUrl && isActive && (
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

          {hasUrl && isActive && (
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

          {!isExternalExam && isActive && (
            <Link to={`/team/rounds/${round.number}/submit`}>
              <Button variant="primary" size="sm" leftIcon={Send} className="h-7 px-2.5 text-[11px]">
                {round.submission ? 'View / Resubmit' : `Submit Round ${round.number}`}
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

        {isActive && hasUrl && (
          <>
            {useExternalOnly || iframeState === 'blocked' ? (
              <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                <AlertTriangle className="h-8 w-8 text-amber-600" />
                <h2 className="mt-3 font-display text-base font-bold text-[#04182e]">
                  {useExternalOnly
                    ? 'External Examination Website'
                    : 'Iframe Embedding Blocked by External Website'}
                </h2>
                <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-600">
                  {useExternalOnly
                    ? 'This round is configured for external browser tab launch.'
                    : 'This external site enforces X-Frame-Options or Content-Security-Policy restrictions that block embedding. Open it in a new browser tab while keeping your Problem Statement visible here.'}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  <a
                    href={round.activityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="primaryCyan" size="md" rightIcon={ExternalLink}>
                      Open Exam Website in New Tab
                    </Button>
                  </a>
                  {!useExternalOnly && (
                    <Button
                      variant="outline"
                      size="md"
                      leftIcon={RefreshCw}
                      onClick={() => setIframeAttempt((n) => n + 1)}
                    >
                      Retry Embed
                    </Button>
                  )}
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
