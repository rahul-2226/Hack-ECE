import { getTeamPsSelection } from './selectionUtils.js';
import { getCombinedSubmissionsForTeam } from './submissionUtils.js';
import { evaluateRoundStatus } from './roundUtils.js';

/**
 * Generates the next unique demo Team ID (e.g., TEAM004) from existing teams.
 *
 * @param {Array<{ teamId: string }>} teams
 * @returns {string}
 */
export function generateNextTeamId(teams = []) {
  let maxNum = 0;
  for (const team of teams) {
    const match = String(team.teamId || '').match(/^TEAM(\d+)$/i);
    if (match) {
      const n = Number(match[1]);
      if (n > maxNum) maxNum = n;
    }
  }
  return `TEAM${String(maxNum + 1).padStart(3, '0')}`;
}

/**
 * Generates a readable demo password (not cryptographically secure — demo only).
 *
 * @returns {string}
 */
export function generateDemoPassword() {
  const num = Math.floor(100 + Math.random() * 900);
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const tag =
    chars[Math.floor(Math.random() * chars.length)] +
    chars[Math.floor(Math.random() * chars.length)];
  return `Team@${tag}${num}`;
}

/**
 * Generates the next unique Problem Statement ID (e.g., PS-ECE-08).
 *
 * @param {Array<{ id: string }>} list
 * @returns {string}
 */
export function generateNextPsId(list = []) {
  let maxNum = 0;
  for (const ps of list) {
    const match = String(ps.id || '').match(/(\d+)$/);
    if (match) {
      const n = Number(match[1]);
      if (n > maxNum) maxNum = n;
    }
  }
  return `PS-ECE-${String(maxNum + 1).padStart(2, '0')}`;
}

/**
 * Converts epoch milliseconds to HTML date ("YYYY-MM-DD") and time ("HH:MM") values
 * in local browser time for controlled form inputs.
 *
 * @param {number} epochMs
 * @returns {{ date: string, time: string }}
 */
export function epochToDateTimeInputs(epochMs) {
  const d = new Date(epochMs || Date.now());
  const pad = (v) => String(v).padStart(2, '0');
  return {
    date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
    time: `${pad(d.getHours())}:${pad(d.getMinutes())}`,
  };
}

/**
 * Parses HTML date ("YYYY-MM-DD") and time ("HH:MM") into epoch milliseconds.
 *
 * @param {string} dateStr
 * @param {string} timeStr
 * @returns {number}
 */
export function dateTimeInputsToEpoch(dateStr, timeStr) {
  if (!dateStr || !timeStr) return NaN;
  const combined = new Date(`${dateStr}T${timeStr}:00`);
  return combined.getTime();
}

/**
 * Builds unified submission & schedule monitoring rows across all teams and rounds.
 *
 * @param {Array<object>} teams
 * @param {Array<object>} rounds
 * @param {number} now
 * @returns {Array<object>}
 */
export function buildAdminSubmissionRows(teams = [], rounds = [], now = Date.now()) {
  const rows = [];

  for (const team of teams) {
    const psSelection = getTeamPsSelection(team.teamId);
    const psId = psSelection?.psId || 'Not Selected';
    const teamSubs = getCombinedSubmissionsForTeam(team.teamId, rounds);

    for (const sub of teamSubs) {
      rows.push({
        ...sub,
        teamName: team.teamName,
        problemStatementId: sub.problemStatementId || psId,
        isRecorded: true,
      });
    }

    for (const round of rounds) {
      const hasSub = teamSubs.some((s) => s.roundId === round.id);
      if (!hasSub) {
        const evalResult = evaluateRoundStatus(now, round, null);
        rows.push({
          submissionId: `PENDING-${team.teamId}-R${round.number}`,
          teamId: team.teamId,
          teamName: team.teamName,
          problemStatementId: psId,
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
            evalResult.windowState === 'CLOSED' ? 'Missed Deadline' : 'Pending',
          recordSource: 'round_status',
          isRecorded: false,
          deliverables: null,
        });
      }
    }
  }

  return rows.sort((a, b) => (b.epochMs || 0) - (a.epochMs || 0));
}
