import React, { useState } from 'react';
import { Bell, Calendar, Pencil, Plus, Trash2 } from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import {
  AdminConfirmationModal,
  AdminFormModal,
} from '../../components/admin';
import { Badge, Button, Card, CardContent, Input } from '../../components/ui';
import { useAdmin } from '../../context/AdminContext';

/**
 * Organizer Announcements Management page at /admin/announcements.
 * Changes reflect immediately in the Participant Exam Portal notifications modal.
 */
export function AnnouncementsManagement() {
  const {
    announcements,
    createAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
  } = useAdmin();

  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [important, setImportant] = useState(true);
  const [error, setError] = useState('');
  const [deletingItem, setDeletingItem] = useState(null);

  const openCreate = () => {
    setEditingItem(null);
    setTitle('');
    setDescription('');
    setImportant(true);
    setError('');
    setFormOpen(true);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setTitle(item.title);
    setDescription(item.description);
    setImportant(Boolean(item.important));
    setError('');
    setFormOpen(true);
  };

  const handleSave = (event) => {
    event.preventDefault();
    setError('');
    if (!title.trim() || !description.trim()) {
      setError('Both title and message description are required.');
      return;
    }

    if (editingItem) {
      updateAnnouncement(editingItem.id, {
        title: title.trim(),
        description: description.trim(),
        important,
      });
    } else {
      createAnnouncement({ title, description, important });
    }
    setFormOpen(false);
  };

  return (
    <AdminLayout>
      <section className="flex flex-col justify-between gap-4 rounded-2xl liquid-glass p-6 shadow-xs sm:flex-row sm:items-center">
        <div>
          <Badge variant="cyan" dot className="mb-2">
            <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            Examination Notices
          </Badge>
          <h1 className="font-display text-2xl font-bold text-[#04182e]">
            Announcements Management
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Publish and update announcements displayed in the Participant
            Examination Portal.
          </p>
        </div>

        <Button variant="primary" size="md" leftIcon={Plus} onClick={openCreate}>
          Publish Announcement
        </Button>
      </section>

      {announcements.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-sm text-slate-500">
            No announcements published yet.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {announcements.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-semibold text-[#04182e]">
                      {item.title}
                    </h2>
                    {item.important && (
                      <Badge variant="cyan" dot>
                        Important
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Published: {item.publishedAt}</span>
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={Pencil}
                    onClick={() => openEdit(item)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDeletingItem(item)}
                    className="text-red-600 hover:bg-red-50 hover:text-red-700"
                    aria-label="Delete announcement"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <AdminFormModal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSave}
        title={editingItem ? 'Edit Announcement' : 'Publish Announcement'}
        submitLabel={editingItem ? 'Save Changes' : 'Publish'}
        size="md"
      >
        {error && (
          <div className="animate-error-in rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        <Input
          label="Announcement Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[#04182e]">
            Message *
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-slate-200 p-3 text-sm text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
          />
        </div>

        <label className="flex items-center gap-2 text-sm font-medium text-[#04182e] cursor-pointer">
          <input
            type="checkbox"
            checked={important}
            onChange={(e) => setImportant(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-[#0e61ba]"
          />
          <span>Mark as Important Notice</span>
        </label>
      </AdminFormModal>

      <AdminConfirmationModal
        isOpen={Boolean(deletingItem)}
        onClose={() => setDeletingItem(null)}
        onConfirm={() => {
          deleteAnnouncement(deletingItem.id);
          setDeletingItem(null);
        }}
        title="Delete Announcement"
        message={
          deletingItem
            ? `Remove "${deletingItem.title}" from participant announcements?`
            : ''
        }
      />
    </AdminLayout>
  );
}
