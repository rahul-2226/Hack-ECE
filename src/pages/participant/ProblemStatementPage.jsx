import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileText,
  ListChecks,
  Lock,
  MousePointerClick,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { DashboardProvider, useDashboard, useEventData } from '../../context';
import { MinimalExamHeader } from '../../components/exam/MinimalExamHeader';
import {
  FinalConfirmationModal,
  FirstConfirmationModal,
} from '../../components/problem-statements';
import { Badge, Button } from '../../components/ui';
import { cn } from '../../utilities/cn';

const DIFFICULTY_BADGE = {
  Beginner: 'cyan',
  Intermediate: 'primary',
  Advanced: 'warning',
};

function ProblemStatementContent() {
  const navigate = useNavigate();
  const { problemStatements } = useEventData();
  const { team, selectedProblemStatement, lockProblemStatement } =
    useDashboard();

  // Right-side statement stays hidden until the participant clicks a PS in the left navbar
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

      // Keep modal briefly on success state, then close so user sees locked state & Next button clearly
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
    <div className="flex min-h-screen flex-col bg-transparent text-[#1c1b19] lg:h-screen lg:overflow-hidden">
      <MinimalExamHeader />

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* LEFT NAVBAR — All Problem Statements Open & Selectable */}
        <aside
          aria-label="Problem Statements Navigation"
          className="flex w-full shrink-0 flex-col border-b border-[#dfd7c8] bg-[#fbf9f5] lg:w-[320px] lg:border-b-0 lg:border-r xl:w-[350px]"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-[#dfd7c8] bg-[#efe9de]/65 px-5 py-3.5">
            <div>
              <h2 className="font-display text-sm font-bold tracking-tight text-[#1c1b19]">
                Problem Statements
              </h2>
              <p className="text-[11px] text-[#6f695e]">
                Select any PS to view details
              </p>
            </div>
            <Badge variant="neutral">{problemStatements.length}</Badge>
          </div>

          <nav
            aria-label="Problem statements list"
            className="flex-1 divide-y divide-[#e6dfd1] overflow-y-auto"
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
                    'group flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors cursor-pointer',
                    isActive
                      ? 'border-l-[3px] border-l-[#1c1b19] bg-[#efe9de]'
                      : 'border-l-[3px] border-l-transparent bg-transparent hover:bg-[#efe9de]/45'
                  )}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={cn(
                          'rounded px-1.5 py-0.5 font-mono text-[10px] font-bold',
                          isActive
                            ? 'bg-[#1c1b19] text-[#fbf9f5]'
                            : 'bg-[#efe9de] text-[#1c1b19]'
                        )}
                      >
                        {ps.id}
                      </span>
                      {isSelected && (
                        <Badge
                          variant="success"
                          dot
                          className="px-1.5 py-0 text-[10px]"
                        >
                          Selected
                        </Badge>
                      )}
                    </div>

                    <p className="truncate text-sm font-semibold text-[#1c1b19]">
                      {ps.title}
                    </p>

                    <p className="text-[11px] text-[#6f695e]">
                      {ps.category} • {ps.difficulty}
                    </p>
                  </div>

                  <ChevronRight
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform',
                      isActive
                        ? 'translate-x-0.5 text-[#1c1b19]'
                        : 'text-[#8c8577] group-hover:text-[#1c1b19]'
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          {/* Next Panel Button in Left Navbar after PS is confirmed */}
          {isTeamLocked && (
            <div className="shrink-0 border-t border-[#dfd7c8] bg-[#efe9de]/60 p-4">
              <div className="mb-2.5 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#2f4f3b]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Confirmed: {selectedProblemStatement.psId}
                </span>
              </div>
              <Button
                variant="primary"
                size="md"
                fullWidth
                rightIcon={ArrowRight}
                onClick={() => navigate('/team/exam')}
              >
                Next: Exam Workspace
              </Button>
            </div>
          )}
        </aside>

        {/* RIGHT PANEL — Statement Content (visible ONLY after clicking a PS) */}
        <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto px-5 py-6 sm:px-8 lg:px-10">
          {!activePs ? (
            <div className="liquid-glass flex flex-1 flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d5cbb9] bg-[#efe9de] text-[#1c1b19]">
                <MousePointerClick className="h-6 w-6" aria-hidden="true" />
              </span>
              <h1 className="mt-4 font-display text-xl font-bold text-[#1c1b19]">
                Select a Problem Statement
              </h1>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#6f695e]">
                Choose any Problem Statement from the left menu to read its full
                description, requirements, expected solution, and evaluation
                criteria.
              </p>
              {isTeamLocked && (
                <Button
                  variant="primary"
                  size="md"
                  rightIcon={ArrowRight}
                  className="mt-6"
                  onClick={() => navigate('/team/exam')}
                >
                  Proceed to Exam Workspace
                </Button>
              )}
            </div>
          ) : (
            <article
              aria-label={`${activePs.id} full problem statement`}
              className="liquid-glass-strong flex w-full flex-col overflow-hidden rounded-2xl"
            >
              {/* Statement Header */}
              <div className="border-b border-[#dfd7c8] bg-[#efe9de]/55 px-6 py-5 sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#1c1b19] px-2.5 py-1 font-mono text-xs font-bold text-[#fbf9f5]">
                      {activePs.id}
                    </span>
                    <Badge variant="neutral">{activePs.category}</Badge>
                    <Badge
                      variant={
                        DIFFICULTY_BADGE[activePs.difficulty] || 'neutral'
                      }
                    >
                      {activePs.difficulty}
                    </Badge>
                  </div>

                  {isActiveSelectedByTeam && (
                    <Badge variant="success" dot>
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Selected &amp; Locked
                    </Badge>
                  )}
                </div>

                <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#1c1b19] sm:text-3xl">
                  {activePs.title}
                </h1>
              </div>

              {/* Statement Body */}
              <div className="space-y-6 px-6 py-6 sm:px-8">
                <section>
                  <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8c6d46]">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    Problem Description
                  </h2>
                  <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-[#4a463f]">
                    {activePs.fullDescription || activePs.shortDescription}
                  </p>
                </section>

                {activePs.expectedSolution && (
                  <section className="border-t border-[#e6dfd1] pt-5">
                    <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8c6d46]">
                      <Target className="h-4 w-4" aria-hidden="true" />
                      Expected Solution
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4a463f]">
                      {activePs.expectedSolution}
                    </p>
                  </section>
                )}

                {Array.isArray(activePs.technicalRequirements) &&
                  activePs.technicalRequirements.length > 0 && (
                    <section className="border-t border-[#e6dfd1] pt-5">
                      <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8c6d46]">
                        <ListChecks className="h-4 w-4" aria-hidden="true" />
                        Technical Requirements
                      </h2>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {activePs.technicalRequirements.map((req, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 rounded-xl border border-[#e6dfd1] bg-[#efe9de]/45 px-3.5 py-2.5 text-xs leading-relaxed text-[#4a463f]"
                          >
                            <span className="mt-0.5 font-mono text-[10px] font-bold text-[#1c1b19]">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                {Array.isArray(activePs.evaluationCriteria) &&
                  activePs.evaluationCriteria.length > 0 && (
                    <section className="border-t border-[#e6dfd1] pt-5">
                      <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8c6d46]">
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                        Evaluation Criteria
                      </h2>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {activePs.evaluationCriteria.map((item, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-[#e6dfd1] bg-[#fbf9f5] px-3.5 py-2.5 text-xs text-[#4a463f]"
                          >
                            {typeof item === 'string'
                              ? item
                              : `${item.label || item.name || 'Criterion'}${
                                  item.weight ? ` — ${item.weight}` : ''
                                }`}
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
              </div>

              {/* Sticky Bottom Confirmation Action Bar */}
              <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-4 border-t border-[#dfd7c8] bg-[#efe9de]/95 px-6 py-4 backdrop-blur-md sm:px-8">
                <div className="flex items-center gap-2 text-xs text-[#544f46]">
                  {isTeamLocked ? (
                    <>
                      <Lock
                        className="h-4 w-4 text-[#2f4f3b]"
                        aria-hidden="true"
                      />
                      <span>
                        Confirmed{' '}
                        <strong className="font-mono text-[#1c1b19]">
                          {selectedProblemStatement.psId}
                        </strong>{' '}
                        for{' '}
                        <strong className="font-mono text-[#1c1b19]">
                          {team.teamId}
                        </strong>
                        . Selection is locked.
                      </span>
                    </>
                  ) : (
                    <span>
                      Click confirm to lock{' '}
                      <strong className="font-mono text-[#1c1b19]">
                        {activePs.id}
                      </strong>{' '}
                      for team{' '}
                      <strong className="font-mono text-[#1c1b19]">
                        {team.teamId}
                      </strong>
                      .
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {isTeamLocked ? (
                    <Button
                      variant="primary"
                      size="md"
                      rightIcon={ArrowRight}
                      onClick={() => navigate('/team/exam')}
                    >
                      Proceed to Exam Workspace
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      size="md"
                      leftIcon={CheckCircle2}
                      onClick={() => handleStartSelection(activePs)}
                    >
                      Confirm &amp; Lock {activePs.id}
                    </Button>
                  )}
                </div>
              </div>
            </article>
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
