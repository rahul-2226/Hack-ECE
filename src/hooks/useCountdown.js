import { useEffect, useState } from 'react';

/**
 * Frontend demonstration timer hook that ticks at a fixed interval.
 * Note: Client-side timers are strictly for UI display and never enforce security.
 *
 * @param {number} intervalMs
 * @returns {number} Current client timestamp in milliseconds
 */
export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(Date.now());
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [intervalMs]);

  return now;
}
