import React, { useMemo, useState } from 'react';
import {
  Compass,
  Eye,
  Pencil,
  Plus,
  Power,
  Search,
  Trash2,
} from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import {
  AdminConfirmationModal,
  AdminDataTable,
  AdminFormModal,
} from '../../components/admin';
import { Badge, Button, Input, Modal } from '../../components/ui';
import { useAdmin } from '../../context/AdminContext';
import { PS_CATEGORIES, PS_DIFFICULTIES } from '../../data/mockProblemStatements';
import { generateNextPsId } from '../../utils/adminUtils';

const EMPTY_PS = {
  id: '',
  title: '',
  shortDescription: '',
  fullDescription: '',
  expectedSolution: '',
  category: PS_CATEGORIES[0],
  difficulty: PS_DIFFICULTIES[1],
  technicalRequirements: '',
  evaluationCriteria: '',
  enabled: true,
};

/**
 * Problem Statement Management page at /admin/problem-statements.
 */
export function PSManagement() {
  const {
    problemStatements,
    createProblemStatement,
    updateProblemStatement,
    deleteProblemStatement,
  } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState('ALL');

  const [formOpen, setFormOpen] = useState(false);
  const [editingPs, setEditingPs] = useState(null);
  const [formValues, setFormValues] = useState(EMPTY_PS);
  const [formError, setFormError] = useState('');

  const [detailsPs, setDetailsPs] = useState(null);
  const [deletingPs, setDeletingPs] = useState(null);

  const filteredList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return problemStatements.filter((ps) => {
      if (q) {
        const hit =
          ps.id.toLowerCase().includes(q) || ps.title.toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (categoryFilter !== 'ALL' && ps.category !== categoryFilter)
        return false;
      if (difficultyFilter !== 'ALL' && ps.difficulty !== difficultyFilter)
        return false;
      return true;
    });
  }, [problemStatements, searchQuery, categoryFilter, difficultyFilter]);

  const openCreate = () => {
    setEditingPs(null);
    setFormError('');
    setFormValues({
      ...EMPTY_PS,
      id: generateNextPsId(problemStatements),
    });
    setFormOpen(true);
  };

  const openEdit = (ps) => {
    setEditingPs(ps);
    setFormError('');
    setFormValues({
      id: ps.id,
      title: ps.title,
      shortDescription: ps.shortDescription,
      fullDescription: ps.fullDescription,
      expectedSolution: ps.expectedSolution,
      category: ps.category,
      difficulty: ps.difficulty,
      technicalRequirements: (ps.technicalRequirements || []).join('\n'),
      evaluationCriteria: (ps.evaluationCriteria || []).join('\n'),
      enabled: ps.enabled !== false,
    });
    setFormOpen(true);
  };

  const handleSave = (event) => {
    event.preventDefault();
    setFormError('');

    if (!formValues.title.trim()) {
      setFormError('Title is required.');
      return;
    }
    if (!formValues.shortDescription.trim()) {
      setFormError('Short description is required.');
      return;
    }
    if (!formValues.fullDescription.trim()) {
      setFormError('Full description is required.');
      return;
    }

    const techReqs = formValues.technicalRequirements
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const evalCriteria = formValues.evaluationCriteria
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      if (editingPs) {
        updateProblemStatement(editingPs.id, {
          title: formValues.title.trim(),
          shortDescription: formValues.shortDescription.trim(),
          fullDescription: formValues.fullDescription.trim(),
          expectedSolution: formValues.expectedSolution.trim(),
          category: formValues.category,
          difficulty: formValues.difficulty,
          technicalRequirements: techReqs,
          evaluationCriteria: evalCriteria,
          enabled: formValues.enabled,
        });
      } else {
        createProblemStatement({
          ...formValues,
          technicalRequirements: techReqs,
          evaluationCriteria: evalCriteria,
        });
      }
      setFormOpen(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to save PS.');
    }
  };

  const columns = [
    { key: 'id', label: 'PS ID' },
    { key: 'title', label: 'Title & Summary' },
    { key: 'category', label: 'Category' },
    { key: 'difficulty', label: 'Difficulty' },
    { key: 'enabled', label: 'Availability' },
    { key: 'actions', label: 'Actions', align: 'right' },
  ];

  return (
    <AdminLayout>
      <section className="flex flex-col justify-between gap-4 rounded-2xl liquid-glass p-6 shadow-xs sm:flex-row sm:items-center">
        <div>
          <Badge variant="primary" dot className="mb-2">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            Challenge Catalog
          </Badge>
          <h1 className="font-display text-2xl font-bold text-[#04182e]">
            Problem Statement Management
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Create, edit, or toggle Problem Statements. Changes update the
            participant catalog immediately.
          </p>
        </div>

        <Button variant="primary" size="md" leftIcon={Plus} onClick={openCreate}>
          Create PS
        </Button>
      </section>

      <section className="rounded-2xl liquid-glass p-5 shadow-xs">
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Input
              label="Search PS"
              placeholder="Search by PS ID or title..."
              leftIcon={Search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="lg:col-span-3 space-y-1.5">
            <label className="block text-sm font-medium text-[#04182e]">
              Category
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e] focus:border-[#0e61ba] focus:outline-none focus:ring-2 focus:ring-[#0e61ba]/20"
            >
              <option value="ALL">All Categories</option>
              {PS_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="lg:col-span-3 space-y-1.5">
            <label className="block text-sm font-medium text-[#04182e]">
              Difficulty
            </label>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e] focus:border-[#0e61ba] focus:outline-none focus:ring-2 focus:ring-[#0e61ba]/20"
            >
              <option value="ALL">All Difficulties</option>
              {PS_DIFFICULTIES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <AdminDataTable
        columns={columns}
        rows={filteredList}
        keyExtractor={(ps) => ps.id}
        emptyMessage="No Problem Statements match your filters."
        renderRow={(ps) => {
          const isEnabled = ps.enabled !== false;
          return (
            <tr className="hover:bg-[#f0f7ff]/80">
              <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-bold text-[#0e61ba]">
                {ps.id}
              </td>
              <td className="max-w-md px-5 py-4">
                <p className="font-semibold text-[#04182e]">{ps.title}</p>
                <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                  {ps.shortDescription}
                </p>
              </td>
              <td className="whitespace-nowrap px-5 py-4">
                <Badge variant="neutral">{ps.category}</Badge>
              </td>
              <td className="whitespace-nowrap px-5 py-4">
                <Badge variant="cyan">{ps.difficulty}</Badge>
              </td>
              <td className="whitespace-nowrap px-5 py-4">
                <button
                  type="button"
                  onClick={() =>
                    updateProblemStatement(ps.id, { enabled: !isEnabled })
                  }
                  className="inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Badge variant={isEnabled ? 'success' : 'danger'} dot>
                    {isEnabled ? 'Enabled' : 'Disabled'}
                  </Badge>
                </button>
              </td>
              <td className="whitespace-nowrap px-5 py-4 text-right">
                <div className="inline-flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDetailsPs(ps)}
                    aria-label={`View ${ps.id}`}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      updateProblemStatement(ps.id, { enabled: !isEnabled })
                    }
                    aria-label={`Toggle availability ${ps.id}`}
                  >
                    <Power className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEdit(ps)}
                    aria-label={`Edit ${ps.id}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDeletingPs(ps)}
                    aria-label={`Delete ${ps.id}`}
                    className="text-red-600 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </td>
            </tr>
          );
        }}
      />

      {/* Create / Edit Modal */}
      <AdminFormModal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSave}
        title={
          editingPs
            ? `Edit Problem Statement (${editingPs.id})`
            : 'Create Problem Statement'
        }
        submitLabel={editingPs ? 'Save Changes' : 'Create PS'}
      >
        {formError && (
          <div className="animate-error-in rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {formError}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-3">
          <Input
            label="PS ID"
            value={formValues.id}
            onChange={(e) =>
              setFormValues((p) => ({ ...p, id: e.target.value }))
            }
            disabled={Boolean(editingPs)}
            required
          />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-[#04182e]">
              Category
            </label>
            <select
              value={formValues.category}
              onChange={(e) =>
                setFormValues((p) => ({ ...p, category: e.target.value }))
              }
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e]"
            >
              {PS_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-[#04182e]">
              Difficulty
            </label>
            <select
              value={formValues.difficulty}
              onChange={(e) =>
                setFormValues((p) => ({ ...p, difficulty: e.target.value }))
              }
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e]"
            >
              {PS_DIFFICULTIES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Input
          label="Title"
          value={formValues.title}
          onChange={(e) =>
            setFormValues((p) => ({ ...p, title: e.target.value }))
          }
          required
        />

        <Input
          label="Short Description"
          value={formValues.shortDescription}
          onChange={(e) =>
            setFormValues((p) => ({ ...p, shortDescription: e.target.value }))
          }
          required
        />

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[#04182e]">
            Full Description *
          </label>
          <textarea
            rows={3}
            value={formValues.fullDescription}
            onChange={(e) =>
              setFormValues((p) => ({ ...p, fullDescription: e.target.value }))
            }
            className="w-full rounded-lg border border-slate-200 p-3 text-sm text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
          />
        </div>

        <Input
          label="Expected Solution"
          value={formValues.expectedSolution}
          onChange={(e) =>
            setFormValues((p) => ({ ...p, expectedSolution: e.target.value }))
          }
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-[#04182e]">
              Technical Requirements (one per line)
            </label>
            <textarea
              rows={3}
              value={formValues.technicalRequirements}
              onChange={(e) =>
                setFormValues((p) => ({
                  ...p,
                  technicalRequirements: e.target.value,
                }))
              }
              className="w-full rounded-lg border border-slate-200 p-3 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-[#04182e]">
              Evaluation Criteria (one per line)
            </label>
            <textarea
              rows={3}
              value={formValues.evaluationCriteria}
              onChange={(e) =>
                setFormValues((p) => ({
                  ...p,
                  evaluationCriteria: e.target.value,
                }))
              }
              className="w-full rounded-lg border border-slate-200 p-3 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
            />
          </div>
        </div>
      </AdminFormModal>

      {/* View Details Modal */}
      <Modal
        isOpen={Boolean(detailsPs)}
        onClose={() => setDetailsPs(null)}
        title={detailsPs ? `${detailsPs.id} — ${detailsPs.title}` : ''}
        size="lg"
        footer={
          <Button variant="primary" onClick={() => setDetailsPs(null)}>
            Close
          </Button>
        }
      >
        {detailsPs && (
          <div className="space-y-4 text-xs leading-relaxed">
            <div className="flex flex-wrap gap-2">
              <Badge variant="neutral">{detailsPs.category}</Badge>
              <Badge variant="cyan">{detailsPs.difficulty}</Badge>
              <Badge variant={detailsPs.enabled !== false ? 'success' : 'danger'}>
                {detailsPs.enabled !== false ? 'Enabled' : 'Disabled'}
              </Badge>
            </div>
            <p className="text-sm text-slate-700">{detailsPs.fullDescription}</p>
            <div>
              <p className="font-semibold text-[#04182e]">Expected Solution</p>
              <p className="mt-1 text-slate-600">{detailsPs.expectedSolution}</p>
            </div>
            <div>
              <p className="font-semibold text-[#04182e]">
                Technical Requirements
              </p>
              <ul className="mt-1 list-disc pl-5 space-y-1 text-slate-600">
                {(detailsPs.technicalRequirements || []).map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
            </div>
            {detailsPs.evaluationCriteria?.length > 0 && (
              <div>
                <p className="font-semibold text-[#04182e]">
                  Evaluation Criteria
                </p>
                <ul className="mt-1 list-disc pl-5 space-y-1 text-slate-600">
                  {detailsPs.evaluationCriteria.map((crit) => (
                    <li key={crit}>{crit}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </Modal>

      <AdminConfirmationModal
        isOpen={Boolean(deletingPs)}
        onClose={() => setDeletingPs(null)}
        onConfirm={() => {
          deleteProblemStatement(deletingPs.id);
          setDeletingPs(null);
        }}
        title="Delete Problem Statement"
        message={
          deletingPs
            ? `Delete ${deletingPs.id} (${deletingPs.title}) from the shared Problem Statement catalog?`
            : ''
        }
      />
    </AdminLayout>
  );
}
