import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { getTeamSession } from '../../services/mockAuth';
import { useEventData } from '../../context/EventDataContext';

/**
 * Frontend-only route guard enforcing authentication AND sequential workflow stages:
 * 1. Authenticated team session
 * 2. Instructions acknowledged (/team/instructions)
 * 3. Problem Statement selected & locked (/team/problem-statements) before /team/exam
 *
 * Note: Client-side route guards are for UI demonstration only, not real security.
 */
export function ProtectedTeamRoute({
  children,
  requireInstructions = false,
  requirePs = false,
}) {
  const location = useLocation();
  const session = getTeamSession();
  const { hasAcknowledgedInstructions, getTeamSelection } = useEventData();

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (requireInstructions && !hasAcknowledgedInstructions(session.teamId)) {
    return <Navigate to="/team/instructions" replace />;
  }

  if (requirePs && !getTeamSelection(session.teamId)) {
    return <Navigate to="/team/problem-statements" replace />;
  }

  return children;
}
