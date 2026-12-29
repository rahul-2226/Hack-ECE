import React, { useMemo, useState } from 'react';
import { Eye, Pencil, Plus, Search, Trash2, Unlock, Users } from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import {
  AdminConfirmationModal,
  AdminDataTable,
  AdminFormModal,
} from '../../components/admin';
import { Badge, Button, Input, Modal } from '../../components/ui';
import { useAdmin } from '../../context/AdminContext';
import { generateNextTeamId } from '../../utils/adminUtils';

const EMPTY_FORM = {
  teamId: '',
  teamName: '',
  teamLeader: '',
  members: '',
  contactEmail: '',
  contactPhone: '',
  track: 'VLSI & Embedded Systems',
  institution: 'Department of ECE',
};

/**
 * Team Management page mounted at /admin/teams.
 * Passwords are intentionally excluded from normal team listing tables.
 */
export function TeamManagement() {
  const { teams, createTeam, updateTeam, deleteTeam, unlockTeamPs } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('teamId');

  const [formOpen, setFormOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState(null);
  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const [detailsTeam, setDetailsTeam] = useState(null);
  const [deletingTeam, setDeletingTeam] = useState(null);
  const [unlockingTeam, setUnlockingTeam] = useState(null);

  const filteredTeams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = teams.filter((team) => {
      if (q) {
        const hit =
          team.teamId.toLowerCase().includes(q) ||
          team.teamName.toLowerCase().includes(q) ||
          (team.teamLeader || '').toLowerCase().includes(q);
        if (!hit) return false;
      }

      if (statusFilter === 'PS_SELECTED' && !team.selectedPs) return false;
      if (statusFilter === 'PS_PENDING' && team.selectedPs) return false;
      if (statusFilter === 'CRED_ASSIGNED' && !team.credentialsAssigned)
        return false;

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'teamName') return a.teamName.localeCompare(b.teamName);
      if (sortBy === 'membersCount') return b.membersCount - a.membersCount;
      return a.teamId.localeCompare(b.teamId);
    });
  }, [teams, searchQuery, statusFilter, sortBy]);

  const openCreateModal = () => {
    setEditingTeam(null);
    setFormError('');
    setFormValues({
      ...EMPTY_FORM,
      teamId: generateNextTeamId(teams),
    });
    setFormOpen(true);
  };

  const openEditModal = (team) => {
    setEditingTeam(team);
    setFormError('');
    setFormValues({
      teamId: team.teamId,
      teamName: team.teamName,
      teamLeader: team.teamLeader || '',
      members: (team.members || []).join(', '),
      contactEmail: team.contactEmail || '',
      contactPhone: team.contactPhone || '',
      track: team.track || 'ECE Engineering',
      institution: team.institution || 'Department of ECE',
    });
    setFormOpen(true);
  };

  const handleSaveTeam = (event) => {
    event.preventDefault();
    setFormError('');

    if (!formValues.teamName.trim()) {
      setFormError('Team Name is required.');
      return;
    }
    if (!formValues.teamLeader.trim()) {
      setFormError('Team Leader name is required.');
      return;
    }
    if (!formValues.contactEmail.trim() || !formValues.contactEmail.includes('@')) {
      setFormError('Please enter a valid contact email.');
      return;
    }
    const membersList = formValues.members
      .split(',')
      .map((m) => m.trim())
      .filter(Boolean);
    if (membersList.length === 0) {
      setFormError('Please list at least one team member (comma-separated).');
      return;
    }

    try {
      if (editingTeam) {
        updateTeam(editingTeam.teamId, {
          teamName: formValues.teamName.trim(),
          teamLeader: formValues.teamLeader.trim(),
          members: membersList,
          contactEmail: formValues.contactEmail.trim(),
          contactPhone: formValues.contactPhone.trim(),
          track: formValues.track.trim(),
          institution: formValues.institution.trim(),
        });
      } else {
        createTeam({
          ...formValues,
          members: membersList,
        });
      }
      setFormOpen(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to save team.');
    }
  };

  const columns = [
    { key: 'teamId', label: 'Team ID' },
    { key: 'teamName', label: 'Team & Leader' },
    { key: 'ack', label: 'Instructions Ack' },
    { key: 'creds', label: 'Credentials' },
    { key: 'ps', label: 'Selected PS' },
    { key: 'rounds', label: 'Rounds' },
    { key: 'actions', label: 'Actions', align: 'right' },
  ];

  return (
    <AdminLayout>
      <section className="flex flex-col justify-between gap-4 rounded-2xl liquid-glass p-6 shadow-xs sm:flex-row sm:items-center">
        <div>
          <Badge variant="primary" dot className="mb-2">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            Team Directory
          </Badge>
          <h1 className="font-display text-2xl font-bold text-[#04182e]">
            Team Management
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Create, edit, search, and monitor registered ECE hackathon teams.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          leftIcon={Plus}
          onClick={openCreateModal}
        >
          Create Team
        </Button>
      </section>

      {/* Filters */}
      <section className="rounded-2xl liquid-glass p-5 shadow-xs">
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Input
              label="Search Teams"
              placeholder="Search by Team ID, Team Name, or Leader..."
              leftIcon={Search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="lg:col-span-3 space-y-1.5">
            <label className="block text-sm font-medium text-[#04182e]">
              Filter Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e] focus:border-[#0e61ba] focus:outline-none focus:ring-2 focus:ring-[#0e61ba]/20"
            >
              <option value="ALL">All Teams</option>
              <option value="PS_SELECTED">PS Selected</option>
              <option value="PS_PENDING">PS Not Selected</option>
              <option value="CRED_ASSIGNED">Credentials Assigned</option>
            </select>
          </div>

          <div className="lg:col-span-3 space-y-1.5">
            <label className="block text-sm font-medium text-[#04182e]">
              Sort Records
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e] focus:border-[#0e61ba] focus:outline-none focus:ring-2 focus:ring-[#0e61ba]/20"
            >
              <option value="teamId">Team ID (A–Z)</option>
              <option value="teamName">Team Name (A–Z)</option>
              <option value="membersCount">Member Count (High–Low)</option>
            </select>
          </div>
        </div>
      </section>

      {/* Table */}
      <AdminDataTable
        columns={columns}
        rows={filteredTeams}
        keyExtractor={(row) => row.teamId}
        emptyMessage="No teams match the current search or filter."
        renderRow={(team) => (
          <tr className="hover:bg-[#f0f7ff]/80">
            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-bold text-[#0e61ba]">
              {team.teamId}
            </td>
            <td className="px-5 py-4">
              <p className="font-semibold text-[#04182e]">{team.teamName}</p>
              <p className="text-xs text-slate-500">
                Leader: {team.teamLeader || '—'}
              </p>
            </td>
            <td className="whitespace-nowrap px-5 py-4 text-xs">
              {team.instructionsAck ? (
                <div>
                  <Badge variant="success" dot>
                    Acknowledged
                  </Badge>
                  <p className="mt-0.5 font-mono text-[10px] text-slate-500">
                    {team.instructionsAck.formattedTimestamp}
                  </p>
                </div>
              ) : (
                <Badge variant="neutral">Pending</Badge>
              )}
            </td>
            <td className="whitespace-nowrap px-5 py-4">
              <Badge variant={team.credentialsAssigned ? 'success' : 'warning'} dot>
                {team.credentialsAssigned ? 'Assigned' : 'Pending'}
              </Badge>
            </td>
            <td className="whitespace-nowrap px-5 py-4">
              {team.selectedPs ? (
                <div className="flex items-center gap-2">
                  <Badge variant="primary">{team.selectedPs.psId}</Badge>
                  <button
                    type="button"
                    onClick={() => setUnlockingTeam(team)}
                    title={`Unlock PS selection for ${team.teamId} to allow another chance`}
                    className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 transition-colors hover:bg-amber-100 cursor-pointer"
                  >
                    <Unlock className="h-3 w-3" aria-hidden="true" />
                    Unlock
                  </button>
                </div>
              ) : (
                <Badge variant="neutral">Not Selected</Badge>
              )}
            </td>
            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-[#04182e]">
              {team.completedRoundsCount} / {team.totalRounds}
            </td>
            <td className="whitespace-nowrap px-5 py-4 text-right">
              <div className="inline-flex items-center gap-1.5">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setDetailsTeam(team)}
                  aria-label={`View ${team.teamId}`}
                >
                  <Eye className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openEditModal(team)}
                  aria-label={`Edit ${team.teamId}`}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setDeletingTeam(team)}
                  aria-label={`Delete ${team.teamId}`}
                  className="text-red-600 hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </td>
          </tr>
        )}
      />

      {/* Create / Edit Modal */}
      <AdminFormModal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSaveTeam}
        title={editingTeam ? `Edit Team (${editingTeam.teamId})` : 'Create New Team'}
        description="Team details are saved locally in frontend demo storage."
        submitLabel={editingTeam ? 'Update Team' : 'Create Team'}
      >
        {formError && (
          <div className="animate-error-in rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {formError}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Team ID"
            value={formValues.teamId}
            onChange={(e) =>
              setFormValues((p) => ({ ...p, teamId: e.target.value }))
            }
            disabled={Boolean(editingTeam)}
            required
          />
          <Input
            label="Team Name"
            placeholder="e.g. Quantum Embedded"
            value={formValues.teamName}
            onChange={(e) =>
              setFormValues((p) => ({ ...p, teamName: e.target.value }))
            }
            required
          />
          <Input
            label="Team Leader"
            placeholder="Full name"
            value={formValues.teamLeader}
            onChange={(e) =>
              setFormValues((p) => ({ ...p, teamLeader: e.target.value }))
            }
            required
          />
          <Input
            label="ECE Track"
            placeholder="e.g. VLSI & Embedded Systems"
            value={formValues.track}
            onChange={(e) =>
              setFormValues((p) => ({ ...p, track: e.target.value }))
            }
          />
          <Input
            label="Contact Email (Mock)"
            type="email"
            placeholder="leader@ece-demo.edu"
            value={formValues.contactEmail}
            onChange={(e) =>
              setFormValues((p) => ({ ...p, contactEmail: e.target.value }))
            }
            required
          />
          <Input
            label="Contact Phone (Mock)"
            placeholder="+91 98000 00000"
            value={formValues.contactPhone}
            onChange={(e) =>
              setFormValues((p) => ({ ...p, contactPhone: e.target.value }))
            }
          />
        </div>

        <Input
          label="Team Members (comma-separated)"
          placeholder="Rahul Verma, Ananya Nair, Karthik Rao"
          value={formValues.members}
          onChange={(e) =>
            setFormValues((p) => ({ ...p, members: e.target.value }))
          }
          required
        />
      </AdminFormModal>

      {/* Details Modal */}
      <Modal
        isOpen={Boolean(detailsTeam)}
        onClose={() => setDetailsTeam(null)}
        title={detailsTeam ? `${detailsTeam.teamName} (${detailsTeam.teamId})` : ''}
        description="Registered team profile (passwords are managed separately in Team Credentials)."
        size="md"
        footer={
          <Button variant="primary" onClick={() => setDetailsTeam(null)}>
            Close
          </Button>
        }
      >
        {detailsTeam && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-[#f0f7ff] p-4">
              <div>
                <p className="text-slate-400">Team Leader</p>
                <p className="mt-0.5 font-semibold text-[#04182e]">
                  {detailsTeam.teamLeader || '—'}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Track</p>
                <p className="mt-0.5 font-semibold text-[#04182e]">
                  {detailsTeam.track}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Email (Mock)</p>
                <p className="mt-0.5 font-mono text-[#04182e]">
                  {detailsTeam.contactEmail || '—'}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Phone (Mock)</p>
                <p className="mt-0.5 font-mono text-[#04182e]">
                  {detailsTeam.contactPhone || '—'}
                </p>
              </div>
            </div>

            <div>
              <p className="font-semibold text-[#04182e]">
                Members ({detailsTeam.membersCount})
              </p>
              <ul className="mt-1.5 list-disc pl-5 space-y-1 text-slate-600">
                {(detailsTeam.members || []).map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>

            <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
              <div>
                <p className="text-slate-400">Selected Problem Statement</p>
                <p className="mt-1 font-semibold text-[#04182e]">
                  {detailsTeam.selectedPs
                    ? `${detailsTeam.selectedPs.psId} — ${detailsTeam.selectedPs.title}`
                    : 'Not Selected'}
                </p>
              </div>
              {detailsTeam.selectedPs && (
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={Unlock}
                  onClick={() => {
                    setUnlockingTeam(detailsTeam);
                    setDetailsTeam(null);
                  }}
                >
                  Unlock PS
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation */}
      <AdminConfirmationModal
        isOpen={Boolean(deletingTeam)}
        onClose={() => setDeletingTeam(null)}
        onConfirm={() => {
          deleteTeam(deletingTeam.teamId);
          setDeletingTeam(null);
        }}
        title="Delete Team"
        message={
          deletingTeam
            ? `Are you sure you want to remove ${deletingTeam.teamId} (${deletingTeam.teamName}) from this frontend demo workspace?`
            : ''
        }
      />

      {/* Unlock PS Selection Confirmation (Admin Only) */}
      <AdminConfirmationModal
        isOpen={Boolean(unlockingTeam)}
        onClose={() => setUnlockingTeam(null)}
        onConfirm={() => {
          unlockTeamPs(unlockingTeam.teamId);
          setUnlockingTeam(null);
        }}
        title="Unlock Problem Statement Selection"
        confirmLabel="Unlock & Give Another Chance"
        variant="primary"
        message={
          unlockingTeam
            ? `Unlock ${unlockingTeam.selectedPs?.psId || 'the selected PS'} for ${unlockingTeam.teamId} (${unlockingTeam.teamName})? This clears their current lock and lets the team select and double-confirm a Problem Statement again.`
            : ''
        }
      />
    </AdminLayout>
  );
}
