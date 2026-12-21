import React, { createContext, useContext, useMemo, useState } from 'react';
import { useDashboard } from './DashboardContext';
import { useEventData } from './EventDataContext';

const SubmissionContext = createContext(null);

/**
 * Manages frontend demonstration submissions, resubmission rules, and
 * submission history across all three hackathon rounds via EventDataContext.
 */
export function SubmissionProvider({ children }) {
  const { team, selectedProblemStatement, rounds } = useDashboard();
  const {
    submissionConfigs,
    submissionsMap,
    getTeamSubmissions,
    recordTeamSubmission,
  } = useEventData();

  const [demoUnlockedRounds, setDemoUnlockedRounds] = useState({});

  const teamSubmissions = useMemo(
    () => getTeamSubmissions(team.teamId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [team.teamId, submissionsMap, rounds]
  );

  const getLatestSubmissionForRound = (roundId) => {
    return teamSubmissions.find((item) => item.roundId === roundId) || null;
  };

  const getSubmissionConfigForRound = (roundId) => {
    return submissionConfigs[roundId] || null;
  };

  const toggleDemoWindowOverride = (roundId) => {
    setDemoUnlockedRounds((prev) => ({
      ...prev,
      [roundId]: !prev[roundId],
    }));
  };

  const isRoundSubmissionOpen = (round) => {
    if (!round) return false;
    return round.windowState === 'ACTIVE' || Boolean(demoUnlockedRounds[round.id]);
  };

  const submitRoundDeliverables = async ({ round, files, urls, description }) => {
    const config = getSubmissionConfigForRound(round.id);
    if (!config) {
      throw new Error('Submission configuration missing for this round.');
    }

    if (!isRoundSubmissionOpen(round)) {
      throw new Error(
        round.windowState === 'UPCOMING'
          ? 'Submission window has not opened yet.'
          : round.windowState === 'DISABLED'
          ? 'Round access is currently disabled by the organizers.'
          : 'Submission deadline has expired.'
      );
    }

    const existing = getLatestSubmissionForRound(round.id);
    if (existing && !config.allowResubmission) {
      throw new Error(
        'A submission has already been recorded for this round and resubmission is disabled.'
      );
    }

    await new Promise((resolve) => setTimeout(resolve, 450));

    return recordTeamSubmission({
      teamId: team.teamId,
      problemStatementId: selectedProblemStatement?.psId || 'Not Selected',
      round,
      files,
      urls,
      description,
      isResubmission: Boolean(existing),
    });
  };

  const historyRows = useMemo(() => {
    const recordedRows = teamSubmissions.map((sub) => ({
      ...sub,
      isRecorded: true,
    }));

    const unsubmittedRoundRows = rounds
      .filter(
        (round) => !teamSubmissions.some((sub) => sub.roundId === round.id)
      )
      .map((round) => ({
        submissionId: `PENDING-R${round.number}`,
        teamId: team.teamId,
        problemStatementId: selectedProblemStatement?.psId || 'Not Selected',
        roundId: round.id,
        roundNumber: round.number,
        roundName: round.name || round.title,
        submissionDate: '—',
        submissionTime: '—',
        hours: '—',
        minutes: '—',
        seconds: '—',
        milliseconds: '—',
        isoTimestamp: '—',
        timezone: '—',
        epochMs: round.endsAt,
        demoTimestampLabel: 'Not submitted',
        status:
          round.windowState === 'CLOSED' ? 'Missed Deadline' : 'Pending',
        recordSource: 'round_status',
        isRecorded: false,
        deliverables: null,
      }));

    return [...recordedRows, ...unsubmittedRoundRows];
  }, [teamSubmissions, rounds, team.teamId, selectedProblemStatement?.psId]);

  const value = {
    teamSubmissions,
    historyRows,
    demoUnlockedRounds,
    toggleDemoWindowOverride,
    isRoundSubmissionOpen,
    getLatestSubmissionForRound,
    submitRoundDeliverables,
    getSubmissionConfigForRound,
  };

  return (
    <SubmissionContext.Provider value={value}>
      {children}
    </SubmissionContext.Provider>
  );
}

export function useSubmissions() {
  const ctx = useContext(SubmissionContext);
  if (!ctx) {
    throw new Error('useSubmissions must be used inside a SubmissionProvider');
  }
  return ctx;
}
