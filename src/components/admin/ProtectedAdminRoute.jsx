import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { getAdminSession } from '../../services/mockAdminAuth';

/**
 * Frontend-only route guard checking sessionStorage for an organizer demo session.
 * Separate from participant sessions. Not a substitute for backend auth.
 */
export function ProtectedAdminRoute({ children }) {
  const location = useLocation();
  const session = getAdminSession();

  if (!session) {
    return (
      <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
    );
  }

  return children;
}
