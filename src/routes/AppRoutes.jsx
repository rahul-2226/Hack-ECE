import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { TeamLogin } from '../pages/auth/TeamLogin';
import { ExamInstructionsPage } from '../pages/participant/ExamInstructionsPage';
import { ProblemStatementPage } from '../pages/participant/ProblemStatementPage';
import { ExamWorkspacePage } from '../pages/participant/ExamWorkspacePage';
import { RoundsOverview } from '../pages/participant/RoundsOverview';
import { RoundDetails } from '../pages/participant/RoundDetails';
import { SubmissionPage } from '../pages/participant/SubmissionPage';
import { SubmissionSuccess } from '../pages/participant/SubmissionSuccess';
import { SubmissionHistory } from '../pages/participant/SubmissionHistory';
import { ProtectedTeamRoute } from '../components/auth/ProtectedTeamRoute';
import { ParticipantPlaceholderPage } from '../pages/participant/ParticipantPlaceholderPage';
import { OrganizerPlaceholderPage } from '../pages/organizer/OrganizerPlaceholderPage';
import { AdminLogin } from '../pages/admin/AdminLogin';
import { AdminDashboard } from '../pages/admin/AdminDashboard';
import { TeamManagement } from '../pages/admin/TeamManagement';
import { CredentialManagement } from '../pages/admin/CredentialManagement';
import { PSManagement } from '../pages/admin/PSManagement';
import { PSScheduling } from '../pages/admin/PSScheduling';
import { RoundManagement } from '../pages/admin/RoundManagement';
import { ActivityLinkManagement } from '../pages/admin/ActivityLinkManagement';
import { SubmissionSettings } from '../pages/admin/SubmissionSettings';
import { SubmissionMonitoring } from '../pages/admin/SubmissionMonitoring';
import { TimestampRecords } from '../pages/admin/TimestampRecords';
import { AnnouncementsManagement } from '../pages/admin/AnnouncementsManagement';
import { InstructionsManagement } from '../pages/admin/InstructionsManagement';
import { ProtectedAdminRoute } from '../components/admin/ProtectedAdminRoute';
import { AdminProvider } from '../context';
import { PublicLayout } from '../layouts/PublicLayout';
import { NotFoundPage } from '../pages/NotFoundPage';

function AdminGuarded({ children }) {
  return (
    <ProtectedAdminRoute>
      <AdminProvider>{children}</AdminProvider>
    </ProtectedAdminRoute>
  );
}

