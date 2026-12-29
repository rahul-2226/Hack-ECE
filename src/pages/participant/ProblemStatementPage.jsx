import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Cpu,
  Lock,
  X,
} from 'lucide-react';
import { DashboardProvider, useDashboard, useEventData } from '../../context';
import { MinimalExamHeader } from '../../components/exam/MinimalExamHeader';
import {
  FinalConfirmationModal,
  FirstConfirmationModal,
} from '../../components/problem-statements';
import { cn } from '../../utilities/cn';

function ProblemStatementContent() {
  const navigate = useNavigate();
  const { problemStatements } = useEventData();
  const { team, selectedProblemStatement, lockProblemStatement } =
    useDashboard();

  // Full statement modal opens when a participant clicks any PS card
  const [activePsId, setActivePsId] = useState(null);

  const [candidatePs, setCandidatePs] = useState(null);
  const [confirmStage, setConfirmStage] = useState(0); // 0 = closed, 1 = first, 2 = final
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLockSuccess, setIsLockSuccess] = useState(false);
  const [lockError, setLockError] = useState('');

  const redirectTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        window.clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  // Close the statement modal on Escape when confirmation dialogs are not open
  useEffect(() => {
    if (!activePsId || confirmStage !== 0) return;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActivePsId(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePsId, confirmStage]);

  const activePs = useMemo(() => {
    if (!activePsId) return null;
    return problemStatements.find((ps) => ps.id === activePsId) || null;
  }, [activePsId, problemStatements]);

  const isTeamLocked = Boolean(selectedProblemStatement);
  const isActiveSelectedByTeam =
    Boolean(activePs) && selectedProblemStatement?.psId === activePs.id;

  const handleStartSelection = (ps) => {
    if (selectedProblemStatement) return;
    setLockError('');
    setIsLockSuccess(false);
    setCandidatePs(ps);
    setConfirmStage(1);
  };

  const handleCancelFirstConfirm = () => {
    setConfirmStage(0);
    setCandidatePs(null);
    setLockError('');
  };

  const handleProceedToFinal = () => {
    setLockError('');
    setConfirmStage(2);
  };

  const handleGoBackToFirst = () => {
    setLockError('');
    setConfirmStage(1);
  };

  const handleConfirmAndLock = async () => {
    if (!candidatePs || isSubmitting) return;

    setLockError('');
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 450));
      lockProblemStatement(candidatePs);
      setActivePsId(candidatePs.id);
      setIsLockSuccess(true);

      redirectTimerRef.current = window.setTimeout(() => {
        setConfirmStage(0);
        setCandidatePs(null);
        setIsLockSuccess(false);
      }, 900);
    } catch (error) {
      setLockError(
        error instanceof Error
          ? error.message
          : 'Unable to lock Problem Statement.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="flex min-h-screen flex-col text-[#0F172A]"
      style={{
        background:
          'linear-gradient(180deg, #F6F8FC 0%, #EBF1F9 55%, #E0E9F5 100%)',
      }}
    >
      <MinimalExamHeader />

      {/* Slim Stage Header Strip */}
      <div
        className="border-b border-white/10 text-white"
        style={{
          background:
            'radial-gradient(120% 180% at 12% 0%, #1346A8 0%, #0A2050 55%, #050E26 100%)',
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#56E0E8]">
                Stage 3 of 5
              </span>
              <span className="text-white/25">•</span>
              <span className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-100">
                {problemStatements.length} Challenges
              </span>
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
              Problem Statements
            </h1>
            <p className="mt-0.5 text-sm text-sky-100/70">
              Click any card to inspect the full statement, technical requirements, and lock your team&apos;s selection.
            </p>
          </div>

          {isTeamLocked && (
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1.5 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/35">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  Locked:{' '}
                  <strong className="font-mono text-white">
                    {selectedProblemStatement.psId}
                  </strong>
                </span>
              </span>

              <button
                type="button"
                onClick={() => navigate('/team/exam')}
                style={{
                  backgroundImage:
                    'linear-gradient(180deg, #257BFF 0%, #0D63F3 100%)',
                  boxShadow:
                    'inset 0 1px 0 rgba(255,255,255,0.35), 0 8px 18px -8px rgba(13,99,243,0.65)',
                }}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold text-white transition-[filter] hover:brightness-110 cursor-pointer"
              >
                <span>Next: Exam Workspace</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Responsive Card Grid */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-8 sm:py-10">
        <div
          role="list"
          aria-label="Available problem statements"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {problemStatements.map((ps) => {
            const isSelected = selectedProblemStatement?.psId === ps.id;
            const preview = ps.shortDescription || ps.fullDescription || '';

            return (
              <button
                key={ps.id}
                type="button"
                role="listitem"
                onClick={() => setActivePsId(ps.id)}
                className={cn(
                  'group flex h-full flex-col justify-between rounded-2xl border bg-white p-6 text-left shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(13,99,243,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146EF5] cursor-pointer',
                  isSelected
                    ? 'border-emerald-400/90 ring-1 ring-emerald-200'
                    : 'border-slate-200/90 hover:border-[#257BFF]/60'
                )}
              >
                <div>
                  {/* Top Meta Row */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold tracking-wide text-[#146EF5]">
                      {ps.id}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                        Selected
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h2 className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-[#0F172A] transition-colors group-hover:text-[#0D63F3]">
                    {ps.title}
                  </h2>

                  {/* Category */}
                  <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    {ps.category}
                  </p>

                  {/* Compact Description Preview */}
                  {preview && (
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#475569]">
                      {preview}
                    </p>
                  )}
                </div>

                {/* Footer Cue */}
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold">
                  <span className="text-[#0D63F3] group-hover:underline">
                    View Full Statement
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-[#146EF5] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </main>

      {/* Full Statement Modal Window */}
      {activePs && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ps-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050E26]/65 p-4 backdrop-blur-[3px] sm:p-6"
          onClick={() => {
            if (confirmStage === 0) setActivePsId(null);
          }}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_70px_-16px_rgba(5,14,38,0.45)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <header className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 bg-[#F8FAFC] px-6 py-5 sm:px-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="font-mono font-bold uppercase tracking-wider text-[#146EF5]">
                    {activePs.id}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="font-medium text-[#475569]">
                    {activePs.category}
                  </span>
                  {isActiveSelectedByTeam && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                      <CheckCircle2 className="h-3 w-3" />
                      Selected &amp; Locked
                    </span>
                  )}
                </div>

                <h2
                  id="ps-modal-title"
                  className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-[#0F172A] sm:text-2xl"
                >
                  {activePs.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActivePsId(null)}
                aria-label="Close problem statement window"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            {/* Scrollable Full Statement Body */}
            <div className="flex-1 space-y-8 overflow-y-auto px-6 py-7 sm:px-8">
              {/* Description */}
              <section className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
                  01 • Problem Description
                </h3>
                <p className="whitespace-pre-line text-[15px] leading-relaxed text-[#334155]">
                  {activePs.fullDescription || activePs.shortDescription}
                </p>
              </section>

              {/* Expected Solution */}
              {activePs.expectedSolution && (
                <section className="space-y-2.5 border-t border-slate-200 pt-7">
                  <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
                    02 • Expected Solution
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#334155]">
                    {activePs.expectedSolution}
                  </p>
                </section>
              )}

              {/* Technical Requirements */}
              {Array.isArray(activePs.technicalRequirements) &&
                activePs.technicalRequirements.length > 0 && (
                  <section className="space-y-3.5 border-t border-slate-200 pt-7">
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
                      03 • Technical Requirements
                    </h3>
                    <ol className="space-y-3 text-sm leading-relaxed text-[#334155]">
                      {activePs.technicalRequirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="mt-0.5 font-mono text-xs font-bold text-[#146EF5]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

              {/* Evaluation Criteria */}
              {Array.isArray(activePs.evaluationCriteria) &&
                activePs.evaluationCriteria.length > 0 && (
                  <section className="space-y-3.5 border-t border-slate-200 pt-7">
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
                      04 • Evaluation Criteria
                    </h3>
                    <ul className="divide-y divide-slate-200 border-y border-slate-200 text-sm text-[#334155]">
                      {activePs.evaluationCriteria.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-3 py-3">
                          <Cpu
                            className="h-3.5 w-3.5 shrink-0 text-[#146EF5]"
                            aria-hidden="true"
                          />
                          <span>
                            {typeof item === 'string'
                              ? item
                              : `${item.label || item.name || 'Criterion'}${
                                  item.weight ? ` — ${item.weight}` : ''
                                }`}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
            </div>

            {/* Modal Footer Actions */}
            <footer className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-[#F8FAFC] px-6 py-4 sm:px-8">
              <div className="flex items-center gap-2 text-sm text-[#475569]">
                {isActiveSelectedByTeam ? (
                  <>
                    <Lock
                      className="h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>
                      Locked{' '}
                      <strong className="font-mono text-[#0F172A]">
                        {selectedProblemStatement.psId}
                      </strong>{' '}
                      for{' '}
                      <strong className="font-mono text-[#0F172A]">
                        {team.teamId}
                      </strong>
                      . Only an admin can unlock this to give another chance.
                    </span>
                  </>
                ) : !isTeamLocked ? (
                  <span>
                    Select{' '}
                    <strong className="font-mono text-[#0F172A]">
                      {activePs.id}
                    </strong>{' '}
                    for team{' '}
                    <strong className="font-mono text-[#0F172A]">
                      {team.teamId}
                    </strong>{' '}
                    (double confirmation required).
                  </span>
                ) : null}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setActivePsId(null)}
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-[#334155] transition-colors hover:bg-slate-100 cursor-pointer"
                >
                  Close
                </button>

                {isActiveSelectedByTeam ? (
                  <span className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 text-sm font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Selected</span>
                  </span>
                ) : !isTeamLocked ? (
                  <button
                    type="button"
                    onClick={() => handleStartSelection(activePs)}
                    style={{
                      backgroundImage:
                        'linear-gradient(180deg, #257BFF 0%, #0D63F3 100%)',
                      boxShadow:
                        'inset 0 1px 0 rgba(255,255,255,0.35), 0 8px 18px -8px rgba(13,99,243,0.55)',
                    }}
                    className="inline-flex h-10 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white transition-[filter] hover:brightness-110 cursor-pointer"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Confirm &amp; Lock {activePs.id}</span>
                  </button>
                ) : null}
              </div>
            </footer>
          </div>
        </div>
      )}

      <FirstConfirmationModal
        ps={candidatePs}
        isOpen={confirmStage === 1}
        onCancel={handleCancelFirstConfirm}
        onContinue={handleProceedToFinal}
      />

      <FinalConfirmationModal
        ps={candidatePs}
        teamId={team.teamId}
        isOpen={confirmStage === 2}
        isSubmitting={isSubmitting}
        isSuccess={isLockSuccess}
        error={lockError}
        onGoBack={handleGoBackToFirst}
        onConfirmLock={handleConfirmAndLock}
      />
    </div>
  );
}

/**
 * Problem Statement Selection page mounted at /team/problem-statements.
 */
export function ProblemStatementPage() {
  return (
    <DashboardProvider>
      <ProblemStatementContent />
    </DashboardProvider>
  );
}
