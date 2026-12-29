import React, { createContext, useContext, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEventData } from './EventDataContext';
import { clearAdminSession, getAdminSession } from '../services/mockAdminAuth';
import {
  buildAdminSubmissionRows,
  generateDemoPassword,
  generateNextPsId,
  generateNextTeamId,
} from '../utils/adminUtils';
import { getTeamPsSelection } from '../utils/selectionUtils';
import { evaluateRoundStatus } from '../utils/roundUtils';
import { formatDemoTimestamp } from '../utilities/dateFormat';

const AdminContext = createContext(null);

/**
 * Provides organizer session, CRUD actions, and live monitoring aggregations
 * backed by EventDataContext (shared with the Participant Portal via localStorage).
 */
export function AdminProvider({ children }) {
  const navigate = useNavigate();
  const eventData = useEventData();
  const {
    now,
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
    psSelectionsMap,
    submissionsMap,
    resetAllDemoData,
  } = eventData;

  const adminSession = getAdminSession();

  const logout = () => {
    clearAdminSession();
    navigate('/admin/login', { replace: true });
  };

  // Enriched teams with PS selection & round completion summaries
  const enrichedTeams = useMemo(() => {
    const allSubRows = buildAdminSubmissionRows(teams, rounds, now);
    return teams.map((team) => {
      const psSelection = getTeamPsSelection(team.teamId);
      const teamSubs = allSubRows.filter(
        (r) => r.teamId === team.teamId && r.isRecorded
      );
      const completedRoundsCount = new Set(teamSubs.map((s) => s.roundId)).size;

      return {
        ...team,
        selectedPs: psSelection,
        instructionsAck: instructionsAckMap[team.teamId] || null,
        completedRoundsCount,
        totalRounds: rounds.length,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teams, rounds, now, psSelectionsMap, submissionsMap, instructionsAckMap]);

  const submissionRows = useMemo(
    () => buildAdminSubmissionRows(teams, rounds, now),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [teams, rounds, now, psSelectionsMap, submissionsMap]
  );

  const recordedSubmissions = useMemo(
    () => submissionRows.filter((r) => r.isRecorded),
    [submissionRows]
  );

  const stats = useMemo(() => {
    const totalTeams = teams.length;
    const totalPs = problemStatements.length;
    const teamsWithPs = enrichedTeams.filter((t) => Boolean(t.selectedPs)).length;
    const teamsWithoutPs = totalTeams - teamsWithPs;
    const totalSubmissions = recordedSubmissions.length;
    const pendingSubmissions = submissionRows.filter(
      (r) => r.status === 'Pending'
    ).length;

    let activeRounds = 0;
    let completedRounds = 0;
    for (const round of rounds) {
      const evalRes = evaluateRoundStatus(now, round, null);
      if (evalRes.windowState === 'ACTIVE') activeRounds += 1;
      if (evalRes.windowState === 'CLOSED') completedRounds += 1;
    }

    return {
      totalTeams,
      totalPs,
      teamsWithPs,
      teamsWithoutPs,
      totalSubmissions,
      pendingSubmissions,
      activeRounds,
      completedRounds,
    };
  }, [
    teams.length,
    problemStatements.length,
    enrichedTeams,
    recordedSubmissions.length,
    submissionRows,
    rounds,
    now,
  ]);

  // --- Team CRUD & Credentials ---
  const createTeam = (payload) => {
    const teamId = (payload.teamId || generateNextTeamId(teams)).trim().toUpperCase();
    if (teams.some((t) => t.teamId.toUpperCase() === teamId)) {
      throw new Error(`Team ID ${teamId} already exists.`);
    }

    const members = Array.isArray(payload.members)
      ? payload.members
      : String(payload.members || '')
          .split(',')
          .map((m) => m.trim())
          .filter(Boolean);

    const newTeam = {
      teamId,
      password: payload.password || generateDemoPassword(),
      teamName: payload.teamName.trim(),
      teamLeader: payload.teamLeader.trim(),
      members,
      membersCount: members.length || Number(payload.membersCount) || 1,
      contactEmail: payload.contactEmail.trim(),
      contactPhone: payload.contactPhone.trim(),
      track: payload.track?.trim() || 'ECE Engineering',
      institution: payload.institution?.trim() || 'Department of ECE',
      credentialsAssigned: Boolean(payload.password ?? true),
      credentialUpdatedAt: formatDemoTimestamp(new Date()),
    };

    setTeams((prev) => [...prev, newTeam]);
    return newTeam;
  };

  const updateTeam = (teamId, updates) => {
    setTeams((prev) =>
      prev.map((team) => {
        if (team.teamId !== teamId) return team;
        const members = Array.isArray(updates.members)
          ? updates.members
          : typeof updates.members === 'string'
          ? updates.members
              .split(',')
              .map((m) => m.trim())
              .filter(Boolean)
          : team.members;

        return {
          ...team,
          ...updates,
          members,
          membersCount: members.length || Number(updates.membersCount) || team.membersCount,
        };
      })
    );
  };

  const deleteTeam = (teamId) => {
    setTeams((prev) => prev.filter((t) => t.teamId !== teamId));
  };

  const assignOrRegenerateCredentials = (teamId, customPassword) => {
    const nextPassword = (customPassword || '').trim() || generateDemoPassword();
    const updatedAt = formatDemoTimestamp(new Date());
    setTeams((prev) =>
      prev.map((t) =>
        t.teamId === teamId
          ? {
              ...t,
              password: nextPassword,
              credentialsAssigned: true,
              credentialUpdatedAt: updatedAt,
            }
          : t
      )
    );
    return nextPassword;
  };

  // --- Problem Statement CRUD & Scheduling ---
  const createProblemStatement = (payload) => {
    const id = (payload.id || generateNextPsId(problemStatements))
      .trim()
      .toUpperCase();
    if (problemStatements.some((p) => p.id.toUpperCase() === id)) {
      throw new Error(`Problem Statement ID ${id} already exists.`);
    }

    const defaultOpen = Date.now() - 10 * 60 * 1000;
    const defaultClose = Date.now() + 60 * 60 * 1000;

    const newPs = {
      id,
      title: payload.title.trim(),
      shortDescription: payload.shortDescription.trim(),
      fullDescription: payload.fullDescription.trim(),
      expectedSolution: payload.expectedSolution.trim(),
      category: payload.category,
      difficulty: payload.difficulty,
      technicalRequirements: payload.technicalRequirements || [],
      evaluationCriteria: payload.evaluationCriteria || [],
      opensAt: payload.opensAt || defaultOpen,
      closesAt: payload.closesAt || defaultClose,
      enabled: payload.enabled !== false,
    };

    setProblemStatements((prev) => [...prev, newPs]);
    return newPs;
  };

  const updateProblemStatement = (psId, updates) => {
    setProblemStatements((prev) =>
      prev.map((ps) => (ps.id === psId ? { ...ps, ...updates } : ps))
    );
  };

  const deleteProblemStatement = (psId) => {
    setProblemStatements((prev) => prev.filter((ps) => ps.id !== psId));
  };

  // --- Round Configuration & Activity Links (Strictly 3 Rounds) ---
  const updateRound = (roundId, updates) => {
    setRounds((prev) =>
      prev.map((r) => (r.id === roundId ? { ...r, ...updates } : r))
    );
  };

  const updateExamInstructions = (nextInstructions) => {
    setExamInstructions(nextInstructions);
  };
  // --- Submission Settings ---
  const updateSubmissionConfig = (roundId, nextConfig) => {
    setSubmissionConfigs((prev) => ({
      ...prev,
      [roundId]: nextConfig,
    }));
  };

  // --- Announcements ---
  const createAnnouncement = ({ title, description, important }) => {
    const newAnn = {
      id: `ann-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      important: Boolean(important),
      publishedAt: formatDemoTimestamp(new Date()),
    };
    setAnnouncements((prev) => [newAnn, ...prev]);
    return newAnn;
  };

  const updateAnnouncement = (id, updates) => {
    setAnnouncements((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const deleteAnnouncement = (id) => {
    setAnnouncements((prev) => prev.filter((item) => item.id !== id));
  };

  const unlockTeamPs = (teamId) => {
    eventData.unlockTeamProblemStatement(teamId);
  };

  const unlockTeamSubmission = (teamId, roundId) => {
    eventData.unlockSubmissionForTeam(teamId, roundId);
  };

  const value = {
    now,
    adminSession,
    logout,
    teams: enrichedTeams,
    rawTeams: teams,
    problemStatements,
    rounds,
    submissionConfigs,
    announcements,
    examInstructions,
    instructionsAckMap,
    submissionRows,
    recordedSubmissions,
    stats,
    createTeam,
    updateTeam,
    deleteTeam,
    unlockTeamPs,
    unlockTeamSubmission,
    assignOrRegenerateCredentials,
    createProblemStatement,
    updateProblemStatement,
    deleteProblemStatement,
    updateRound,
    updateSubmissionConfig,
    updateExamInstructions,
    createAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    resetAllDemoData,
  };

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdmin must be used inside an AdminProvider');
  }
  return ctx;
}
