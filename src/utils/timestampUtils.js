function pad2(val) {
  return String(val).padStart(2, '0');
}

function pad3(val) {
  return String(val).padStart(3, '0');
}

/**
 * Resolves the browser's local timezone label and UTC offset (e.g. "Asia/Calcutta (UTC+05:30)").
 *
 * @param {Date} date
 * @returns {string}
 */
export function getBrowserTimezoneLabel(date = new Date()) {
  const offsetMinutes = -date.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const absMins = Math.abs(offsetMinutes);
  const offH = pad2(Math.floor(absMins / 60));
  const offM = pad2(absMins % 60);
  const tzName =
    Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Browser Time';
  return `${tzName} (UTC${sign}${offH}:${offM})`;
}

/**
 * Generates a client-side demonstration timestamp record using the browser's Date.
 * Format: YYYY-MM-DD HH:mm:ss.SSS (e.g. "2026-12-18 17:42:35.482").
 *
 * IMPORTANT:
 * This timestamp is generated from the participant's local browser clock strictly
 * for frontend demonstration. It is NOT server-verified, tamper-proof, or
 * an authoritative deadline record.
 *
 * @param {Date|number|string} [dateInput]
 */
export function createClientDemoTimestamp(dateInput = new Date()) {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  const year = date.getFullYear();
  const month = pad2(date.getMonth() + 1);
  const day = pad2(date.getDate());

  const hours = pad2(date.getHours());
  const minutes = pad2(date.getMinutes());
  const seconds = pad2(date.getSeconds());
  const milliseconds = pad3(date.getMilliseconds());

  const submissionDate = `${year}-${month}-${day}`;
  const submissionTime = `${hours}:${minutes}:${seconds}.${milliseconds}`;

  return {
    epochMs: date.getTime(),
    submissionDate,
    submissionTime,
    hours,
    minutes,
    seconds,
    milliseconds,
    isoTimestamp: date.toISOString(),
    timezone: getBrowserTimezoneLabel(date),
    formattedFull: `${submissionDate} ${submissionTime}`,
    isClientGeneratedDemo: true,
  };
}
