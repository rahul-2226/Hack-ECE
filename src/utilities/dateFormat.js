const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

function pad2(value) {
  return String(value).padStart(2, '0');
}

function pad3(value) {
  return String(value).padStart(3, '0');
}

/**
 * Formats a Date/timestamp as "17 Dec 2026, 14:42:35.482".
 * Used strictly for frontend demonstration timestamps.
 *
 * @param {number|string|Date} input
 * @returns {string}
 */
export function formatDemoTimestamp(input) {
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return '—';

  const day = pad2(date.getDate());
  const month = MONTHS_SHORT[date.getMonth()];
  const year = date.getFullYear();
  const hours = pad2(date.getHours());
  const minutes = pad2(date.getMinutes());
  const seconds = pad2(date.getSeconds());
  const ms = pad3(date.getMilliseconds());

  return `${day} ${month} ${year}, ${hours}:${minutes}:${seconds}.${ms}`;
}

/**
 * Formats a Date/timestamp as a concise clock time (e.g. "02:30 PM").
 *
 * @param {number|string|Date} input
 * @returns {string}
 */
export function formatScheduleTime(input) {
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return '—';

  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Formats a Date/timestamp as "17 Dec, 02:30 PM".
 *
 * @param {number|string|Date} input
 * @returns {string}
 */
export function formatScheduleDateTime(input) {
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return '—';

  const day = pad2(date.getDate());
  const month = MONTHS_SHORT[date.getMonth()];
  return `${day} ${month}, ${formatScheduleTime(date)}`;
}

/**
 * Formats a Date/timestamp as "17 Dec 2026".
 *
 * @param {number|string|Date} input
 * @returns {string}
 */
export function formatScheduleDate(input) {
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return '—';

  const day = pad2(date.getDate());
  const month = MONTHS_SHORT[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

/**
 * Breaks a millisecond duration into human-readable countdown segments.
 *
 * @param {number} diffMs
 * @returns {{ days: string, hours: string, minutes: string, seconds: string, formatted: string }}
 */
export function formatCountdownDuration(diffMs) {
  const clamped = Math.max(0, diffMs);
  const totalSeconds = Math.floor(clamped / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const hh = pad2(hours);
  const mm = pad2(minutes);
  const ss = pad2(seconds);

  return {
    days: String(days),
    hours: hh,
    minutes: mm,
    seconds: ss,
    formatted: days > 0 ? `${days}d ${hh}:${mm}:${ss}` : `${hh}:${mm}:${ss}`,
  };
}
