import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { VertexRefractiveLogin } from '../../components/ui/PrismLogin';
import { authenticateTeam, getTeamSession } from '../../services/mockAuth';

/**
 * Team Login page using the 3D WebGL refractive prism housing.
 * Preserves demo authentication (TEAM001/002/003), organizer link (/admin/login),
 * and redirect to /team/instructions.
 */
export function TeamLogin() {
  const navigate = useNavigate();
  const activeSession = getTeamSession();
  const [authError, setAuthError] = useState('');

  const handleSignIn = async ({ teamId, password }) => {
    setAuthError('');

    if (!teamId.trim()) {
      throw new Error('Please enter your Team ID.');
    }
    if (!password) {
      throw new Error('Please enter your password.');
    }

    await authenticateTeam(teamId, password);
    navigate('/team/instructions', { replace: true });
  };

  return (
    <VertexRefractiveLogin
      brandName="ECE HACKATHON"
      title="Team Login"
      subtitle="Sign in with your organizer-issued Team ID and password."
      identifierLabel="Team ID"
      identifierPlaceholder="e.g. TEAM001"
      identifierType="text"
      submitLabel="Login"
      showForgotPassword={false}
      helperText="Organizer-issued credentials only."
      trayPrompt="Are you an organizer?"
      trayActionLabel="Login here"
      trayActionTo="/admin/login"
      themeMode="light"
      size="default"
      interactiveLight
      errorMessage={authError}
      onSignIn={handleSignIn}
      topSlot={
        activeSession ? (
          <div className="flex w-full items-center justify-between gap-3 rounded-xl border border-sky-400/35 bg-[#060d1f]/80 px-4 py-2.5 text-xs text-slate-200 backdrop-blur-xl">
            <span>
              Signed in as{' '}
              <strong className="font-mono font-semibold text-sky-300">
                {activeSession.teamId}
              </strong>
            </span>
            <Link
              to="/team/instructions"
              className="font-semibold text-sky-300 underline-offset-2 hover:underline"
            >
              Continue Exam
            </Link>
          </div>
        ) : null
      }
    />
  );
}
