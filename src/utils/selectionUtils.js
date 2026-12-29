import { MOCK_TEAM_WORKSPACES } from '../data/mockDashboard.js';
import { createClientDemoTimestamp } from './timestampUtils.js';

const STORAGE_KEY = 'ece_hackathon_demo_ps_selections_v2';

/**
 * Evaluates a Problem Statement's selection window against the provided timestamp.
 *
 * @param {{ opensAt: number, closesAt: number }} ps
 * @param {number} now
 * @returns {{ state: 'UPCOMING' | 'OPEN' | 'CLOSED', remainingMs: number, countdownLabel: string }}
 */
export function getPsWindowStatus(ps, now) {
  if (!ps) {
    return {
      state: 'CLOSED',
      displayLabel: 'Selection Closed',
      remainingMs: 0,
      countdownLabel: 'Unavailable',
    };
  }

  if (ps.enabled === false) {
    return {
      state: 'DISABLED',
      displayLabel: 'Disabled',
      remainingMs: 0,
      countdownLabel: 'Disabled by Organizer',
    };
  }

  if (now < ps.opensAt) {
    return {
      state: 'UPCOMING',
      displayLabel: 'Not Started',
      remainingMs: ps.opensAt - now,
      countdownLabel: 'Opens in',
    };
  }

  if (now <= ps.closesAt) {
    return {
      state: 'OPEN',
      displayLabel: 'Selection Open',
      remainingMs: ps.closesAt - now,
      countdownLabel: 'Closes in',
    };
  }

  return {
    state: 'CLOSED',
    displayLabel: 'Selection Closed',
    remainingMs: 0,
    countdownLabel: 'Selection Closed',
  };
}

/**
 * Reads all demo Problem Statement selections persisted in localStorage.
 *
 * FRONTEND PROTOTYPE NOTICE:
 * Used strictly for frontend demonstration persistence across browser refreshes.
 * Production PS locks must be persisted and enforced on a backend server.
 *
 * @returns {Record<string, object>}
 */
export function readStoredSelections() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

/**
 * Returns the locked Problem Statement selection for a specific Team ID, if any.
 * Checks localStorage first, then falls back to initial mock workspace seed data.
 *
 * @param {string} teamId
 * @returns {object|null}
 */
export function getTeamPsSelection(teamId) {
  if (!teamId) return null;

  const stored = readStoredSelections();
  if (Object.prototype.hasOwnProperty.call(stored, teamId)) {
    return stored[teamId] || null;
  }

  return MOCK_TEAM_WORKSPACES[teamId]?.selectedProblemStatement || null;
}

/**
 * Unlocks/clears a team's Problem Statement selection so the team can select again.
 * Admin-only action in this frontend demonstration.
 * Stores an explicit `null` tombstone so seeded mock selections don't reappear.
 *
 * @param {string} teamId
 */
export function unlockTeamPsSelection(teamId) {
  if (!teamId) {
    throw new Error('Team ID is required to unlock Problem Statement selection.');
  }

  try {
    const current = readStoredSelections();
    const updated = {
      ...current,
      [teamId]: null,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota/access errors in restricted environments.
  }
}

/**
 * Locks a Problem Statement for a specific Team ID in frontend demo storage.
 * Prevents overwriting an existing locked selection for that team.
 *
 * @param {string} teamId
 * @param {object} ps
 * @returns {object} Locked selection record
 */
export function lockTeamPsSelection(teamId, ps) {
  if (!teamId || !ps) {
    throw new Error('Team ID and Problem Statement are required.');
  }

  const existing = getTeamPsSelection(teamId);
  if (existing) {
    throw new Error(
      `Team ${teamId} has already locked ${existing.psId}. Selection cannot be changed.`
    );
  }

  const ts = createClientDemoTimestamp(new Date());
  const record = {
    teamId,
    psId: ps.id,
    title: ps.title,
    description: ps.shortDescription || ps.fullDescription,
    category: ps.category,
    difficulty: ps.difficulty,
    status: 'Confirmed & Locked',
    selectedAt: ts.epochMs,
    demoTimestampLabel: ts.formattedFull,
    isDemoRecord: true,
  };

  try {
    const current = readStoredSelections();
    const updated = {
      ...current,
      [teamId]: record,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota/access errors in restricted environments.
  }

  return record;
}
