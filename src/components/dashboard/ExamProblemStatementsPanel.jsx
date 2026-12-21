import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Compass,
  Lock,
  Search,
  Target,
} from 'lucide-react';
import { Badge, Button, Input } from '../ui';
import {
  FinalConfirmationModal,
  FirstConfirmationModal,
} from '../problem-statements';
import { useDashboard, useEventData } from '../../context';
import { PS_CATEGORIES } from '../../data/mockProblemStatements';
import { getPsWindowStatus } from '../../utils/selectionUtils';
import {
  formatCountdownDuration,
  formatScheduleTime,
} from '../../utilities/dateFormat';
import { cn } from '../../utilities/cn';

const AVAILABILITY_BADGE = {
  OPEN: 'success',
  UPCOMING: 'neutral',
  CLOSED: 'danger',
  DISABLED: 'warning',
};

const DIFFICULTY_BADGE = {
  Beginner: 'cyan',
  Intermediate: 'primary',
  Advanced: 'warning',
};

/**
 * EAMCET / LeetCode-inspired Left Panel for Problem Statement browsing,
 * question-palette navigation, inline detail inspection, and two-step locking.
 */
export function ExamProblemStatementsPanel() {
  const { problemStatements } = useEventData();
  const { now, team, selectedProblemStatement, lockProblemStatement } =
    useDashboard();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [activePsId, setActivePsId] = useState(null);

  const [candidatePs, setCandidatePs] = useState(null);
  const [confirmStage, setConfirmStage] = useState(0); // 0 = none, 1 = review, 2 = final
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLockSuccess, setIsLockSuccess] = useState(false);
  const [lockError, setLockError] = useState('');

  const enrichedList = useMemo(() => {
    return problemStatements.map((ps) => ({
      ps,
      windowStatus: getPsWindowStatus(ps, now),
    }));
  }, [problemStatements, now]);

  const filteredList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedList.filter(({ ps }) => {
      if (q) {
        const hit =
          ps.id.toLowerCase().includes(q) ||
          ps.title.toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (categoryFilter !== 'ALL' && ps.category !== categoryFilter) {
        return false;
      }
      return true;
    });
  }, [enrichedList, searchQuery, categoryFilter]);

  const activeEntry = activePsId
    ? enrichedList.find((item) => item.ps.id === activePsId) || null
    : null;

  const isTeamLocked = Boolean(selectedProblemStatement);

  const handleOpenConfirm = (ps) => {
    if (isTeamLocked) return;
    if (getPsWindowStatus(ps, Date.now()).state !== 'OPEN') return;
    setLockError('');
    setIsLockSuccess(false);
    setCandidatePs(ps);
    setConfirmStage(1);
  };

  const handleConfirmLock = async () => {
    if (!candidatePs || isSubmitting) return;
    setLockError('');

    if (getPsWindowStatus(candidatePs, Date.now()).state !== 'OPEN') {
      setLockError('The selection window for this Problem Statement has closed.');
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 350));
      lockProblemStatement(candidatePs);
      setIsLockSuccess(true);
      window.setTimeout(() => {
        setConfirmStage(0);
        setCandidatePs(null);
        setIsLockSuccess(false);
      }, 900);
    } catch (err) {
      setLockError(err instanceof Error ? err.message : 'Unable to lock PS.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      aria-label="Problem Statements Panel"
      className="flex flex-col rounded-2xl liquid-glass lg:h-[calc(100vh-140px)] lg:min-h-[600px]"
    >
      {/* Panel Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#f0f7ff] px-4 py-3 rounded-t-2xl">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[#0e61ba]" aria-hidden="true" />
          <h2 className="font-display text-sm font-bold uppercase tracking-wide text-[#04182e]">
            Problem Statements
          </h2>
          <Badge variant="neutral">{problemStatements.length}</Badge>
        </div>

        {selectedProblemStatement ? (
          <Badge variant="success" dot>
            <Lock className="h-3 w-3" aria-hidden="true" />
            Locked: {selectedProblemStatement.psId}
          </Badge>
        ) : (
          <Badge variant="warning" dot>
            Select 1 PS
          </Badge>
        )}
      </div>

      {/* EAMCET-style Question Palette Strip */}
      <div className="border-b border-slate-100 bg-white px-4 py-2.5">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            PS Palette
          </span>
          {activeEntry && (
            <button
              type="button"
              onClick={() => setActivePsId(null)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0e61ba] hover:underline cursor-pointer"
            >
              <ArrowLeft className="h-3 w-3" />
              All Problem Statements
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {enrichedList.map(({ ps, windowStatus }, idx) => {
            const isSelected = selectedProblemStatement?.psId === ps.id;
            const isActive = activePsId === ps.id;
            const shortCode = `PS-${String(idx + 1).padStart(2, '0')}`;
            return (
              <button
                key={ps.id}
                type="button"
                onClick={() => setActivePsId(ps.id)}
                title={`${ps.id}: ${ps.title}`}
                className={cn(
                  'rounded-md border px-2 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer',
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : isActive
                    ? 'border-[#0e61ba] bg-[#0e61ba] text-white'
                    : windowStatus.state === 'OPEN'
                    ? 'border-blue-200 bg-blue-50/60 text-[#0e61ba] hover:bg-blue-100/70'
                    : 'border-slate-200 bg-[#f0f7ff] text-slate-500 hover:bg-slate-100'
                )}
              >
                {shortCode}
              </button>
            );
          })}
        </div>
      </div>

      {/* Locked Banner */}
      {selectedProblemStatement && (
        <div className="border-b border-emerald-200 bg-emerald-50/60 px-4 py-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              Locked PS: <span className="font-mono">{selectedProblemStatement.psId}</span> —{' '}
              {selectedProblemStatement.title}
            </span>
            <span className="font-mono text-[11px] text-emerald-700">
              {selectedProblemStatement.demoTimestampLabel}
            </span>
          </div>
        </div>
      )}

      {/* Body: Either Inline Detail View OR Searchable List */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeEntry ? (
          /* LeetCode-Style Inline Problem Detail View */
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold text-[#0e61ba]">
                    {activeEntry.ps.id}
                  </span>
                  <Badge variant="neutral">{activeEntry.ps.category}</Badge>
                  <Badge variant={DIFFICULTY_BADGE[activeEntry.ps.difficulty] || 'neutral'}>
                    {activeEntry.ps.difficulty}
                  </Badge>
                  <Badge
                    variant={AVAILABILITY_BADGE[activeEntry.windowStatus.state] || 'neutral'}
                    dot
                  >
                    {activeEntry.windowStatus.state}
                  </Badge>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[#04182e]">
                  {activeEntry.ps.title}
                </h3>
              </div>

              {selectedProblemStatement?.psId === activeEntry.ps.id ? (
                <Badge variant="success" dot>
                  Selected &amp; Locked
                </Badge>
              ) : (
                <Button
                  variant={
                    !isTeamLocked && activeEntry.windowStatus.state === 'OPEN'
                      ? 'primary'
                      : 'outline'
                  }
                  size="sm"
                  disabled={
                    isTeamLocked || activeEntry.windowStatus.state !== 'OPEN'
                  }
                  leftIcon={
                    !isTeamLocked && activeEntry.windowStatus.state === 'OPEN'
                      ? CheckCircle2
                      : Lock
                  }
                  onClick={() => handleOpenConfirm(activeEntry.ps)}
                >
                  {isTeamLocked
                    ? 'Selection Locked'
                    : activeEntry.windowStatus.state === 'OPEN'
                    ? 'Select & Lock PS'
                    : activeEntry.windowStatus.state}
                </Button>
              )}
            </div>

            {/* Selection Window Bar */}
            <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3 text-xs">
              <div>
                <p className="text-[11px] text-slate-500">Opens</p>
                <p className="font-mono font-semibold text-[#04182e]">
                  {formatScheduleTime(activeEntry.ps.opensAt)}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">Closes</p>
                <p className="font-mono font-semibold text-[#04182e]">
                  {formatScheduleTime(activeEntry.ps.closesAt)}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">
                  {activeEntry.windowStatus.countdownLabel}
                </p>
                <p className="font-mono font-bold text-[#0e61ba]">
                  {activeEntry.windowStatus.state === 'OPEN' ||
                  activeEntry.windowStatus.state === 'UPCOMING'
                    ? formatCountdownDuration(activeEntry.windowStatus.remainingMs)
                        .formatted
                    : activeEntry.windowStatus.state}
                </p>
              </div>
            </div>

            {/* Complete Description */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Complete Description
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {activeEntry.ps.fullDescription}
              </p>
            </div>

            {/* Expected Outcome */}
            <div className="rounded-xl border border-blue-100 bg-blue-50/45 p-3.5">
              <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0e61ba]">
                <Target className="h-3.5 w-3.5" />
                Expected Outcome
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#04182e]">
                {activeEntry.ps.expectedSolution}
              </p>
            </div>

            {/* Requirements */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Technical Requirements
              </h4>
              <ul className="mt-1.5 space-y-1.5">
                {(activeEntry.ps.technicalRequirements || []).map((req) => (
                  <li
                    key={req}
                    className="flex items-start gap-2 text-xs text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3f85d1]" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Evaluation Criteria */}
            {activeEntry.ps.evaluationCriteria?.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Evaluation Criteria
                </h4>
                <ul className="mt-1.5 space-y-1 text-xs text-slate-600 list-disc pl-5">
                  {activeEntry.ps.evaluationCriteria.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          /* Search + Compact PS List */
          <div className="space-y-3">
            <div className="grid gap-2.5 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <Input
                  placeholder="Search by PS ID or title..."
                  leftIcon={Search}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>
              <div className="sm:col-span-5">
                <select
                  aria-label="Filter by category"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                >
                  <option value="ALL">All Categories</option>
                  {PS_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredList.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-500">
                No Problem Statements match your search or category filter.
              </p>
            ) : (
              <div className="space-y-2.5">
                {filteredList.map(({ ps, windowStatus }) => {
                  const isChosen = selectedProblemStatement?.psId === ps.id;
                  const canSelect =
                    !isTeamLocked && windowStatus.state === 'OPEN';
                  const cd = formatCountdownDuration(windowStatus.remainingMs);

                  return (
                    <div
                      key={ps.id}
                      className={cn(
                        'rounded-xl border p-3.5 transition-colors',
                        isChosen
                          ? 'border-emerald-300 bg-emerald-50/35'
                          : 'border-slate-200/90 bg-white hover:border-blue-300'
                      )}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-bold text-[#0e61ba]">
                            {ps.id}
                          </span>
                          <Badge variant="neutral">{ps.category}</Badge>
                          <Badge
                            variant={DIFFICULTY_BADGE[ps.difficulty] || 'neutral'}
                          >
                            {ps.difficulty}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {isChosen && (
                            <Badge variant="success" dot>
                              Selected
                            </Badge>
                          )}
                          <Badge
                            variant={
                              AVAILABILITY_BADGE[windowStatus.state] || 'neutral'
                            }
                            dot
                          >
                            {windowStatus.state}
                          </Badge>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActivePsId(ps.id)}
                        className="mt-2 block text-left font-display text-sm font-bold text-[#04182e] hover:text-[#0e61ba] cursor-pointer"
                      >
                        {ps.title}
                      </button>

                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {ps.shortDescription}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11px]">
                        <span className="inline-flex items-center gap-1 font-mono text-slate-500">
                          <Clock className="h-3 w-3 text-[#3f85d1]" />
                          Deadline: {formatScheduleTime(ps.closesAt)}
                          {(windowStatus.state === 'OPEN' ||
                            windowStatus.state === 'UPCOMING') && (
                            <strong className="ml-1 text-[#0e61ba]">
                              ({cd.formatted})
                            </strong>
                          )}
                        </span>

                        <div className="flex items-center gap-1.5">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setActivePsId(ps.id)}
                            className="h-7 px-2.5 text-[11px]"
                          >
                            Inspect
                          </Button>
                          <Button
                            variant={canSelect ? 'primary' : 'outline'}
                            size="sm"
                            disabled={!canSelect}
                            onClick={() => handleOpenConfirm(ps)}
                            className="h-7 px-2.5 text-[11px]"
                          >
                            {isChosen
                              ? 'Locked'
                              : isTeamLocked
                              ? 'Locked'
                              : windowStatus.state === 'OPEN'
                              ? 'Select'
                              : windowStatus.state}
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Two-step Confirmation Modals */}
      <FirstConfirmationModal
        ps={candidatePs}
        isOpen={confirmStage === 1}
        onCancel={() => {
          setConfirmStage(0);
          setCandidatePs(null);
        }}
        onContinue={() => setConfirmStage(2)}
      />

      <FinalConfirmationModal
        ps={candidatePs}
        teamId={team.teamId}
        isOpen={confirmStage === 2}
        isSubmitting={isSubmitting}
        isSuccess={isLockSuccess}
        error={lockError}
        onGoBack={() => setConfirmStage(1)}
        onConfirmLock={handleConfirmLock}
      />
    </section>
  );
}
