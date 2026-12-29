import { MOCK_TEAMS } from '../data/mockTeams.js';
import { MOCK_PROBLEM_STATEMENTS } from '../data/mockProblemStatements.js';
import { MOCK_ROUNDS } from '../data/mockRounds.js';
import { MOCK_SUBMISSION_CONFIG } from '../data/mockSubmissionConfig.js';
import { MOCK_ANNOUNCEMENTS } from '../data/mockDashboard.js';
import { MOCK_EXAM_INSTRUCTIONS } from '../data/mockInstructions.js';
import { createClientDemoTimestamp } from './timestampUtils.js';

export const STORAGE_KEYS = {
  TEAMS: 'ece_hackathon_demo_teams_v1',
  PS_CATALOG: 'ece_hackathon_demo_ps_catalog_v1',
  ROUNDS: 'ece_hackathon_demo_rounds_v2',
  SUB_CONFIGS: 'ece_hackathon_demo_sub_configs_v1',
  PS_SELECTIONS: 'ece_hackathon_demo_ps_selections_v2',
  SUBMISSIONS: 'ece_hackathon_demo_submissions_v1',
  ROUND_UNLOCKS: 'ece_hackathon_demo_round_unlocks_v1',
  ANNOUNCEMENTS: 'ece_hackathon_demo_announcements_v1',
  INSTRUCTIONS: 'ece_hackathon_demo_instructions_v2',
  INSTRUCTIONS_ACK: 'ece_hackathon_demo_instructions_ack_v1',
};

function readStorageArray(key, fallback, itemValidator) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return fallback;
    if (itemValidator && !parsed.every(itemValidator)) return fallback;
    return parsed;
  } catch {
    return fallback;
  }
}

function readStorageObject(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota/access errors in restricted browser contexts.
  }
}

export function cloneDefaultTeams() {
  return MOCK_TEAMS.map((t) => ({ ...t, members: [...(t.members || [])] }));
}

export function cloneDefaultPsCatalog() {
  return MOCK_PROBLEM_STATEMENTS.map((ps) => ({
    ...ps,
    enabled: ps.enabled !== false,
    evaluationCriteria: ps.evaluationCriteria || [
      'Hardware/Simulation Feasibility (40%)',
      'Technical Rigor & Efficiency (35%)',
      'Documentation & Presentation (25%)',
    ],
    technicalRequirements: [...(ps.technicalRequirements || [])],
  }));
}

export function cloneDefaultRounds() {
  return MOCK_ROUNDS.map((r) => ({
    ...r,
    enabled: r.enabled !== false,
    technicalRequirements: [...(r.technicalRequirements || [])],
    instructions: [...(r.instructions || [])],
    evaluationCriteria: (r.evaluationCriteria || []).map((c) => ({ ...c })),
    submissionRequirements: { ...(r.submissionRequirements || {}) },
  }));
}

export function cloneDefaultSubConfigs() {
  const out = {};
  for (const [id, cfg] of Object.entries(MOCK_SUBMISSION_CONFIG)) {
    out[id] = {
      ...cfg,
      confirmationOnly: Boolean(cfg.confirmationOnly),
      allowedSubmissionTypes: [...(cfg.allowedSubmissionTypes || [])],
      guidelines: [...(cfg.guidelines || [])],
      fileUpload: cfg.fileUpload
        ? {
            ...cfg.fileUpload,
            allowedExtensions: [...(cfg.fileUpload.allowedExtensions || [])],
          }
        : null,
      urlFields: (cfg.urlFields || []).map((f) => ({ ...f })),
      textField: cfg.textField ? { ...cfg.textField } : null,
    };
  }
  return out;
}

export function cloneDefaultAnnouncements() {
  return MOCK_ANNOUNCEMENTS.map((a) => ({ ...a }));
}

