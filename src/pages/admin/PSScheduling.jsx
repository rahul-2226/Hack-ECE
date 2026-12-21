import React, { useState } from 'react';
import { CalendarClock, CheckCircle2, Edit3, Power } from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { AdminDataTable, AdminFormModal } from '../../components/admin';
import { Badge, Button, Input } from '../../components/ui';
import { useAdmin } from '../../context/AdminContext';
import { getPsWindowStatus } from '../../utils/selectionUtils';
import {
  dateTimeInputsToEpoch,
  epochToDateTimeInputs,
} from '../../utils/adminUtils';
import { formatScheduleDateTime } from '../../utilities/dateFormat';

const STATE_BADGE = {
  OPEN: 'success',
  UPCOMING: 'neutral',
  CLOSED: 'danger',
  DISABLED: 'warning',
};

const STATE_LABEL = {
  OPEN: 'Open',
  UPCOMING: 'Upcoming',
  CLOSED: 'Closed',
  DISABLED: 'Disabled',
};

/**
 * Problem Statement Selection Scheduling page at /admin/scheduling.
 */
export function PSScheduling() {
  const { now, problemStatements, updateProblemStatement } = useAdmin();

  const [editingPs, setEditingPs] = useState(null);
  const [openDate, setOpenDate] = useState('');
  const [openTime, setOpenTime] = useState('');
  const [closeDate, setCloseDate] = useState('');
  const [closeTime, setCloseTime] = useState('');
  const [enabled, setEnabled] = useState(true);
  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  const openScheduleModal = (ps) => {
    setEditingPs(ps);
    setError('');
    const openInputs = epochToDateTimeInputs(ps.opensAt);
    const closeInputs = epochToDateTimeInputs(ps.closesAt);
    setOpenDate(openInputs.date);
    setOpenTime(openInputs.time);
    setCloseDate(closeInputs.date);
    setCloseTime(closeInputs.time);
    setEnabled(ps.enabled !== false);
  };

  const handleSave = (event) => {
    event.preventDefault();
    setError('');

    const opensAt = dateTimeInputsToEpoch(openDate, openTime);
    const closesAt = dateTimeInputsToEpoch(closeDate, closeTime);

    if (Number.isNaN(opensAt) || Number.isNaN(closesAt)) {
      setError('Please enter valid opening and closing dates and times.');
      return;
    }

    if (closesAt <= opensAt) {
      setError('Closing date/time must be strictly after the opening date/time.');
      return;
    }

    updateProblemStatement(editingPs.id, { opensAt, closesAt, enabled });
    setSavedNotice(`Updated selection window for ${editingPs.id}.`);
    setEditingPs(null);
    window.setTimeout(() => setSavedNotice(''), 2500);
  };

  const columns = [
    { key: 'id', label: 'PS ID' },
    { key: 'title', label: 'Problem Statement' },
    { key: 'opensAt', label: 'Selection Opens' },
    { key: 'closesAt', label: 'Selection Closes' },
    { key: 'status', label: 'Window Status' },
    { key: 'actions', label: 'Actions', align: 'right' },
  ];

  return (
    <AdminLayout>
      <section className="rounded-2xl liquid-glass p-6 shadow-xs">
        <Badge variant="cyan" dot className="mb-2">
          <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
          Selection Windows
        </Badge>
        <h1 className="font-display text-2xl font-bold text-[#04182e]">
          Problem Statement Selection Scheduling
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Configure individual opening/closing windows and availability
          toggles for every Problem Statement.
        </p>
      </section>

      {savedNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          <span>{savedNotice}</span>
        </div>
      )}

      <AdminDataTable
        columns={columns}
        rows={problemStatements}
        keyExtractor={(ps) => ps.id}
        renderRow={(ps) => {
          const win = getPsWindowStatus(ps, now);
          const isEnabled = ps.enabled !== false;

          return (
            <tr className="hover:bg-[#f0f7ff]/80">
              <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-bold text-[#0e61ba]">
                {ps.id}
              </td>
              <td className="max-w-sm px-5 py-4">
                <p className="font-semibold text-[#04182e]">{ps.title}</p>
                <p className="text-xs text-slate-500">{ps.category}</p>
              </td>
              <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-slate-700">
                {formatScheduleDateTime(ps.opensAt)}
              </td>
              <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-slate-700">
                {formatScheduleDateTime(ps.closesAt)}
              </td>
              <td className="whitespace-nowrap px-5 py-4">
                <Badge variant={STATE_BADGE[win.state] || 'neutral'} dot>
                  {STATE_LABEL[win.state] || win.state}
                </Badge>
              </td>
              <td className="whitespace-nowrap px-5 py-4 text-right">
                <div className="inline-flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      updateProblemStatement(ps.id, { enabled: !isEnabled })
                    }
                    title={isEnabled ? 'Disable Selection' : 'Enable Selection'}
                  >
                    <Power className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={Edit3}
                    onClick={() => openScheduleModal(ps)}
                  >
                    Edit Window
                  </Button>
                </div>
              </td>
            </tr>
          );
        }}
      />

      <AdminFormModal
        isOpen={Boolean(editingPs)}
        onClose={() => setEditingPs(null)}
        onSubmit={handleSave}
        title={
          editingPs
            ? `Configure Selection Window — ${editingPs.id}`
            : ''
        }
        description="Closing time must be strictly after the opening time."
        submitLabel="Save Schedule"
        size="md"
      >
        {error && (
          <div className="animate-error-in rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Opening Date"
            type="date"
            value={openDate}
            onChange={(e) => setOpenDate(e.target.value)}
            required
          />
          <Input
            label="Opening Time"
            type="time"
            value={openTime}
            onChange={(e) => setOpenTime(e.target.value)}
            required
          />
          <Input
            label="Closing Date"
            type="date"
            value={closeDate}
            onChange={(e) => setCloseDate(e.target.value)}
            required
          />
          <Input
            label="Closing Time"
            type="time"
            value={closeTime}
            onChange={(e) => setCloseTime(e.target.value)}
            required
          />
        </div>

        <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#f0f7ff] p-3 text-sm font-medium text-[#04182e] cursor-pointer">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-[#0e61ba]"
          />
          <span>Enable selection for this Problem Statement</span>
        </label>
      </AdminFormModal>
    </AdminLayout>
  );
}
