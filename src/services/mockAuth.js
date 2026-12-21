import { getStoredTeams } from '../utils/eventDataStore.js';

const SESSION_STORAGE_KEY = 'ece_hackathon_demo_team_session';
const SIMULATED_AUTH_DELAY_MS = 650;

/**
 * Simulates team credential verification against frontend demo data.
 *
 * IMPORTANT: Demonstration-only frontend authentication.
 * Never rely on client-side credential checks or sessionStorage for real security.
 *
 * @param {string} teamId
 * @param {string} password
 * @returns {Promise<{ teamId: string, teamName: string, track: string, membersCount: number, institution: string, role: string, loggedInAt: string, isDemoSession: boolean }>}
 */
export async function authenticateTeam(teamId, password) {
  const normalizedTeamId = (teamId || '').trim().toUpperCase();
  const rawPassword = password || '';

  await new Promise((resolve) => setTimeout(resolve, SIMULATED_AUTH_DELAY_MS));

  const teams = getStoredTeams();
  const matchedTeam = teams.find(
    (team) =>
      team.teamId.toUpperCase() === normalizedTeamId &&
      team.password === rawPassword
  );

  if (!matchedTeam) {
    throw new Error('Invalid Team ID or password. Please verify the credentials issued by your event organizers.');
  }

  // Store only non-sensitive session fields; never persist passwords in browser storage.
  const sessionPayload = {
    teamId: matchedTeam.teamId,
    teamName: matchedTeam.teamName,
    track: matchedTeam.track,
    membersCount: matchedTeam.membersCount,
    institution: matchedTeam.institution,
    role: 'participant',
    loggedInAt: new Date().toISOString(),
    isDemoSession: true,
  };

  saveTeamSession(sessionPayload);
  return sessionPayload;
}

/**
 * Saves the demo team session in sessionStorage.
 * @param {object} session
 */
export function saveTeamSession(session) {
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota/access errors in restricted browser contexts.
  }
}

/**
 * Reads the active demo team session from sessionStorage.
 * @returns {object|null}
 */
export function getTeamSession() {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.teamId) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Returns whether a frontend demo team session exists.
 * @returns {boolean}
 */
export function isTeamAuthenticated() {
  return Boolean(getTeamSession());
}

/**
 * Clears the active demo team session from sessionStorage.
 */
export function clearTeamSession() {
  try {
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
}
