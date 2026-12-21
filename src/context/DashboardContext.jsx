import React, { createContext, useContext, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_EVENT_META, MOCK_TEAM_WORKSPACES } from '../data/mockDashboard';
import { clearTeamSession, getTeamSession } from '../services/mockAuth';
import { formatDemoTimestamp } from '../utilities/dateFormat';
import { evaluateSequentialRounds } from '../utils/roundUtils';
import { useEventData } from './EventDataContext';

const DashboardContext = createContext(null);

function computePsWindowState(now, windowConfig) {
  const { opensAt, closesAt } = windowConfig;
  if (now < opensAt) {
    return {
      opensAt,
      closesAt,
      state: 'Upcoming',
      remainingMs: opensAt - now,
      label: 'Opens in',
    };
  }
  if (now <= closesAt) {
    return {
      opensAt,
      closesAt,
      state: 'Open',
      remainingMs: closesAt - now,
      label: 'Closes in',
    };
  }
  return {
    opensAt,
    closesAt,
    state: 'Closed',
    remainingMs: 0,
    label: 'Selection Closed',
  };
}

/**
 * Provides frontend demonstration state for the Participant Portal,
 * backed directly by the shared EventDataContext.
 */
export function DashboardProvider({ children }) {
  const navigate = useNavigate();
  const {
    now,
    teams,
    problemStatements,
    rounds: sharedRounds,
    announcements,
    examInstructions,
    instructionsAckMap,
    acknowledgeInstructions,
    hasAcknowledgedInstructions,
    psSelectionsMap,
    submissionsMap,
    getTeamSelection,
    lockTeamProblemStatement,
    getTeamSubmissions,
  } = useEventData();

  const session = getTeamSession();

  const workspace = useMemo(() => {
    if (!session?.teamId) {
      return {
        members: [],
        selectedProblemStatement: null,
        submissions: {},
      };
    }
    return (
      MOCK_TEAM_WORKSPACES[session.teamId] || {
        members: [],
        selectedProblemStatement: null,
        submissions: {},
      }
    );
  }, [session?.teamId]);

  const selectedProblemStatement = useMemo(
    () => getTeamSelection(session?.teamId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [session?.teamId, psSelectionsMap]
  );

  const lockProblemStatement = (ps) => {
    if (!session?.teamId) {
      throw new Error('No active team session.');
    }
    return lockTeamProblemStatement(session.teamId, ps);
  };

  const storedTeam = teams.find((t) => t.teamId === session?.teamId);

  const team = useMemo(() => {
    const members =
      storedTeam?.members?.length > 0
        ? storedTeam.members
        : workspace.members || [];
    return {
      teamId: session?.teamId || 'TEAM000',
      teamName: storedTeam?.teamName || session?.teamName || 'Participant Team',
      track: storedTeam?.track || session?.track || 'ECE Engineering',
      institution:
        storedTeam?.institution || session?.institution || 'Department of ECE',
      members,
      membersCount:
        members.length || storedTeam?.membersCount || session?.membersCount || 0,
      loggedInAt: session?.loggedInAt || null,
    };
  }, [session, storedTeam, workspace.members]);

  const psWindow = useMemo(() => {
    const enabledPs = problemStatements.filter((p) => p.enabled !== false);
    if (enabledPs.length > 0) {
      const opensAt = Math.min(...enabledPs.map((p) => p.opensAt));
      const closesAt = Math.max(...enabledPs.map((p) => p.closesAt));
      return computePsWindowState(now, { opensAt, closesAt });
    }
    return computePsWindowState(now, MOCK_EVENT_META.psSelectionWindow);
  }, [now, problemStatements]);

  const rounds = useMemo(() => {
    const combinedSubmissions = getTeamSubmissions(session?.teamId);
    const sequential = evaluateSequentialRounds(
      now,
      sharedRounds,
      combinedSubmissions
    );
    return sequential.map((r) => ({
      ...r,
      roundStatus: r.status,
      windowPhase: r.windowState.toLowerCase(),
      isAccessible: r.canAccess,
      description: r.shortDescription,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now, session?.teamId, sharedRounds, submissionsMap]);

  const hasAcknowledged = hasAcknowledgedInstructions(session?.teamId);
  const acknowledgeCurrentTeamInstructions = () =>
    acknowledgeInstructions(session?.teamId);

  const submissionSummary = useMemo(() => {
    const totalRounds = rounds.length;
    const submittedEntries = rounds
      .filter((r) => Boolean(r.submission))
      .map((r) => r.submission);

    const submittedCount = submittedEntries.length;
    const pendingCount = rounds.filter(
      (r) => !r.submission && r.windowPhase !== 'closed' && r.windowPhase !== 'disabled'
    ).length;
    const missedCount = rounds.filter(
      (r) => !r.submission && r.windowPhase === 'closed'
    ).length;

    let latestTimestamp = null;
    if (submittedEntries.length > 0) {
      const latest = submittedEntries.reduce((acc, cur) =>
        cur.submittedAt > acc.submittedAt ? cur : acc
      );
      latestTimestamp =
        latest.demoTimestampLabel || formatDemoTimestamp(latest.submittedAt);
    }

    return {
      totalRounds,
      submittedCount,
      pendingCount,
      missedCount,
      latestTimestamp,
    };
  }, [rounds]);

  const activeRound = rounds.find((r) => r.windowPhase === 'active');
  const eventStatusLabel = activeRound
    ? `Event Live • Round ${activeRound.number} Active`
    : MOCK_EVENT_META.eventStatus;

  const logout = () => {
    clearTeamSession();
    navigate('/login', { replace: true });
  };

  const value = {
    now,
    eventName: MOCK_EVENT_META.eventName,
    eventStatusLabel,
    team,
    psWindow,
    selectedProblemStatement,
    lockProblemStatement,
    rounds,
    announcements,
    examInstructions,
    hasAcknowledged,
    instructionsAckRecord: session?.teamId
      ? instructionsAckMap[session.teamId] || null
      : null,
    acknowledgeCurrentTeamInstructions,
    submissionSummary,
    logout,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error('useDashboard must be used inside a DashboardProvider');
  }
  return ctx;
}
