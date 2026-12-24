import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Lock,
  MousePointerClick,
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

  // Right-side statement stays hidden until the participant clicks a PS in the left rail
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
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A] lg:h-screen lg:overflow-hidden">
      <MinimalExamHeader />

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* LEFT — Deep Sapphire Problem Statement Rail */}
        <aside
          aria-label="Problem Statements Navigation"
          className="relative flex w-full shrink-0 flex-col overflow-hidden text-white lg:w-[340px] xl:w-[380px]"
          style={{
            background:
              'radial-gradient(120% 90% at 15% 8%, #1346A8 0%, #0A2050 50%, #050E26 100%)',
          }}
        >
          <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-6 py-4">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#56E0E8]">
                Stage 3 of 5
              </p>
              <h2 className="mt-0.5 font-display text-base font-bold tracking-tight text-white">
                Problem Statements
              </h2>
            </div>
            <span className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-100">
              {problemStatements.length}
            </span>
          </div>

          <nav
            aria-label="Problem statements list"
            className="flex-1 divide-y divide-white/[0.07] overflow-y-auto"
          >
            {problemStatements.map((ps) => {
              const isActive = activePsId === ps.id;
              const isSelected = selectedProblemStatement?.psId === ps.id;

              return (
                <button
                  key={ps.id}
                  type="button"
                  onClick={() => setActivePsId(ps.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'group flex w-full items-center justify-between gap-3 border-l-[3px] px-6 py-4 text-left transition-colors cursor-pointer',
                    isActive
                      ? 'border-l-[#56E0E8] bg-white/[0.11]'
                      : 'border-l-transparent bg-transparent hover:bg-white/[0.05]'
                  )}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          'font-mono text-[11px] font-bold tracking-wide',
                          isActive ? 'text-[#56E0E8]' : 'text-sky-200/80'
                        )}
                      >
                        {ps.id}
                      </span>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                          <Check className="h-2.5 w-2.5" strokeWidth={3} />
                          Selected
                        </span>
                      )}
                    </div>

                    <p className="truncate text-sm font-semibold text-white">
                      {ps.title}
                    </p>

                    <p className="text-[11px] text-sky-100/55">
                      {ps.category} • {ps.difficulty}
                    </p>
                  </div>

                  <ChevronRight
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform',
                      isActive
                        ? 'translate-x-0.5 text-[#56E0E8]'
                        : 'text-sky-200/40 group-hover:text-white'
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          {/* Bottom Next Panel Action After Locking */}
          {isTeamLocked && (
            <div className="shrink-0 border-t border-white/10 bg-[#050E26]/70 p-5 backdrop-blur-sm">
              <div className="mb-3 flex items-center gap-2 text-xs text-emerald-300">
                <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="font-medium">
                  Confirmed:{' '}
                  <strong className="font-mono text-white">
                    {selectedProblemStatement.psId}
                  </strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => navigate('/team/exam')}
                style={{
                  backgroundImage: 'linear-gradient(180deg, #257BFF 0%, #0D63F3 100%)',
                  boxShadow:
                    'inset 0 1px 0 rgba(255,255,255,0.35), 0 8px 18px -8px rgba(13,99,243,0.65)',
                }}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-white transition-[filter] hover:brightness-110 cursor-pointer"
              >
                <span>Next: Exam Workspace</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </aside>

        {/* RIGHT — Crisp Open White Statement Pane */}
        <main className="flex min-h-0 min-w-0 flex-1 flex-col bg-white">
          {!activePs ? (
            <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#146EF5]">
                <MousePointerClick className="h-6 w-6" aria-hidden="true" />
              </span>
              <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                Select a Problem Statement
              </h1>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#64748B]">
                Choose any Problem Statement from the left rail to read the full
                challenge brief, technical requirements, and evaluation criteria.
              </p>
              {isTeamLocked && (
                <button
                  type="button"
                  onClick={() => navigate('/team/exam')}
                  style={{
                    backgroundImage: 'linear-gradient(180deg, #257BFF 0%, #0D63F3 100%)',
                  }}
                  className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl px-6 text-sm font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
                >
                  <span>Proceed to Exam Workspace</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-7 py-10 sm:px-12 lg:px-16 lg:py-12">
                <article
                  aria-label={`${activePs.id} full problem statement`}
                  className="mx-auto max-w-3xl space-y-10"
                >
                  {/* Header */}
                  <header className="border-b border-slate-200 pb-8">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="font-mono font-bold uppercase tracking-wider text-[#146EF5]">
                        {activePs.id}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="font-medium text-[#475569]">
                        {activePs.category}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="font-medium text-[#475569]">
                        {activePs.difficulty}
                      </span>
                      {isActiveSelectedByTeam && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                          <CheckCircle2 className="h-3 w-3" />
                          Selected &amp; Locked
                        </span>
                      )}
                    </div>

                    <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-[34px]">
                      {activePs.title}
                    </h1>
                  </header>

                  {/* Description */}
                  <section className="space-y-3">
                    <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
                      01 • Problem Description
                    </h2>
                    <p className="whitespace-pre-line text-[15px] leading-relaxed text-[#334155]">
                      {activePs.fullDescription || activePs.shortDescription}
                    </p>
                  </section>

                  {/* Expected Solution */}
                  {activePs.expectedSolution && (
                    <section className="space-y-3 border-t border-slate-200 pt-8">
                      <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
                        02 • Expected Solution
                      </h2>
                      <p className="text-[15px] leading-relaxed text-[#334155]">
                        {activePs.expectedSolution}
                      </p>
                    </section>
                  )}

                  {/* Technical Requirements */}
                  {Array.isArray(activePs.technicalRequirements) &&
                    activePs.technicalRequirements.length > 0 && (
                      <section className="space-y-4 border-t border-slate-200 pt-8">
                        <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
                          03 • Technical Requirements
                        </h2>
                        <ol className="space-y-3 text-sm leading-relaxed text-[#334155]">
                          {activePs.technicalRequirements.map((req, idx) => (
                            <li key={idx} className="flex items-start gap-3.5">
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
                      <section className="space-y-4 border-t border-slate-200 pt-8">
                        <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
                          04 • Evaluation Criteria
                        </h2>
                        <ul className="divide-y divide-slate-200 border-y border-slate-200 text-sm text-[#334155]">
                          {activePs.evaluationCriteria.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-3 py-3">
                              <Cpu className="h-3.5 w-3.5 shrink-0 text-[#146EF5]" aria-hidden="true" />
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
                </article>
              </div>

              {/* Sticky Bottom Confirmation Bar */}
              <footer className="shrink-0 border-t border-slate-200 bg-[#F8FAFC] px-7 py-4 sm:px-12 lg:px-16">
                <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-sm text-[#475569]">
                    {isTeamLocked ? (
                      <>
                        <Lock className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                        <span>
                          Confirmed{' '}
                          <strong className="font-mono text-[#0F172A]">
                            {selectedProblemStatement.psId}
                          </strong>{' '}
                          for{' '}
                          <strong className="font-mono text-[#0F172A]">
                            {team.teamId}
                          </strong>
                          .
                        </span>
                      </>
                    ) : (
                      <span>
                        Lock{' '}
                        <strong className="font-mono text-[#0F172A]">
                          {activePs.id}
                        </strong>{' '}
                        for team{' '}
                        <strong className="font-mono text-[#0F172A]">
                          {team.teamId}
                        </strong>
                        .
                      </span>
                    )}
                  </div>

                  {isTeamLocked ? (
                    <button
                      type="button"
                      onClick={() => navigate('/team/exam')}
                      style={{
                        backgroundImage:
                          'linear-gradient(180deg, #257BFF 0%, #0D63F3 100%)',
                        boxShadow:
                          'inset 0 1px 0 rgba(255,255,255,0.35), 0 8px 18px -8px rgba(13,99,243,0.55)',
                      }}
                      className="inline-flex h-11 items-center gap-2 rounded-xl px-6 text-sm font-semibold text-white transition-[filter] hover:brightness-110 cursor-pointer"
                    >
                      <span>Proceed to Exam Workspace</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleStartSelection(activePs)}
                      style={{
                        backgroundImage:
                          'linear-gradient(180deg, #257BFF 0%, #0D63F3 100%)',
                        boxShadow:
                          'inset 0 1px 0 rgba(255,255,255,0.35), 0 8px 18px -8px rgba(13,99,243,0.55)',
                      }}
                      className="inline-flex h-11 items-center gap-2 rounded-xl px-6 text-sm font-semibold text-white transition-[filter] hover:brightness-110 cursor-pointer"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Confirm &amp; Lock {activePs.id}</span>
                    </button>
                  )}
                </div>
              </footer>
            </>
          )}
        </main>
      </div>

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
