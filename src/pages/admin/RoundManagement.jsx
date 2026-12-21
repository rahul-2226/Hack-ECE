import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Layers, Save, ShieldAlert } from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
} from '../../components/ui';
import { useAdmin } from '../../context/AdminContext';
import {
  evaluateSequentialRounds,
  validateSequentialRoundSchedules,
} from '../../utils/roundUtils';
import {
  dateTimeInputsToEpoch,
  epochToDateTimeInputs,
} from '../../utils/adminUtils';
import { formatScheduleDateTime } from '../../utilities/dateFormat';
import { cn } from '../../utilities/cn';

/**
 * Three-Round Configuration Management page at /admin/rounds.
 * Preserves exactly 3 independent rounds with customizable details and schedules.
 */
export function RoundManagement() {
  const { now, rounds, updateRound } = useAdmin();
  const [selectedRoundId, setSelectedRoundId] = useState(
    () => rounds[0]?.id || 'round-1'
  );

  const activeRound =
    rounds.find((r) => r.id === selectedRoundId) || rounds[0];

  const [name, setName] = useState('');
  const [platformLabel, setPlatformLabel] = useState('');
  const [isExternalExam, setIsExternalExam] = useState(false);
  const [embedMode, setEmbedMode] = useState('iframe');
  const [shortDescription, setShortDescription] = useState('');
  const [detailedDescription, setDetailedDescription] = useState('');
  const [objective, setObjective] = useState('');
  const [instructionsText, setInstructionsText] = useState('');
  const [techReqText, setTechReqText] = useState('');
  const [criteriaText, setCriteriaText] = useState('');
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('');
  const [enabled, setEnabled] = useState(true);
  const [error, setError] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    if (!activeRound) return;
    setError('');
    setSavedMsg('');
    setName(activeRound.name || '');
    setPlatformLabel(activeRound.platformLabel || '');
    setIsExternalExam(Boolean(activeRound.isExternalExam));
    setEmbedMode(activeRound.embedMode || 'iframe');
    setShortDescription(activeRound.shortDescription || '');
    setDetailedDescription(activeRound.detailedDescription || '');
    setObjective(activeRound.objective || '');
    setInstructionsText((activeRound.instructions || []).join('\n'));
    setTechReqText((activeRound.technicalRequirements || []).join('\n'));
    setCriteriaText(
      (activeRound.evaluationCriteria || [])
        .map((c) => `${c.criterion} | ${c.weight}`)
        .join('\n')
    );
    const sIn = epochToDateTimeInputs(activeRound.startsAt);
    const eIn = epochToDateTimeInputs(activeRound.endsAt);
    setStartDate(sIn.date);
    setStartTime(sIn.time);
    setEndDate(eIn.date);
    setEndTime(eIn.time);
    setEnabled(activeRound.enabled !== false);
  }, [activeRound?.id]);

  const handleSave = (event) => {
    event.preventDefault();
    setError('');
    setSavedMsg('');

    if (!name.trim()) {
      setError('Round name is required.');
      return;
    }

    const startsAt = dateTimeInputsToEpoch(startDate, startTime);
    const endsAt = dateTimeInputsToEpoch(endDate, endTime);
    if (Number.isNaN(startsAt) || Number.isNaN(endsAt)) {
      setError('Please enter valid start and end dates/times.');
      return;
    }
    if (endsAt <= startsAt) {
      setError('Round end date/time must be after start date/time.');
      return;
    }

    const instructions = instructionsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const technicalRequirements = techReqText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const evaluationCriteria = criteriaText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const [criterion, weight] = line.split('|').map((s) => s.trim());
        return { criterion, weight: weight || '—' };
      });

    updateRound(activeRound.id, {
      name: name.trim(),
      title: `ROUND ${activeRound.number} — ${name.trim()}`,
      platformLabel: platformLabel.trim() || activeRound.platformLabel,
      isExternalExam,
      embedMode,
      shortDescription: shortDescription.trim(),
      detailedDescription: detailedDescription.trim(),
      objective: objective.trim(),
      instructions,
      technicalRequirements,
      evaluationCriteria,
      startsAt,
      endsAt,
      enabled,
    });

    setSavedMsg(`Saved configuration for Round ${activeRound.number}.`);
  };

  return (
    <AdminLayout>
      <section className="rounded-2xl liquid-glass p-6 shadow-xs">
        <Badge variant="primary" dot className="mb-2">
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          3 Independent Rounds
        </Badge>
        <h1 className="font-display text-2xl font-bold text-[#04182e]">
          Round Management &amp; Timeline
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Customize details, objectives, instructions, and independent start/end
          schedules for all three rounds.
        </p>
      </section>

      {/* Sequential Timeline Bar */}
      <section aria-label="Three round timeline" className="grid gap-4 lg:grid-cols-3">
        {evaluateSequentialRounds(now, rounds, []).map((r) => {
          const isSelected = r.id === activeRound?.id;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedRoundId(r.id)}
              className={cn(
                'rounded-2xl border p-4 text-left transition-all cursor-pointer',
                isSelected
                  ? 'border-[#0e61ba] bg-blue-50/40 ring-1 ring-[#0e61ba]/30'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#0e61ba]">
                  ROUND {r.number}
                </span>
                <Badge
                  variant={
                    r.windowState === 'ACTIVE'
                      ? 'cyan'
                      : r.windowState === 'UPCOMING' || r.windowState === 'LOCKED'
                      ? 'neutral'
                      : r.windowState === 'DISABLED'
                      ? 'warning'
                      : 'danger'
                  }
                  dot
                >
                  {r.status}
                </Badge>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#04182e]">
                {r.name}
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                {formatScheduleDateTime(r.startsAt)} →{' '}
                {formatScheduleDateTime(r.endsAt)}
              </p>
            </button>
          );
        })}
      </section>

      {validateSequentialRoundSchedules(rounds).length > 0 && (
        <div className="space-y-1 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-950">
          <p className="inline-flex items-center gap-1.5 font-semibold">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            Schedule Overlap / Validation Warnings
          </p>
          {validateSequentialRoundSchedules(rounds).map((w) => (
            <p key={w}>• {w}</p>
          ))}
        </div>
      )}

      <div className="flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50/45 px-4 py-3 text-xs text-slate-700">
        <ShieldAlert
          className="mt-0.5 h-4 w-4 shrink-0 text-[#0e61ba]"
          aria-hidden="true"
        />
        <span>
          <strong>Sequential Access Rule:</strong> Round 1 starts according to
          its schedule; Round 2 unlocks only after Round 1&apos;s scheduled end
          time AND Round 2&apos;s start time; Round 3 unlocks only after Round 2&apos;s
          scheduled end time AND Round 3&apos;s start time.
        </span>
      </div>

      {/* Round Editor Form */}
      {activeRound && (
        <Card>
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg">
              Edit Round {activeRound.number} Configuration
            </CardTitle>
            <CardDescription>
              Updates immediately reflect across the Participant Dashboard and
              Round Details pages.
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleSave} noValidate>
            <CardContent className="space-y-4">
              {error && (
                <div className="animate-error-in rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              {savedMsg && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>{savedMsg}</span>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-3">
                <Input
                  label="Round Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <Input
                  label="Platform Label"
                  placeholder="e.g. CompCarta EDA Cloud"
                  value={platformLabel}
                  onChange={(e) => setPlatformLabel(e.target.value)}
                />
                <div className="flex flex-col justify-end gap-2 pb-0.5">
                  <label className="flex h-10 w-full items-center gap-2 rounded-lg border border-slate-200 bg-[#f0f7ff] px-3 text-xs font-medium text-[#04182e] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={enabled}
                      onChange={(e) => setEnabled(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-[#0e61ba]"
                    />
                    <span>Enable Round Access</span>
                  </label>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex items-center gap-2.5 rounded-xl border border-blue-100 bg-blue-50/40 px-3.5 py-2.5 text-xs font-medium text-[#04182e] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isExternalExam}
                    onChange={(e) => setIsExternalExam(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#0e61ba]"
                  />
                  <span>
                    External Exam Mode (e.g. CompCarta EDA Cloud)
                  </span>
                </label>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#f0f7ff] px-3.5 py-2 text-xs">
                  <span className="font-medium text-[#04182e]">
                    Website Display Mode
                  </span>
                  <select
                    value={embedMode}
                    onChange={(e) => setEmbedMode(e.target.value)}
                    className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-[#04182e]"
                  >
                    <option value="iframe">Embed in Viewer (with Fallback)</option>
                    <option value="external_only">External New Tab Only</option>
                  </select>
                </div>
              </div>

              <Input
                label="Short Description"
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#04182e]">
                    Detailed Description
                  </label>
                  <textarea
                    rows={3}
                    value={detailedDescription}
                    onChange={(e) => setDetailedDescription(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 p-3 text-sm text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#04182e]">
                    Activity Objective
                  </label>
                  <textarea
                    rows={3}
                    value={objective}
                    onChange={(e) => setObjective(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 p-3 text-sm text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                  />
                </div>
              </div>

              {/* Independent Start / End Schedule */}
              <div className="grid gap-4 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-4 sm:grid-cols-2 lg:grid-cols-4">
                <Input
                  label="Start Date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
                <Input
                  label="Start Time"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  required
                />
                <Input
                  label="End Date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
                <Input
                  label="End Time"
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#04182e]">
                    Instructions (1 per line)
                  </label>
                  <textarea
                    rows={4}
                    value={instructionsText}
                    onChange={(e) => setInstructionsText(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 p-3 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#04182e]">
                    Technical Requirements (1 per line)
                  </label>
                  <textarea
                    rows={4}
                    value={techReqText}
                    onChange={(e) => setTechReqText(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 p-3 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#04182e]">
                    Evaluation Criteria (Name | Weight)
                  </label>
                  <textarea
                    rows={4}
                    value={criteriaText}
                    onChange={(e) => setCriteriaText(e.target.value)}
                    placeholder="Design Quality | 40%"
                    className="w-full rounded-lg border border-slate-200 p-3 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                  />
                </div>
              </div>
            </CardContent>

            <CardFooter>
              <span className="text-xs text-slate-500">
                Changes saved to local browser storage
              </span>
              <Button type="submit" variant="primary" leftIcon={Save}>
                Save Round Configuration
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}
    </AdminLayout>
  );
}