export function cloneDefaultInstructions() {
  return {
    ...MOCK_EXAM_INSTRUCTIONS,
    generalRules: [...MOCK_EXAM_INSTRUCTIONS.generalRules],
    importantInstructions: [...MOCK_EXAM_INSTRUCTIONS.importantInstructions],
    technicalRequirements: [...MOCK_EXAM_INSTRUCTIONS.technicalRequirements],
    disqualificationRules: [...MOCK_EXAM_INSTRUCTIONS.disqualificationRules],
  };
}

export function getStoredTeams() {
  return readStorageArray(
    STORAGE_KEYS.TEAMS,
    cloneDefaultTeams(),
    (item) => Boolean(item && typeof item === 'object' && item.teamId)
  );
}

export function saveStoredTeams(teams) {
  writeStorage(STORAGE_KEYS.TEAMS, teams);
  return teams;
}

export function getStoredProblemStatements() {
  return readStorageArray(
    STORAGE_KEYS.PS_CATALOG,
    cloneDefaultPsCatalog(),
    (item) => Boolean(item && typeof item === 'object' && item.id && item.title)
  );
}

export function saveStoredProblemStatements(list) {
  writeStorage(STORAGE_KEYS.PS_CATALOG, list);
  return list;
}

export function getStoredRounds() {
  return readStorageArray(
    STORAGE_KEYS.ROUNDS,
    cloneDefaultRounds(),
    (item) =>
      Boolean(
        item &&
          typeof item === 'object' &&
          item.id &&
          Number.isFinite(item.startsAt) &&
          Number.isFinite(item.endsAt)
      )
  );
}

export function saveStoredRounds(rounds) {
  writeStorage(STORAGE_KEYS.ROUNDS, rounds);
  return rounds;
}

export function getStoredSubmissionConfigs() {
  return readStorageObject(STORAGE_KEYS.SUB_CONFIGS, cloneDefaultSubConfigs());
}

export function saveStoredSubmissionConfigs(configs) {
  writeStorage(STORAGE_KEYS.SUB_CONFIGS, configs);
  return configs;
}

export function getStoredAnnouncements() {
  return readStorageArray(
    STORAGE_KEYS.ANNOUNCEMENTS,
    cloneDefaultAnnouncements(),
    (item) => Boolean(item && typeof item === 'object' && item.id && item.title)
  );
}

export function saveStoredAnnouncements(list) {
  writeStorage(STORAGE_KEYS.ANNOUNCEMENTS, list);
  return list;
}

export function getStoredInstructions() {
  return readStorageObject(STORAGE_KEYS.INSTRUCTIONS, cloneDefaultInstructions());
}

export function saveStoredInstructions(instructions) {
  writeStorage(STORAGE_KEYS.INSTRUCTIONS, instructions);
  return instructions;
}

export function readStoredInstructionsAckMap() {
  return readStorageObject(STORAGE_KEYS.INSTRUCTIONS_ACK, {});
}

export function saveTeamInstructionAck(teamId) {
  if (!teamId) return null;
  const ts = createClientDemoTimestamp(new Date());
  const record = {
    teamId,
    acknowledged: true,
    acknowledgedAt: ts.epochMs,
    formattedTimestamp: ts.formattedFull,
  };
  const current = readStoredInstructionsAckMap();
  writeStorage(STORAGE_KEYS.INSTRUCTIONS_ACK, {
    ...current,
    [teamId]: record,
  });
  return record;
}

/**
 * Clears all localStorage demonstration state and restores initial mock baseline.
 * Strictly for Organizer demo reset. Never exposed to participants.
 */
export function resetAllDemoStorage() {
  try {
    Object.values(STORAGE_KEYS).forEach((key) => {
      window.localStorage.removeItem(key);
    });
  } catch {
    // Ignore storage errors.
  }

  return {
    teams: cloneDefaultTeams(),
    problemStatements: cloneDefaultPsCatalog(),
    rounds: cloneDefaultRounds(),
    submissionConfigs: cloneDefaultSubConfigs(),
    announcements: cloneDefaultAnnouncements(),
    instructions: cloneDefaultInstructions(),
  };
}
