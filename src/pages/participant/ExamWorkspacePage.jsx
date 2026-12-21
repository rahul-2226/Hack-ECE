import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DashboardProvider, useDashboard, useEventData } from '../../context';
import { MinimalExamHeader } from '../../components/exam/MinimalExamHeader';
import { ExamRoundTabs } from '../../components/exam/ExamRoundTabs';
import { StickyProblemPanel } from '../../components/exam/StickyProblemPanel';
import { ExamViewerPanel } from '../../components/exam/ExamViewerPanel';

function ExamWorkspaceContent() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { problemStatements } = useEventData();
  const { rounds, selectedProblemStatement } = useDashboard();

  const fullPs = useMemo(() => {
    if (!selectedProblemStatement?.psId) return null;
    return (
      problemStatements.find((p) => p.id === selectedProblemStatement.psId) ||
      null
    );
  }, [problemStatements, selectedProblemStatement?.psId]);

  const activeRound = rounds.find((r) => r.windowState === 'ACTIVE') || null;
  const latestEndedRound =
    [...rounds]
      .reverse()
      .find((r) => r.windowState === 'TIME_COMPLETED') || null;
  const defaultRound = activeRound || latestEndedRound || rounds[0];

  const [selectedRoundId, setSelectedRoundId] = useState(
    () => defaultRound?.id || 'round-1'
  );
  const [transitionNotice, setTransitionNotice] = useState('');
  const prevStatesRef = useRef({});

  // Block manual ?round= URL tampering for locked/upcoming rounds
  useEffect(() => {
    const requestedParam = searchParams.get('round');
    if (requestedParam) {
      const target = rounds.find(
        (r) => String(r.number) === requestedParam || r.id === requestedParam
      );
      if (
        target &&
        (target.windowState === 'ACTIVE' ||
          target.windowState === 'TIME_COMPLETED')
      ) {
        setSelectedRoundId(target.id);
      } else {
        setSearchParams({}, { replace: true });
        setTransitionNotice(
          'Access restricted: That round is locked until the previous round ends and its start time is reached.'
        );
      }
    }
  }, [searchParams, rounds, setSearchParams]);

  // Automatic round transition updates on 1s timer ticks
  useEffect(() => {
    const prev = prevStatesRef.current;
    const nextMap = {};

    for (const r of rounds) {
      nextMap[r.id] = r.windowState;
      if (prev[r.id] && prev[r.id] !== r.windowState) {
        if (
          prev[r.id] === 'ACTIVE' &&
          r.windowState === 'TIME_COMPLETED'
        ) {
          setTransitionNotice(
            `Round ${r.number} scheduled time has completed.`
          );
        } else if (r.windowState === 'ACTIVE') {
          setTransitionNotice(`Round ${r.number} is now Active.`);
          setSelectedRoundId(r.id);
        }
      }
    }

    prevStatesRef.current = nextMap;
  }, [rounds]);

  const currentRound = useMemo(() => {
    const found = rounds.find((r) => r.id === selectedRoundId);
    if (
      found &&
      (found.windowState === 'ACTIVE' ||
        found.windowState === 'TIME_COMPLETED')
    ) {
      return found;
    }
    return defaultRound;
  }, [rounds, selectedRoundId, defaultRound]);

  const handleSelectRound = (roundId) => {
    const target = rounds.find((r) => r.id === roundId);
    if (!target) return;
    if (
      target.windowState !== 'ACTIVE' &&
      target.windowState !== 'TIME_COMPLETED'
    ) {
      return;
    }
    setTransitionNotice('');
    setSelectedRoundId(target.id);
  };

  return (
    <div className="flex min-h-screen flex-col bg-transparent text-[#04182e] lg:h-screen lg:overflow-hidden">
      {/* 1. Minimal Examination Header */}
      <MinimalExamHeader />

      {/* 2. Three Horizontal Round Tabs */}
      <ExamRoundTabs
        rounds={rounds}
        selectedRoundId={currentRound?.id}
        onSelectRound={handleSelectRound}
      />

      {/* 3. Main Examination Workspace: LEFT (35% PS) + RIGHT (65% Exam Website) */}
      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-3 p-3 sm:p-4 lg:min-h-0 lg:flex-row">
        <div className="w-full lg:h-full lg:w-[35%] lg:min-h-0 shrink-0">
          <StickyProblemPanel
            lockedSelection={selectedProblemStatement}
            fullPs={fullPs}
          />
        </div>

        <div className="w-full flex-1 lg:h-full lg:w-[65%] lg:min-h-0 min-w-0">
          <ExamViewerPanel
            round={currentRound}
            allRounds={rounds}
            transitionNotice={transitionNotice}
          />
        </div>
      </main>
    </div>
  );
}

/**
 * Examination Workspace mounted at /team/exam.
 */
export function ExamWorkspacePage() {
  return (
    <DashboardProvider>
      <ExamWorkspaceContent />
    </DashboardProvider>
  );
}
