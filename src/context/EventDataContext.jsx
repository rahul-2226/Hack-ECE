import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  getStoredAnnouncements,
  getStoredInstructions,
  getStoredProblemStatements,
  getStoredRounds,
  getStoredSubmissionConfigs,
  getStoredTeams,
  readStoredInstructionsAckMap,
  resetAllDemoStorage,
  saveStoredAnnouncements,
  saveStoredInstructions,
  saveStoredProblemStatements,
  saveStoredRounds,
  saveStoredSubmissionConfigs,
  saveStoredTeams,
  saveTeamInstructionAck,
  STORAGE_KEYS,
} from '../utils/eventDataStore';
import {
  getTeamPsSelection,
  lockTeamPsSelection,
  readStoredSelections,
  unlockTeamPsSelection,
} from '../utils/selectionUtils';
import {
  getCombinedSubmissionsForTeam,
  readStoredSubmissionsMap,
  saveDemoSubmissionRecord,
  unlockTeamRoundSubmission,
} from '../utils/submissionUtils';
import { useNow } from '../hooks/useCountdown';

const EventDataContext = createContext(null);

/**
 * Central shared frontend data context connecting Organizer configurations,
 * PS selections, round schedules, announcements, and submission records
 * with the Participant Portal via localStorage-backed React state.
 */