/**
 * Central application route configuration separating public, participant, and organizer portals.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Team Authentication & Sequential Examination Workflow */}
      <Route path="/login" element={<TeamLogin />} />
      <Route
        path="/team/instructions"
        element={
          <ProtectedTeamRoute>
            <ExamInstructionsPage />
          </ProtectedTeamRoute>
        }
      />
      <Route
        path="/team/problem-statements"
        element={
          <ProtectedTeamRoute requireInstructions>
            <ProblemStatementPage />
          </ProtectedTeamRoute>
        }
      />
      <Route
        path="/team/exam"
        element={
          <ProtectedTeamRoute requireInstructions requirePs>
            <ExamWorkspacePage />
          </ProtectedTeamRoute>
        }
      />
      <Route
        path="/team/dashboard"
        element={
          <ProtectedTeamRoute requireInstructions requirePs>
            <Navigate to="/team/exam" replace />
          </ProtectedTeamRoute>
        }
      />
      <Route
        path="/team/rounds"
        element={
          <ProtectedTeamRoute requireInstructions requirePs>
            <RoundsOverview />
          </ProtectedTeamRoute>
        }
      />
      <Route
        path="/team/rounds/1"
        element={
          <ProtectedTeamRoute requireInstructions requirePs>
            <RoundDetails roundNumber={1} />
          </ProtectedTeamRoute>
        }
      />
      <Route
        path="/team/rounds/2"
        element={
          <ProtectedTeamRoute requireInstructions requirePs>
            <RoundDetails roundNumber={2} />
          </ProtectedTeamRoute>
        }
      />
      <Route
        path="/team/rounds/3"
        element={
          <ProtectedTeamRoute requireInstructions requirePs>
            <RoundDetails roundNumber={3} />
          </ProtectedTeamRoute>
        }
      />
      <Route
        path="/team/rounds/1/submit"
        element={
          <ProtectedTeamRoute requireInstructions requirePs>
            <SubmissionPage roundNumber={1} />
          </ProtectedTeamRoute>
        }
      />
      <Route
        path="/team/rounds/2/submit"
        element={
          <ProtectedTeamRoute requireInstructions requirePs>
            <SubmissionPage roundNumber={2} />
          </ProtectedTeamRoute>
        }
      />
      <Route
        path="/team/rounds/3/submit"
        element={
          <ProtectedTeamRoute requireInstructions requirePs>
            <SubmissionPage roundNumber={3} />
          </ProtectedTeamRoute>
        }
      />
      <Route
        path="/team/rounds/:roundId/submit"
        element={
          <ProtectedTeamRoute requireInstructions requirePs>
            <SubmissionPage />
          </ProtectedTeamRoute>
        }
      />
      <Route
        path="/team/rounds/:roundId/submit/success"
        element={
          <ProtectedTeamRoute requireInstructions requirePs>
            <SubmissionSuccess />
          </ProtectedTeamRoute>
        }
      />
      <Route
        path="/team/submissions"
        element={
          <ProtectedTeamRoute requireInstructions requirePs>
            <SubmissionHistory />
          </ProtectedTeamRoute>
        }
      />
      <Route
        path="/team/rounds/:roundId"
        element={
          <ProtectedTeamRoute requireInstructions requirePs>
            <RoundDetails />
          </ProtectedTeamRoute>
        }
      />

      {/* Organizer / Admin Portal Routes (Step 7) */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin/dashboard"
        element={
          <AdminGuarded>
            <AdminDashboard />
          </AdminGuarded>
        }
      />
      <Route
        path="/admin/instructions"
        element={
          <AdminGuarded>
            <InstructionsManagement />
          </AdminGuarded>
        }
      />
      <Route
        path="/admin/teams"
        element={
          <AdminGuarded>
            <TeamManagement />
          </AdminGuarded>
        }
      />
      <Route
        path="/admin/credentials"
        element={
          <AdminGuarded>
            <CredentialManagement />
          </AdminGuarded>
        }
      />
      <Route
        path="/admin/problem-statements"
        element={
          <AdminGuarded>
            <PSManagement />
          </AdminGuarded>
        }
      />
      <Route
        path="/admin/scheduling"
        element={
          <AdminGuarded>
            <PSScheduling />
          </AdminGuarded>
        }
      />
      <Route
        path="/admin/rounds"
        element={
          <AdminGuarded>
            <RoundManagement />
          </AdminGuarded>
        }
      />
      <Route
        path="/admin/activity-links"
        element={
          <AdminGuarded>
            <ActivityLinkManagement />
          </AdminGuarded>
        }
      />
      <Route
        path="/admin/submission-settings"
        element={
          <AdminGuarded>
            <SubmissionSettings />
          </AdminGuarded>
        }
      />
      <Route
        path="/admin/submissions"
        element={
          <AdminGuarded>
            <SubmissionMonitoring />
          </AdminGuarded>
        }
      />
      <Route
        path="/admin/timestamps"
        element={
          <AdminGuarded>
            <TimestampRecords />
          </AdminGuarded>
        }
      />
      <Route
        path="/admin/announcements"
        element={
          <AdminGuarded>
            <AnnouncementsManagement />
          </AdminGuarded>
        }
      />
      <Route path="/admin" element={<Navigate to="/admin/login" replace />} />

      {/* Participant Portal Route Redirect & Legacy Placeholder */}
      <Route path="/participant" element={<Navigate to="/login" replace />} />
      <Route
        path="/participant/*"
        element={
          <PublicLayout>
            <ParticipantPlaceholderPage />
          </PublicLayout>
        }
      />

      {/* Organizer Portal Route Redirect & Legacy Placeholder */}
      <Route path="/organizer" element={<Navigate to="/admin/login" replace />} />
      <Route
        path="/organizer/*"
        element={
          <PublicLayout>
            <OrganizerPlaceholderPage />
          </PublicLayout>
        }
      />

      <Route path="/home" element={<Navigate to="/login" replace />} />
      <Route
        path="*"
        element={
          <PublicLayout>
            <NotFoundPage />
          </PublicLayout>
        }
      />
    </Routes>
  );
}
