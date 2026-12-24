import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Cpu,
  Eye,
  EyeOff,
  Lock,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { Button, Input } from '../../components/ui';
import { authenticateAdmin, DEMO_ADMIN_ACCOUNT, getAdminSession } from '../../services/mockAdminAuth';

/**
 * Organizer / Admin Login page mounted at /admin/login.
 * Strictly frontend-only demo authentication using sessionStorage.
 */
export function AdminLogin() {
  const navigate = useNavigate();
  const activeSession = getAdminSession();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({ username: '', password: '' });
  const [authError, setAuthError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isLoading) return;
    setAuthError('');

    const nextErrors = { username: '', password: '' };
    if (!username.trim()) nextErrors.username = 'Please enter your Organizer Username.';
    if (!password) nextErrors.password = 'Please enter your password.';
    setFieldErrors(nextErrors);
    if (nextErrors.username || nextErrors.password) return;

    setIsLoading(true);
    try {
      await authenticateAdmin(username, password);
      navigate('/admin/dashboard', { replace: true });
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : 'Unable to sign in.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-transparent text-[#04182e] lg:grid lg:grid-cols-12">
      {/* Left Branding Panel */}
      <aside
        className="relative flex flex-col justify-between overflow-hidden px-6 py-8 text-white sm:px-10 sm:py-10 lg:col-span-5 lg:px-12 lg:py-12"
        style={{
          background:
            'radial-gradient(120% 90% at 15% 12%, #1346A8 0%, #0A2050 48%, #050E26 100%)',
        }}
      >
        <div className="relative z-10 flex items-center justify-between gap-4">
          <Link to="/login" className="inline-flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0e61ba] text-white shadow-sm ring-1 ring-white/15">
              <Cpu className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm font-bold tracking-wider uppercase">
                ECE HACKATHON
              </p>
              <p className="text-xs text-slate-400">Organizer Console</p>
            </div>
          </Link>

          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Team Login</span>
          </Link>
        </div>

        <div className="relative z-10 my-6 lg:my-auto lg:py-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-[#3f85d1]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Organizer Administration</span>
          </div>

          <h1 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Event Operations &amp; Control Center
          </h1>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
            Manage competing teams, issue demo credentials, configure Problem
            Statement windows, control the three hackathon rounds, and audit
            submission timestamps.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/90 pt-4 text-xs text-slate-400">
          <span>Organizer Portal • Isolated Session</span>
          <span className="font-mono text-[11px] text-slate-500">
            Demo Admin: ADMIN001
          </span>
        </div>
      </aside>

      {/* Right Login Card */}
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-8 sm:py-12 lg:col-span-7 lg:px-12">
        <div className="w-full max-w-md space-y-4">
          {activeSession && (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/80 px-4 py-2.5 text-xs text-[#04182e]">
              <span>
                Active organizer session:{' '}
                <strong className="text-[#0e61ba]">
                  {activeSession.username}
                </strong>
              </span>
              <Link
                to="/admin/dashboard"
                className="font-semibold text-[#0e61ba] hover:underline"
              >
                Open Console
              </Link>
            </div>
          )}

          <div className="liquid-glass-strong w-full rounded-3xl p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#04182e]">
                Organizer Login
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Sign in with your organizer credentials to access event controls.
              </p>
            </div>

            {authError && (
              <div
                role="alert"
                className="animate-error-in mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/90 px-3.5 py-3 text-xs font-medium text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <Input
                id="admin-username"
                label="Username"
                type="text"
                placeholder="Enter organizer username (e.g. ADMIN001)"
                autoComplete="username"
                leftIcon={UserCheck}
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (fieldErrors.username) {
                    setFieldErrors((p) => ({ ...p, username: '' }));
                  }
                  if (authError) setAuthError('');
                }}
                error={fieldErrors.username}
                disabled={isLoading}
                required
              />

              <Input
                id="admin-password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter organizer password"
                autoComplete="current-password"
                leftIcon={Lock}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) {
                    setFieldErrors((p) => ({ ...p, password: '' }));
                  }
                  if (authError) setAuthError('');
                }}
                error={fieldErrors.password}
                disabled={isLoading}
                required
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-[#04182e] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                }
              />

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primaryCyan"
                  size="lg"
                  fullWidth
                  loading={isLoading}
                  rightIcon={ArrowRight}
                >
                  {isLoading ? 'Verifying Organizer...' : 'Login to Admin Console'}
                </Button>
              </div>
            </form>

            <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/60 px-3.5 py-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="space-y-0.5 text-slate-600">
                  <p className="font-semibold text-[#04182e]">Demo Organizer Credentials</p>
                  <p className="font-mono text-[11px]">
                    Username: <span className="font-semibold text-[#0e61ba]">{DEMO_ADMIN_ACCOUNT.username}</span>
                    {' • '}
                    Password: <span className="font-semibold text-[#0e61ba]">{DEMO_ADMIN_ACCOUNT.password}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setUsername(DEMO_ADMIN_ACCOUNT.username);
                    setPassword(DEMO_ADMIN_ACCOUNT.password);
                    setFieldErrors({ username: '', password: '' });
                    setAuthError('');
                  }}
                  disabled={isLoading}
                  className="rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0e61ba] transition-colors hover:bg-blue-50 disabled:opacity-50 cursor-pointer"
                >
                  Fill Credentials
                </button>
              </div>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-4 text-center text-xs text-slate-500">
              Restricted to event organizers • Separate from participant sessions
            </div>
          </div>

          <div className="liquid-glass-subtle flex items-start gap-2 rounded-xl border border-[#71a8e3]/40 px-3.5 py-2.5 text-[11px] leading-relaxed text-[#09396b]">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0e61ba]" aria-hidden="true" />
            <span>
              Frontend-only prototype notice: Demo organizer authentication uses{' '}
              <code className="font-mono text-slate-700">sessionStorage</code>{' '}
              and is not real server security.
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
