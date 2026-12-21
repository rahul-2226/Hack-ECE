import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Cpu,
  Eye,
  EyeOff,
  Lock,
  Users,
} from 'lucide-react';
import { Button, Input } from '../ui';
import { authenticateTeam } from '../../services/mockAuth';

/**
 * Controlled Team Login card using frontend-only mock authentication.
 *
 * @param {object} props
 * @param {(session: object) => void} props.onLoginSuccess
 */
export function LoginForm({ onLoginSuccess }) {
  const [teamId, setTeamId] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({ teamId: '', password: '' });
  const [authError, setAuthError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateFields = () => {
    const nextErrors = { teamId: '', password: '' };
    const trimmedTeamId = teamId.trim();

    if (!trimmedTeamId) {
      nextErrors.teamId = 'Please enter your Team ID.';
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.';
    }

    setFieldErrors(nextErrors);
    return !nextErrors.teamId && !nextErrors.password;
  };

  const handleTeamIdChange = (event) => {
    setTeamId(event.target.value);
    if (fieldErrors.teamId) {
      setFieldErrors((prev) => ({ ...prev, teamId: '' }));
    }
    if (authError) setAuthError('');
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
    if (fieldErrors.password) {
      setFieldErrors((prev) => ({ ...prev, password: '' }));
    }
    if (authError) setAuthError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isLoading) return;

    setAuthError('');

    if (!validateFields()) {
      return;
    }

    setIsLoading(true);
    try {
      const session = await authenticateTeam(teamId, password);
      onLoginSuccess?.(session);
    } catch (error) {
      setAuthError(
        error instanceof Error
          ? error.message
          : 'Unable to sign in with those credentials.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="liquid-glass-strong w-full rounded-3xl p-6 transition-shadow duration-200 sm:p-8">
      {/* Brand Header */}
      <div className="mb-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-[#051b14] shadow-md ring-4 ring-emerald-500/20">
          <Cpu className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-3.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
          ECE Hackathon Management Platform
        </p>
        <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#04182e]">
          Team Login
        </h1>
      </div>

      {authError && (
        <div
          key={authError}
          role="alert"
          aria-live="assertive"
          className="animate-error-in mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/90 px-3.5 py-3 text-xs font-medium text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{authError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          id="team-id-input"
          name="teamId"
          label="Team ID"
          type="text"
          placeholder="Enter your Team ID"
          autoComplete="username"
          autoCapitalize="characters"
          spellCheck={false}
          leftIcon={Users}
          value={teamId}
          onChange={handleTeamIdChange}
          error={fieldErrors.teamId}
          disabled={isLoading}
          className="rounded-xl"
          required
        />

        <Input
          id="team-password-input"
          name="password"
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter your password"
          autoComplete="current-password"
          leftIcon={Lock}
          value={password}
          onChange={handlePasswordChange}
          error={fieldErrors.password}
          disabled={isLoading}
          className="rounded-xl"
          required
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              disabled={isLoading}
              className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#04182e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0e61ba]/35 disabled:pointer-events-none cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          }
        />

        {/* Visual Demo Remember Me Checkbox */}
        <div className="flex items-center justify-between pt-0.5">
          <label
            htmlFor="team-remember-me"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer select-none"
          >
            <input
              id="team-remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={isLoading}
              className="h-4 w-4 rounded border-slate-300 text-[#0e61ba] focus:ring-[#0e61ba]/30"
            />
            <span>Remember me</span>
          </label>
          <span className="text-[11px] text-slate-400">Organizer-issued ID</span>
        </div>

        <div className="pt-1">
          <Button
            type="submit"
            variant="primaryCyan"
            size="lg"
            fullWidth
            loading={isLoading}
            rightIcon={ArrowRight}
            className="rounded-xl transition-colors duration-200"
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>
        </div>
      </form>

      <div className="mt-6 border-t border-slate-100 pt-4 text-center">
        <p className="text-xs text-slate-600">
          Are you an organizer?{' '}
          <Link
            to="/admin/login"
            className="font-semibold text-[#0e61ba] transition-colors hover:text-[#3f85d1] hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
