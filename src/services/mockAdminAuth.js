/**
 * FRONTEND DEMONSTRATION ORGANIZER AUTHENTICATION ONLY.
 *
 * SECURITY NOTICE:
 * Demo credentials and sessionStorage tokens are strictly for frontend UI
 * prototyping. Production organizer authentication must occur on a secure server.
 */

const ADMIN_SESSION_KEY = 'ece_hackathon_demo_admin_session';
const SIMULATED_DELAY_MS = 550;

export const DEMO_ADMIN_ACCOUNT = {
  username: 'ADMIN001',
  password: 'Admin@123',
  name: 'Dr. Kavitha Subramanian',
  title: 'Chief Event Organizer • ECE',
  role: 'organizer',
};

/**
 * Simulates organizer sign-in with demo credentials.
 *
 * @param {string} username
 * @param {string} password
 */
export async function authenticateAdmin(username, password) {
  const normalizedUser = String(username || '').trim().toUpperCase();
  const normalizedPassword = String(password || '').trim();

  await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));

  if (
    normalizedUser !== DEMO_ADMIN_ACCOUNT.username ||
    normalizedPassword !== DEMO_ADMIN_ACCOUNT.password
  ) {
    throw new Error(
      'Invalid organizer username or password. Please verify your demo organizer credentials.'
    );
  }

  const session = {
    username: DEMO_ADMIN_ACCOUNT.username,
    name: DEMO_ADMIN_ACCOUNT.name,
    title: DEMO_ADMIN_ACCOUNT.title,
    role: 'organizer',
    loggedInAt: new Date().toISOString(),
    isDemoSession: true,
  };

  try {
    window.sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage errors.
  }

  return session;
}

/**
 * Reads active organizer demo session from sessionStorage.
 * @returns {object|null}
 */
export function getAdminSession() {
  try {
    const raw = window.sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || parsed.role !== 'organizer') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearAdminSession() {
  try {
    window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch {
    // Ignore storage errors.
  }
}