export function EventDataProvider({ children }) {
  const now = useNow(1000);
  const [teams, setTeamsState] = useState(() => getStoredTeams());
  const [problemStatements, setProblemStatementsState] = useState(() =>
    getStoredProblemStatements()
  );
  const [rounds, setRoundsState] = useState(() => getStoredRounds());
  const [submissionConfigs, setSubmissionConfigsState] = useState(() =>
    getStoredSubmissionConfigs()
  );
  const [announcements, setAnnouncementsState] = useState(() =>
    getStoredAnnouncements()
  );
  const [examInstructions, setExamInstructionsState] = useState(() =>
    getStoredInstructions()
  );
  const [instructionsAckMap, setInstructionsAckMap] = useState(() =>
    readStoredInstructionsAckMap()
  );
  const [psSelectionsMap, setPsSelectionsMap] = useState(() =>
    readStoredSelections()
  );
  const [submissionsMap, setSubmissionsMap] = useState(() =>
    readStoredSubmissionsMap()
  );
  const [dataVersion, setDataVersion] = useState(0);
  const [focusTick, setFocusTick] = useState(0);

  // Sync automatically if another browser tab updates localStorage or window regains focus
  useEffect(() => {
    const validKeys = new Set(Object.values(STORAGE_KEYS));
    const syncAll = () => {
      setTeamsState(getStoredTeams());
      setProblemStatementsState(getStoredProblemStatements());
      setRoundsState(getStoredRounds());
      setSubmissionConfigsState(getStoredSubmissionConfigs());
      setAnnouncementsState(getStoredAnnouncements());
      setExamInstructionsState(getStoredInstructions());
      setInstructionsAckMap(readStoredInstructionsAckMap());
      setPsSelectionsMap(readStoredSelections());
      setSubmissionsMap(readStoredSubmissionsMap());
      setDataVersion((v) => v + 1);
    };
    const handleStorage = (event) => {
      if (!event.key || validKeys.has(event.key)) {
        syncAll();
      }
    };
    const handleFocus = () => {
      setFocusTick(Date.now());
      syncAll();
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('focus', handleFocus);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  const setTeams = (updater) => {
    setTeamsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveStoredTeams(next);
      return next;
    });
    setDataVersion((v) => v + 1);
  };

  const setProblemStatements = (updater) => {
    setProblemStatementsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveStoredProblemStatements(next);
      return next;
    });
    setDataVersion((v) => v + 1);
  };

  const setRounds = (updater) => {
    setRoundsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveStoredRounds(next);
      return next;
    });
    setDataVersion((v) => v + 1);
  };

  const setSubmissionConfigs = (updater) => {
    setSubmissionConfigsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveStoredSubmissionConfigs(next);
      return next;
    });
    setDataVersion((v) => v + 1);
  };

  const setAnnouncements = (updater) => {
    setAnnouncementsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveStoredAnnouncements(next);
      return next;
    });
    setDataVersion((v) => v + 1);
  };

  const setExamInstructions = (updater) => {
    setExamInstructionsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveStoredInstructions(next);
      return next;
    });
    setDataVersion((v) => v + 1);
  };

  const acknowledgeInstructions = (teamId) => {
    const rec = saveTeamInstructionAck(teamId);
    setInstructionsAckMap(readStoredInstructionsAckMap());
    setDataVersion((v) => v + 1);
    return rec;
  };

  const hasAcknowledgedInstructions = (teamId) => {
    if (examInstructions?.requireAcknowledgement === false) return true;
    return Boolean(teamId && instructionsAckMap[teamId]?.acknowledged);
  };

  const lockTeamProblemStatement = (teamId, ps) => {
    const record = lockTeamPsSelection(teamId, ps);
    setPsSelectionsMap(readStoredSelections());
    setDataVersion((v) => v + 1);
    return record;
  };

  const unlockTeamProblemStatement = (teamId) => {
    unlockTeamPsSelection(teamId);
    setPsSelectionsMap(readStoredSelections());
    setDataVersion((v) => v + 1);
  };

  const getTeamSelection = (teamId) => {
    // Reading psSelectionsMap keeps React dependency explicit across renders
    if (Object.prototype.hasOwnProperty.call(psSelectionsMap, teamId)) {
      return psSelectionsMap[teamId] || null;
    }
    return getTeamPsSelection(teamId);
  };

  const recordTeamSubmission = (params) => {
    const record = saveDemoSubmissionRecord(params);
    setSubmissionsMap(readStoredSubmissionsMap());
    setDataVersion((v) => v + 1);
    return record;
  };

  const unlockSubmissionForTeam = (teamId, roundId) => {
    unlockTeamRoundSubmission(teamId, roundId);
    setSubmissionsMap(readStoredSubmissionsMap());
    setDataVersion((v) => v + 1);
  };

  const getTeamSubmissions = (teamId) => {
    void submissionsMap;
    return getCombinedSubmissionsForTeam(teamId, rounds);
  };

  const resetAllDemoData = () => {
    const defaults = resetAllDemoStorage();
    setTeamsState(defaults.teams);
    setProblemStatementsState(defaults.problemStatements);
    setRoundsState(defaults.rounds);
    setSubmissionConfigsState(defaults.submissionConfigs);
    setAnnouncementsState(defaults.announcements);
    setExamInstructionsState(defaults.instructions);
    setInstructionsAckMap({});
    setPsSelectionsMap({});
    setSubmissionsMap({});
    setDataVersion((v) => v + 1);
  };

  const effectiveNow = Math.max(now, focusTick);

  const value = useMemo(
    () => ({
      now: effectiveNow,
      dataVersion,
      teams,
      setTeams,
      problemStatements,
      setProblemStatements,
      rounds,
      setRounds,
      submissionConfigs,
      setSubmissionConfigs,
      announcements,
      setAnnouncements,
      examInstructions,
      setExamInstructions,
      instructionsAckMap,
      acknowledgeInstructions,
      hasAcknowledgedInstructions,
      psSelectionsMap,
      submissionsMap,
      lockTeamProblemStatement,
      unlockTeamProblemStatement,
      getTeamSelection,
      recordTeamSubmission,
      unlockSubmissionForTeam,
      getTeamSubmissions,
      resetAllDemoData,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      effectiveNow,
      dataVersion,
      teams,
      problemStatements,
      rounds,
      submissionConfigs,
      announcements,
      examInstructions,
      instructionsAckMap,
      psSelectionsMap,
      submissionsMap,
    ]
  );

  return (
    <EventDataContext.Provider value={value}>
      {children}
    </EventDataContext.Provider>
  );
}

export function useEventData() {
  const ctx = useContext(EventDataContext);
  if (!ctx) {
    throw new Error('useEventData must be used inside an EventDataProvider');
  }
  return ctx;
}
