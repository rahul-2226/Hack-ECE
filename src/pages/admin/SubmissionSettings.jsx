import React, { useEffect, useState } from 'react';
import { CheckCircle2, FileCheck2, Save } from 'lucide-react';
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
  dateTimeInputsToEpoch,
  epochToDateTimeInputs,
} from '../../utils/adminUtils';
import { cn } from '../../utilities/cn';

/**
 * Independent Submission Settings editor per round at /admin/submission-settings.
 */
export function SubmissionSettings() {
  const { rounds, submissionConfigs, updateRound, updateSubmissionConfig } =
    useAdmin();
  const [selectedRoundId, setSelectedRoundId] = useState(
    () => rounds[0]?.id || 'round-1'
  );

  const activeRound =
    rounds.find((r) => r.id === selectedRoundId) || rounds[0];
  const activeCfg = submissionConfigs[activeRound?.id];

  const [confirmationOnly, setConfirmationOnly] = useState(false);
  const [allowResubmission, setAllowResubmission] = useState(false);

  const [fileEnabled, setFileEnabled] = useState(false);
  const [fileRequired, setFileRequired] = useState(false);
  const [extensionsStr, setExtensionsStr] = useState('.pdf, .zip');
  const [maxFileSizeMb, setMaxFileSizeMb] = useState(10);
  const [maxFiles, setMaxFiles] = useState(1);

  const [urlEnabled, setUrlEnabled] = useState(false);
  const [urlRequired, setUrlRequired] = useState(false);
  const [urlLabel, setUrlLabel] = useState('External Project URL');

  const [textEnabled, setTextEnabled] = useState(true);
  const [textRequired, setTextRequired] = useState(false);
  const [minLength, setMinLength] = useState(0);
  const [maxLength, setMaxLength] = useState(1500);

  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('');

  const [error, setError] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    if (!activeRound || !activeCfg) return;
    setError('');
    setSavedMsg('');

    setConfirmationOnly(Boolean(activeCfg.confirmationOnly));
    setAllowResubmission(Boolean(activeCfg.allowResubmission));

    setFileEnabled(Boolean(activeCfg.fileUpload?.enabled));
    setFileRequired(Boolean(activeCfg.fileUpload?.required));
    setExtensionsStr(
      (activeCfg.fileUpload?.allowedExtensions || ['.pdf', '.zip']).join(', ')
    );
    setMaxFileSizeMb(activeCfg.fileUpload?.maxFileSizeMb || 10);
    setMaxFiles(activeCfg.fileUpload?.maxFiles || 2);

    const firstUrl = activeCfg.urlFields?.[0];
    setUrlEnabled(Boolean(firstUrl));
    setUrlRequired(Boolean(firstUrl?.required));
    setUrlLabel(firstUrl?.label || 'External Project URL');

    setTextEnabled(Boolean(activeCfg.textField?.enabled));
    setTextRequired(Boolean(activeCfg.textField?.required));
    setMinLength(activeCfg.textField?.minLength ?? 0);
    setMaxLength(activeCfg.textField?.maxLength ?? 1500);

    const sIn = epochToDateTimeInputs(activeRound.startsAt);
    const eIn = epochToDateTimeInputs(activeRound.endsAt);
    setStartDate(sIn.date);
    setStartTime(sIn.time);
    setEndDate(eIn.date);
    setEndTime(eIn.time);
  }, [activeRound?.id]);

  const applyPreset = (preset) => {
    if (preset === 'pdf_zip') {
      setConfirmationOnly(false);
      setFileEnabled(true);
      setFileRequired(true);
      setExtensionsStr('.pdf, .zip');
      setMaxFiles(2);
    } else if (preset === 'images_multi') {
      setConfirmationOnly(false);
      setFileEnabled(true);
      setFileRequired(true);
      setExtensionsStr('.pdf, .zip, .png, .jpg, .jpeg');
      setMaxFiles(5);
    } else if (preset === 'url_text') {
      setConfirmationOnly(false);
      setFileEnabled(false);
      setUrlEnabled(true);
      setUrlRequired(true);
      setTextEnabled(true);
      setTextRequired(true);
    } else if (preset === 'confirmation_only') {
      setConfirmationOnly(true);
      setFileEnabled(false);
      setUrlEnabled(false);
      setTextEnabled(false);
    }
  };

  const handleSave = (event) => {
    event.preventDefault();
    setError('');
    setSavedMsg('');

    const startsAt = dateTimeInputsToEpoch(startDate, startTime);
    const endsAt = dateTimeInputsToEpoch(endDate, endTime);
    if (Number.isNaN(startsAt) || Number.isNaN(endsAt) || endsAt <= startsAt) {
      setError('Submission deadline must be strictly after the start time.');
      return;
    }

    if (!confirmationOnly && !fileEnabled && !urlEnabled && !textEnabled) {
      setError(
        'Enable at least one deliverable input or select Confirmation-Only mode.'
      );
      return;
    }

    const parsedExtensions = extensionsStr
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
      .map((ext) => (ext.startsWith('.') ? ext : `.${ext}`));

    const allowedSubmissionTypes = [];
    if (confirmationOnly) allowedSubmissionTypes.push('confirmation_only');
    if (fileEnabled) {
      if (parsedExtensions.includes('.pdf')) allowedSubmissionTypes.push('pdf');
      if (parsedExtensions.includes('.zip')) allowedSubmissionTypes.push('zip');
      if (parsedExtensions.some((e) => ['.png', '.jpg', '.jpeg'].includes(e)))
        allowedSubmissionTypes.push('image');
      if (Number(maxFiles) > 1) allowedSubmissionTypes.push('multi_file');
    }
    if (urlEnabled) allowedSubmissionTypes.push('url');
    if (textEnabled) allowedSubmissionTypes.push('text');

    const nextConfig = {
      ...activeCfg,
      roundId: activeRound.id,
      roundNumber: activeRound.number,
      confirmationOnly,
      allowResubmission,
      allowedSubmissionTypes,
      fileUpload: fileEnabled
        ? {
            enabled: true,
            required: fileRequired,
            label:
              activeCfg?.fileUpload?.label ||
              `Round ${activeRound.number} Deliverable Files`,
            helperText: `Allowed formats: ${parsedExtensions.join(', ')}`,
            allowedExtensions:
              parsedExtensions.length > 0 ? parsedExtensions : ['.pdf'],
            maxFileSizeMb: Math.max(1, Number(maxFileSizeMb) || 10),
            maxFiles: Math.max(1, Number(maxFiles) || 1),
          }
        : null,
      urlFields: urlEnabled
        ? [
            {
              id: activeCfg?.urlFields?.[0]?.id || 'projectUrl',
              label: urlLabel.trim() || 'External Project URL',
              placeholder: 'https://example.com/your-team-project',
              required: urlRequired,
              helperText: 'Enter a valid http:// or https:// link.',
            },
            ...(activeCfg?.urlFields?.slice(1) || []),
          ]
        : [],
      textField: textEnabled
        ? {
            enabled: true,
            required: textRequired,
            label:
              activeCfg?.textField?.label || 'Technical Submission Summary',
            placeholder:
              activeCfg?.textField?.placeholder ||
              'Provide a concise summary of your deliverables...',
            minLength: Math.max(0, Number(minLength) || 0),
            maxLength: Math.max(50, Number(maxLength) || 1500),
          }
        : { enabled: false, required: false, minLength: 0, maxLength: 500 },
    };

    const acceptedTypes = [];
    if (confirmationOnly) acceptedTypes.push('Confirmation-Only Checkpoint');
    if (fileEnabled) acceptedTypes.push(`Files (${parsedExtensions.join(', ')})`);
    if (urlEnabled) acceptedTypes.push('External URL');
    if (textEnabled) acceptedTypes.push('Text Description');

    updateSubmissionConfig(activeRound.id, nextConfig);
    updateRound(activeRound.id, {
      startsAt,
      endsAt,
      deliverableType: acceptedTypes.join(' + '),
      submissionRequirements: {
        summary: confirmationOnly
          ? 'Confirmation-only checkpoint submission.'
          : acceptedTypes.join(', '),
        acceptedTypes,
        maxFiles: fileEnabled
          ? `Up to ${Math.max(1, Number(maxFiles) || 1)} file(s), ${Math.max(1, Number(maxFileSizeMb) || 10)} MB max`
          : 'No file upload required',
        notes: allowResubmission
          ? 'Resubmission allowed until deadline.'
          : 'Single submission locked after final confirmation.',
      },
    });

    setSavedMsg(`Saved submission settings for Round ${activeRound.number}.`);
  };

  return (
    <AdminLayout>
      <section className="rounded-2xl liquid-glass p-6 shadow-xs">
        <Badge variant="primary" dot className="mb-2">
          <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
          Configurable Intake Rules
        </Badge>
        <h1 className="font-display text-2xl font-bold text-[#04182e]">
          Submission Settings
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Configure submission types, validation rules, deadlines, and
          resubmission permissions per round. Changes reflect immediately in the
          participant submission form.
        </p>
      </section>

      {/* Round Switcher */}
      <div className="flex flex-wrap gap-2">
        {rounds.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setSelectedRoundId(r.id)}
            className={cn(
              'rounded-xl border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer',
              r.id === activeRound?.id
                ? 'border-[#0e61ba] bg-[#0e61ba] text-white'
                : 'border-slate-200 bg-white text-[#04182e] hover:bg-[#f0f7ff]'
            )}
          >
            Round {r.number}: {r.name}
          </button>
        ))}
      </div>

      {activeRound && (
        <Card>
          <CardHeader className="border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle className="text-lg">
                  Round 0{activeRound.number} Submission Configuration
                </CardTitle>
                <CardDescription>
                  Quick presets or fine-grained field customization
                </CardDescription>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => applyPreset('pdf_zip')}
                >
                  PDF / ZIP
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => applyPreset('images_multi')}
                >
                  Multi-File + Images
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => applyPreset('url_text')}
                >
                  URL + Text
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => applyPreset('confirmation_only')}
                >
                  Confirmation Only
                </Button>
              </div>
            </div>
          </CardHeader>

          <form onSubmit={handleSave} noValidate>
            <CardContent className="space-y-6">
              {error && (
                <div className="animate-error-in rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              {savedMsg && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>{savedMsg}</span>
                </div>
              )}

              {/* Global Round Policy */}
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#f0f7ff] p-3.5 text-sm font-medium text-[#04182e] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={confirmationOnly}
                    onChange={(e) => setConfirmationOnly(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#0e61ba]"
                  />
                  <span>Confirmation-Only Checkpoint Mode</span>
                </label>

                <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#f0f7ff] p-3.5 text-sm font-medium text-[#04182e] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={allowResubmission}
                    onChange={(e) => setAllowResubmission(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#0e61ba]"
                  />
                  <span>Allow Resubmission Before Deadline</span>
                </label>
              </div>

              {/* File Upload Config */}
              <div className="space-y-3 rounded-xl border border-slate-200/80 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="flex items-center gap-2 text-sm font-semibold text-[#04182e] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={fileEnabled}
                      onChange={(e) => setFileEnabled(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-[#0e61ba]"
                    />
                    <span>Enable File Uploads (PDF / ZIP / Images / Multi-File)</span>
                  </label>

                  {fileEnabled && (
                    <label className="flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={fileRequired}
                        onChange={(e) => setFileRequired(e.target.checked)}
                        className="h-3.5 w-3.5 rounded border-slate-300 text-[#0e61ba]"
                      />
                      <span>Required</span>
                    </label>
                  )}
                </div>

                {fileEnabled && (
                  <div className="grid gap-3.5 pt-2 sm:grid-cols-3">
                    <Input
                      label="Allowed Extensions"
                      placeholder=".pdf, .zip, .png, .jpg"
                      value={extensionsStr}
                      onChange={(e) => setExtensionsStr(e.target.value)}
                    />
                    <Input
                      label="Max File Size (MB)"
                      type="number"
                      min={1}
                      max={100}
                      value={maxFileSizeMb}
                      onChange={(e) => setMaxFileSizeMb(e.target.value)}
                    />
                    <Input
                      label="Max File Count"
                      type="number"
                      min={1}
                      max={10}
                      value={maxFiles}
                      onChange={(e) => setMaxFiles(e.target.value)}
                    />
                  </div>
                )}
              </div>

              {/* URL Config */}
              <div className="space-y-3 rounded-xl border border-slate-200/80 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="flex items-center gap-2 text-sm font-semibold text-[#04182e] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={urlEnabled}
                      onChange={(e) => setUrlEnabled(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-[#0e61ba]"
                    />
                    <span>Enable URL Submission</span>
                  </label>

                  {urlEnabled && (
                    <label className="flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={urlRequired}
                        onChange={(e) => setUrlRequired(e.target.checked)}
                        className="h-3.5 w-3.5 rounded border-slate-300 text-[#0e61ba]"
                      />
                      <span>Required</span>
                    </label>
                  )}
                </div>

                {urlEnabled && (
                  <Input
                    label="Primary URL Field Label"
                    value={urlLabel}
                    onChange={(e) => setUrlLabel(e.target.value)}
                  />
                )}
              </div>

              {/* Text Config */}
              <div className="space-y-3 rounded-xl border border-slate-200/80 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="flex items-center gap-2 text-sm font-semibold text-[#04182e] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={textEnabled}
                      onChange={(e) => setTextEnabled(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-[#0e61ba]"
                    />
                    <span>Enable Text Description</span>
                  </label>

                  {textEnabled && (
                    <label className="flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={textRequired}
                        onChange={(e) => setTextRequired(e.target.checked)}
                        className="h-3.5 w-3.5 rounded border-slate-300 text-[#0e61ba]"
                      />
                      <span>Required</span>
                    </label>
                  )}
                </div>

                {textEnabled && (
                  <div className="grid gap-3.5 pt-1 sm:grid-cols-2">
                    <Input
                      label="Minimum Characters"
                      type="number"
                      min={0}
                      value={minLength}
                      onChange={(e) => setMinLength(e.target.value)}
                    />
                    <Input
                      label="Maximum Characters"
                      type="number"
                      min={50}
                      value={maxLength}
                      onChange={(e) => setMaxLength(e.target.value)}
                    />
                  </div>
                )}
              </div>

              {/* Schedule Window */}
              <div className="grid gap-4 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-4 sm:grid-cols-2 lg:grid-cols-4">
                <Input
                  label="Submission Start Date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
                <Input
                  label="Submission Start Time"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                />
                <Input
                  label="Submission Deadline Date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
                <Input
                  label="Submission Deadline Time"
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                />
              </div>
            </CardContent>

            <CardFooter>
              <span className="text-xs text-slate-500">
                Updates apply immediately to /team/rounds/{activeRound.number}/submit
              </span>
              <Button type="submit" variant="primary" leftIcon={Save}>
                Save Submission Settings
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}
    </AdminLayout>
  );
}
