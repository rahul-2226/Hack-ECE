import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  RefreshCw,
  Search,
  ShieldAlert,
} from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { AdminDataTable, AdminFormModal } from '../../components/admin';
import { Badge, Button, Input } from '../../components/ui';
import { useAdmin } from '../../context/AdminContext';
import { generateDemoPassword } from '../../utils/adminUtils';

/**
 * Dedicated Demo Credential Management interface at /admin/credentials.
 */
export function CredentialManagement() {
  const { rawTeams, assignOrRegenerateCredentials } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [revealedIds, setRevealedIds] = useState({});
  const [copiedTeamId, setCopiedTeamId] = useState('');

  const [assignModalTeam, setAssignModalTeam] = useState(null);
  const [customPassword, setCustomPassword] = useState('');

  const filteredTeams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rawTeams;
    return rawTeams.filter(
      (t) =>
        t.teamId.toLowerCase().includes(q) ||
        t.teamName.toLowerCase().includes(q)
    );
  }, [rawTeams, searchQuery]);

  const toggleReveal = (teamId) => {
    setRevealedIds((prev) => ({ ...prev, [teamId]: !prev[teamId] }));
  };

  const handleCopy = async (team) => {
    const text = `Team ID: ${team.teamId}\nPassword: ${team.password}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored if clipboard blocked in non-HTTPS test context.
    }
    setCopiedTeamId(team.teamId);
    window.setTimeout(() => setCopiedTeamId(''), 1800);
  };

  const openAssignModal = (team) => {
    setAssignModalTeam(team);
    setCustomPassword(generateDemoPassword());
  };

  const handleSaveCredential = (event) => {
    event.preventDefault();
    if (!assignModalTeam || !customPassword.trim()) return;
    assignOrRegenerateCredentials(assignModalTeam.teamId, customPassword);
    setAssignModalTeam(null);
  };

  const columns = [
    { key: 'teamId', label: 'Team ID' },
    { key: 'teamName', label: 'Team Name' },
    { key: 'status', label: 'Assignment Status' },
    { key: 'password', label: 'Demo Password' },
    { key: 'updated', label: 'Last Updated' },
    { key: 'actions', label: 'Actions', align: 'right' },
  ];

  return (
    <AdminLayout>
      <section className="rounded-2xl liquid-glass p-6 shadow-xs">
        <Badge variant="cyan" dot className="mb-2">
          <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
          Credential Provisioning
        </Badge>
        <h1 className="font-display text-2xl font-bold text-[#04182e]">
          Team Credential Management
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Assign, regenerate, and copy demonstration Team ID &amp; password pairs
          for participant login testing.
        </p>
      </section>

      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-900">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
        <span>
          <strong>Frontend Prototype Security Notice:</strong> Demo credentials
          shown here are stored locally in browser{' '}
          <code className="font-mono">localStorage</code> for hackathon UI
          demonstration only. Never manage or store real production passwords in
          frontend browser storage.
        </span>
      </div>

      <section className="rounded-2xl liquid-glass p-5 shadow-xs">
        <Input
          label="Search by Team ID or Name"
          placeholder="e.g. TEAM001, Silicon Pulse..."
          leftIcon={Search}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </section>

      <AdminDataTable
        columns={columns}
        rows={filteredTeams}
        keyExtractor={(row) => row.teamId}
        emptyMessage="No teams found matching that Team ID."
        renderRow={(team) => {
          const isRevealed = Boolean(revealedIds[team.teamId]);
          const isCopied = copiedTeamId === team.teamId;

          return (
            <tr className="hover:bg-[#f0f7ff]/80">
              <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-bold text-[#0e61ba]">
                {team.teamId}
              </td>
              <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#04182e]">
                {team.teamName}
              </td>
              <td className="whitespace-nowrap px-5 py-4">
                <Badge
                  variant={team.credentialsAssigned ? 'success' : 'warning'}
                  dot
                >
                  {team.credentialsAssigned ? 'Assigned' : 'Unassigned'}
                </Badge>
              </td>
              <td className="whitespace-nowrap px-5 py-4">
                <div className="inline-flex items-center gap-2 font-mono text-xs">
                  <span className="rounded-md border border-slate-200 bg-[#f0f7ff] px-2.5 py-1 text-[#04182e]">
                    {isRevealed ? team.password : '••••••••••'}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleReveal(team.teamId)}
                    aria-label={isRevealed ? 'Hide password' : 'Show password'}
                    className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-[#04182e] cursor-pointer"
                  >
                    {isRevealed ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </td>
              <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-slate-500">
                {team.credentialUpdatedAt || 'Initial Seed'}
              </td>
              <td className="whitespace-nowrap px-5 py-4 text-right">
                <div className="inline-flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={isCopied ? Check : Copy}
                    onClick={() => handleCopy(team)}
                  >
                    {isCopied ? 'Copied' : 'Copy'}
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    leftIcon={RefreshCw}
                    onClick={() => openAssignModal(team)}
                  >
                    Assign / Regenerate
                  </Button>
                </div>
              </td>
            </tr>
          );
        }}
      />

      <AdminFormModal
        isOpen={Boolean(assignModalTeam)}
        onClose={() => setAssignModalTeam(null)}
        onSubmit={handleSaveCredential}
        title={
          assignModalTeam
            ? `Assign Demo Credentials — ${assignModalTeam.teamId}`
            : ''
        }
        description="Updates take effect immediately on the participant /login page."
        submitLabel="Save Demo Password"
        size="md"
      >
        <div className="space-y-3">
          <Input
            label="Demo Password"
            value={customPassword}
            onChange={(e) => setCustomPassword(e.target.value)}
            required
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            leftIcon={RefreshCw}
            onClick={() => setCustomPassword(generateDemoPassword())}
          >
            Generate Another Password
          </Button>
        </div>
      </AdminFormModal>
    </AdminLayout>
  );
}
