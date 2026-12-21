/**
 * Pure utility helpers for evaluating SEQUENTIAL round schedules and statuses.
 *
 * CRITICAL BUSINESS RULE:
 * - Round 1 opens according to its own startsAt/endsAt.
 * - Round 2 cannot be accessed until Round 1's scheduled endsAt has passed AND Round 2's startsAt is reached.
 * - Round 3 cannot be accessed until Round 2's scheduled endsAt has passed AND Round 3's startsAt is reached.
 * - Unlocking NEVER depends on whether the participant submitted the previous round.
 */

/**
 * Evaluates a single round given optional previous round schedule.
 *
 * @param {number} now
 * @param {{ startsAt: number, endsAt: number, enabled?: boolean, number: number }} round
 * @param {object|null} submission
 * @param {{ endsAt: number, number: number }|null} [previousRound]
 */
export function evaluateRoundStatus(now, round, submission, previousRound = null) {
  if (!round) {
    return {
      windowState: 'TIME_COMPLETED',
      status: 'Time Completed',
      canAccess: false,
      isActivityEnabled: false,
      isWaitingGap: false,
      remainingMs: 0,
      countdownLabel: 'Unavailable',
    };
  }

  if (round.enabled === false) {
    return {
      windowState: 'DISABLED',
      status: submission ? 'Completed' : 'Locked',
      canAccess: false,
      isActivityEnabled: false,
      isWaitingGap: false,
      remainingMs: 0,
      countdownLabel: 'Disabled by Organizer',
    };
  }

  // Sequential gate: previous round's scheduled end time MUST have passed
  if (previousRound && now <= previousRound.endsAt) {
    const unlockAt = Math.max(previousRound.endsAt, round.startsAt);
    return {
      windowState: 'LOCKED',
      status: 'Locked',
      canAccess: false,
      isActivityEnabled: false,
      isWaitingGap: false,
      remainingMs: Math.max(0, unlockAt - now),
      countdownLabel: `Unlocks after Round ${previousRound.number}`,
    };
  }

  // Previous round has ended (or this is Round 1); check own scheduled start time
  if (now < round.startsAt) {
    return {
      windowState: 'UPCOMING',
      status: 'Upcoming',
      canAccess: false,
      isActivityEnabled: false,
      isWaitingGap: Boolean(previousRound),
      remainingMs: round.startsAt - now,
      countdownLabel: previousRound
        ? `Round ${round.number} starts in`
        : 'Starts in',
    };
  }

  // Within active window
  if (now <= round.endsAt) {
    return {
      windowState: 'ACTIVE',
      status: submission ? 'Completed' : 'Active',
      canAccess: true,
      isActivityEnabled: true,
      isWaitingGap: false,
      remainingMs: round.endsAt - now,
      countdownLabel: 'Time Remaining',
    };
  }

  // Scheduled end time has passed
  return {
    windowState: 'TIME_COMPLETED',
    status: submission ? 'Completed' : 'Time Completed',
    canAccess: false,
    isActivityEnabled: false,
    isWaitingGap: false,
    remainingMs: 0,
    countdownLabel: 'Time Completed',
  };
}

/**
 * Evaluates all 3 rounds sequentially, ensuring no overlapping active access.
 *
 * @param {number} now
 * @param {Array<object>} rounds
 * @param {Array<object>} teamSubmissions
 */
export function evaluateSequentialRounds(now, rounds = [], teamSubmissions = []) {
  const sorted = [...rounds].sort((a, b) => a.number - b.number);
  return sorted.map((round, index) => {
    const prevRound = index > 0 ? sorted[index - 1] : null;
    const submission =
      teamSubmissions.find((s) => s.roundId === round.id) || null;
    const evalRes = evaluateRoundStatus(now, round, submission, prevRound);

    return {
      ...round,
      submission: submission
        ? { ...submission, submittedAt: submission.epochMs ?? submission.submittedAt }
        : null,
      ...evalRes,
    };
  });
}

/**
 * Validates sequential schedule order across the 3 rounds for organizer warnings.
 *
 * @param {Array<object>} rounds
 * @returns {string[]}
 */
export function validateSequentialRoundSchedules(rounds = []) {
  const sorted = [...rounds].sort((a, b) => a.number - b.number);
  const warnings = [];

  for (let i = 0; i < sorted.length; i += 1) {
    const cur = sorted[i];
    if (cur.endsAt <= cur.startsAt) {
      warnings.push(
        `Round ${cur.number}: End time must be after start time.`
      );
    }
    if (i > 0) {
      const prev = sorted[i - 1];
      if (cur.startsAt < prev.endsAt) {
        warnings.push(
          `Round ${cur.number} starts before Round ${prev.number} ends. Sequential gating will keep Round ${cur.number} locked until Round ${prev.number} ends.`
        );
      }
    }
  }

  return warnings;
}

/**
 * Resolves a route parameter ("1", "2", "3", or "round-1", etc.) to a round object.
 *
 * @param {Array<object>} rounds
 * @param {string|number|undefined} roundParam
 * @returns {object|null}
 */
export function findRoundByParam(rounds, roundParam) {
  if (!Array.isArray(rounds) || roundParam === undefined || roundParam === null) {
    return null;
  }

  const normalized = String(roundParam).trim().toLowerCase();
  return (
    rounds.find(
      (round) =>
        String(round.number) === normalized ||
        round.id.toLowerCase() === normalized
    ) || null
  );
}
