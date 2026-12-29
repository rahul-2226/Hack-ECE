import { MOCK_TEAM_WORKSPACES } from '../data/mockDashboard.js';
import { createClientDemoTimestamp } from './timestampUtils.js';

const SUBMISSIONS_STORAGE_KEY = 'ece_hackathon_demo_submissions_v1';
const ADMIN_UNLOCKS_STORAGE_KEY = 'ece_hackathon_demo_round_unlocks_v1';

// In-memory Blob URLs for the active browser session (handles large files > 1.5 MB)
const sessionFilePreviewUrls = new Map();

export function getOrCreateSessionPreviewUrl(fileKey, file) {
  if (!file) return null;
  if (sessionFilePreviewUrls.has(fileKey)) {
    return sessionFilePreviewUrls.get(fileKey);
  }
  try {
    const url = URL.createObjectURL(file);
    sessionFilePreviewUrls.set(fileKey, url);
    return url;
  } catch {
    return null;
  }
}

export function readFileAsDataUrl(file, maxBytes = 1.5 * 1024 * 1024) {
  return new Promise((resolve) => {
    if (!file || file.size > maxBytes) {
      resolve(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

function readAdminUnlocksMap() {
  try {
    const raw = window.localStorage.getItem(ADMIN_UNLOCKS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function setAdminUnlockEntry(teamId, roundId, unlocked) {
  try {
    const map = readAdminUnlocksMap();
    const key = `${teamId}::${roundId}`;
    if (unlocked) {
      map[key] = true;
    } else {
      delete map[key];
    }
    window.localStorage.setItem(ADMIN_UNLOCKS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors.
  }
}

function isRoundAdminUnlocked(teamId, roundId) {
  const map = readAdminUnlocksMap();
  return Boolean(map[`${teamId}::${roundId}`]);
}

/**
 * Formats file byte size into a human-readable string (e.g. "420.5 KB", "2.14 MB").
 *
 * @param {number} bytes
 * @returns {string}
 */
export function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Extracts lowercase extension with leading dot (e.g. ".pdf").
 *
 * @param {string} fileName
 * @returns {string}
 */
export function getFileExtension(fileName) {
  const idx = String(fileName || '').lastIndexOf('.');
  if (idx === -1) return '';
  return fileName.slice(idx).toLowerCase();
}

/**
 * Validates a list of selected File objects against configured limits.
 *
 * @param {File[]} candidateFiles
 * @param {{ allowedExtensions: string[], maxFileSizeMb: number, maxFiles: number }} config
 * @param {number} existingCount
 * @returns {{ validFiles: File[], errors: string[] }}
 */
export function validateSelectedFiles(candidateFiles, config, existingCount = 0) {
  const validFiles = [];
  const errors = [];
  const maxBytes = (config.maxFileSizeMb || 10) * 1024 * 1024;
  const allowed = (config.allowedExtensions || []).map((ext) => ext.toLowerCase());

  for (const file of candidateFiles) {
    if (existingCount + validFiles.length >= (config.maxFiles || 5)) {
      errors.push(
        `Maximum of ${config.maxFiles} file(s) allowed. Remove a file before adding more.`
      );
      break;
    }

    const ext = getFileExtension(file.name);
    if (allowed.length > 0 && !allowed.includes(ext)) {
      errors.push(
        `"${file.name}" has unsupported format (${ext || 'unknown'}). Allowed: ${allowed.join(', ')}.`
      );
      continue;
    }

    if (file.size > maxBytes) {
      errors.push(
        `"${file.name}" (${formatFileSize(file.size)}) exceeds the ${config.maxFileSizeMb} MB limit.`
      );
      continue;
    }

    validFiles.push(file);
  }

  return { validFiles, errors };
}

/**
 * Validates an HTTP(S) URL string.
 *
 * @param {string} value
 * @returns {boolean}
 */
export function isValidHttpUrl(value) {
  try {
    const parsed = new URL(String(value || '').trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Extracts serializable metadata from in-memory File objects.
 * Never persists raw File binaries into localStorage.
 *
 * @param {File[]} files
 */
export function extractFilesMetadata(files, previewMap = {}) {
  return (files || []).map((file) => {
    const key = `${file.name}::${file.size}`;
    return {
      name: file.name,
      size: file.size,
      formattedSize: formatFileSize(file.size),
      extension: getFileExtension(file.name),
      type: file.type || 'application/octet-stream',
      previewUrl: previewMap[key] || null,
      sessionPreviewKey: key,
    };
  });
}

export function getSessionPreviewUrlByKey(sessionPreviewKey) {
  if (!sessionPreviewKey) return null;
  return sessionFilePreviewUrls.get(sessionPreviewKey) || null;
}

/**
 * Reads all demo submissions persisted in localStorage keyed by Team ID.
 *
 * @returns {Record<string, Array<object>>}
 */
export function readStoredSubmissionsMap() {
  try {
    const raw = window.localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

/**
 * Converts initial seed submissions from MOCK_TEAM_WORKSPACES into structured
 * mock_sample records so Submission History clearly distinguishes sample data
 * from live client-generated demo submissions.
 *
 * @param {string} teamId
 * @param {Array<object>} rounds
 * @returns {Array<object>}
 */
export function getSampleSubmissionsForTeam(teamId, rounds = []) {
  const workspace = MOCK_TEAM_WORKSPACES[teamId];
  if (!workspace?.submissions) return [];

  const psId = workspace.selectedProblemStatement?.psId || 'Not Selected';

  return Object.entries(workspace.submissions).map(([roundId, entry]) => {
    const round = rounds.find((r) => r.id === roundId);
    const ts = createClientDemoTimestamp(entry.submittedAt);

    return {
      submissionId: entry.submissionId,
      teamId,
      problemStatementId: psId,
      roundId,
      roundNumber: round?.number ?? Number(roundId.replace('round-', '')),
      roundName: round?.name || round?.title || roundId,
      submissionDate: ts.submissionDate,
      submissionTime: ts.submissionTime,
      hours: ts.hours,
      minutes: ts.minutes,
      seconds: ts.seconds,
      milliseconds: ts.milliseconds,
      isoTimestamp: ts.isoTimestamp,
      timezone: ts.timezone,
      epochMs: entry.submittedAt,
      demoTimestampLabel: ts.formattedFull,
      status: 'Submitted',
      recordSource: 'mock_sample',
      isClientGeneratedDemo: true,
      deliverables: {
        files: [],
        urls: {},
        description:
          'Pre-seeded mock sample record for demonstration of historical submission state.',
      },
    };
  });
}

/**
 * Merges pre-seeded mock sample records with live localStorage demo submissions
 * for a given team, sorted newest-first.
 *
 * @param {string} teamId
 * @param {Array<object>} rounds
 * @returns {Array<object>}
 */
export function getCombinedSubmissionsForTeam(teamId, rounds = []) {
  if (!teamId) return [];

  const sampleRecords = getSampleSubmissionsForTeam(teamId, rounds).filter(
    (rec) => !isRoundAdminUnlocked(teamId, rec.roundId)
  );
  const storedMap = readStoredSubmissionsMap();
  const demoRecords = Array.isArray(storedMap[teamId]) ? storedMap[teamId] : [];

  return [...demoRecords, ...sampleRecords].sort(
    (a, b) => (b.epochMs || 0) - (a.epochMs || 0)
  );
}

/**
 * Admin-only: unlocks a team's submission lock for a specific round so they can upload again.
 *
 * @param {string} teamId
 * @param {string} roundId
 */
export function unlockTeamRoundSubmission(teamId, roundId) {
  if (!teamId || !roundId) {
    throw new Error('Team ID and Round ID are required.');
  }

  try {
    const storedMap = readStoredSubmissionsMap();
    if (Array.isArray(storedMap[teamId])) {
      storedMap[teamId] = storedMap[teamId].filter((rec) => rec.roundId !== roundId);
      window.localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(storedMap));
    }
    setAdminUnlockEntry(teamId, roundId, true);
  } catch {
    // Ignore storage errors.
  }
}

/**
 * Records a new client-generated demo submission in localStorage (metadata only).
 *
 * @param {object} params
 * @returns {object}
 */
export function saveDemoSubmissionRecord({
  teamId,
  problemStatementId,
  round,
  files,
  filePreviewMap = {},
  urls,
  description,
  isResubmission = false,
}) {
  if (!teamId || !round) {
    throw new Error('Team ID and round information are required.');
  }

  const ts = createClientDemoTimestamp(new Date());
  const randomSuffix = String(Math.floor(100 + Math.random() * 900));
  const submissionId = `SUB-R${round.number}-${ts.hours}${ts.minutes}${ts.seconds}-${randomSuffix}`;

  const record = {
    submissionId,
    teamId,
    problemStatementId: problemStatementId || 'Not Selected',
    roundId: round.id,
    roundNumber: round.number,
    roundName: round.name || round.title,
    submissionDate: ts.submissionDate,
    submissionTime: ts.submissionTime,
    hours: ts.hours,
    minutes: ts.minutes,
    seconds: ts.seconds,
    milliseconds: ts.milliseconds,
    isoTimestamp: ts.isoTimestamp,
    timezone: ts.timezone,
    epochMs: ts.epochMs,
    demoTimestampLabel: ts.formattedFull,
    status: isResubmission ? 'Resubmitted' : 'Submitted',
    recordSource: 'demo_submission',
    isClientGeneratedDemo: true,
    deliverables: {
      files: extractFilesMetadata(files, filePreviewMap),
      urls: { ...(urls || {}) },
      description: String(description || '').trim(),
    },
  };

  try {
    const storedMap = readStoredSubmissionsMap();
    const existingList = Array.isArray(storedMap[teamId]) ? storedMap[teamId] : [];
    const updatedMap = {
      ...storedMap,
      [teamId]: [record, ...existingList],
    };
    window.localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(updatedMap));
    setAdminUnlockEntry(teamId, round.id, false);
  } catch {
    // Ignore storage quota/access errors in restricted browser contexts.
  }

  return record;
}
