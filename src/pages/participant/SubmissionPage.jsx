import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Hash,
  Lock,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import {
  DashboardProvider,
  SubmissionProvider,
  useDashboard,
  useSubmissions,
} from '../../context';
import { MinimalExamHeader } from '../../components/exam/MinimalExamHeader';
import {
  FileUpload,
  FinalConfirmationModal,
  SubmissionInstructions,
  SubmissionReview,
  TextSubmission,
  URLInput,
} from '../../components/submissions';
import { ActivityAccessCard } from '../../components/rounds';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../../components/ui';
import { findRoundByParam } from '../../utils/roundUtils';
import { isValidHttpUrl } from '../../utils/submissionUtils';

function SubmissionPageContent({ explicitRoundNumber }) {
  const { roundId } = useParams();
  const navigate = useNavigate();
  const { rounds, team, selectedProblemStatement } = useDashboard();
  const {
    demoUnlockedRounds,
    toggleDemoWindowOverride,
    isRoundSubmissionOpen,
    getLatestSubmissionForRound,
    getSubmissionConfigForRound,
    submitRoundDeliverables,
  } = useSubmissions();

  const targetParam = explicitRoundNumber ?? roundId;
  const round = findRoundByParam(rounds, targetParam);
  const config = round ? getSubmissionConfigForRound(round.id) : null;
  const existingSubmission = round ? getLatestSubmissionForRound(round.id) : null;

  const [files, setFiles] = useState([]);
  const [urls, setUrls] = useState({});
  const [description, setDescription] = useState('');
  const [confirmationChecked, setConfirmationChecked] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [verifyStage, setVerifyStage] = useState(0); // 0 = form, 1 = review, 2 = final confirm
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const isWindowOpen = round ? isRoundSubmissionOpen(round) : false;
  const isDemoOverridden = round ? Boolean(demoUnlockedRounds[round.id]) : false;
  const duplicateBlocked = Boolean(
    existingSubmission && config && !config.allowResubmission
  );
  const canInteractWithForm = isWindowOpen && !duplicateBlocked;

  const problemStatementId = selectedProblemStatement?.psId || 'Not Selected';

  const initialUrlState = useMemo(() => {
    const map = {};
    (config?.urlFields || []).forEach((f) => {
      map[f.id] = urls[f.id] ?? '';
    });
    return map;
  }, [config, urls]);

  if (!round || !config) {
    return (
      <div className="flex min-h-screen flex-col bg-transparent text-[#04182e]">
        <MinimalExamHeader />
        <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 sm:px-6">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-xl">Round Not Found</CardTitle>
              <CardDescription>
                No submission configuration exists for round &ldquo;
                {String(targetParam)}&rdquo;.
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-6">
              <Link to="/team/rounds">
                <Button variant="primary" leftIcon={ArrowLeft}>
                  Back to Rounds
                </Button>
              </Link>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  const handleUrlChange = (fieldId, nextValue) => {
    setUrls((prev) => ({ ...prev, [fieldId]: nextValue }));
    if (fieldErrors[fieldId]) {
      setFieldErrors((prev) => ({ ...prev, [fieldId]: '' }));
    }
  };

  const handleFilesChange = (nextFiles) => {
    setFiles(nextFiles);
    if (fieldErrors.files) {
      setFieldErrors((prev) => ({ ...prev, files: '' }));
    }
  };

  const handleDescriptionChange = (nextText) => {
    setDescription(nextText);
    if (fieldErrors.description) {
      setFieldErrors((prev) => ({ ...prev, description: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};

    if (config.fileUpload?.enabled && config.fileUpload.required) {
      if (files.length === 0) {
        errors.files = `Please attach at least 1 file (${config.fileUpload.allowedExtensions.join(', ')}).`;
      }
    }

    (config.urlFields || []).forEach((field) => {
      const raw = (urls[field.id] || '').trim();
      if (field.required && !raw) {
        errors[field.id] = `${field.label} is required.`;
      } else if (raw && !isValidHttpUrl(raw)) {
        errors[field.id] =
          'Please enter a valid URL starting with http:// or https://.';
      }
    });

    if (config.textField?.enabled) {
      const trimmed = description.trim();
      const minLen = config.textField.minLength || 0;
      const maxLen = config.textField.maxLength || 1500;

      if (config.textField.required && !trimmed) {
        errors.description = `${config.textField.label} is required.`;
      } else if (trimmed && minLen > 0 && trimmed.length < minLen) {
        errors.description = `Please write at least ${minLen} characters (currently ${trimmed.length}).`;
      } else if (description.length > maxLen) {
        errors.description = `Description exceeds the ${maxLen} character limit.`;
      }
    }

    if (config.confirmationOnly && !confirmationChecked) {
      errors.confirmationOnly =
        'Please confirm that your team has completed the round checkpoint before submitting.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleReviewClick = (event) => {
    event.preventDefault();
    if (!canInteractWithForm) return;
    setSubmitError('');

    if (!validateForm()) return;
    setVerifyStage(1);
  };

  const handleFinalConfirm = async () => {
    if (isSubmitting) return;
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const record = await submitRoundDeliverables({
        round,
        files,
        urls: initialUrlState,
        description,
      });

      setVerifyStage(0);
      navigate(`/team/rounds/${round.number}/submit/success`, {
        replace: true,
        state: { record },
      });
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to record submission.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-transparent text-[#04182e]">
      <MinimalExamHeader />

      <main className="mx-auto w-full max-w-[1600px] flex-1 space-y-6 px-5 py-7 sm:px-8 lg:px-10">
        {/* Page Header */}
        <section className="rounded-2xl liquid-glass p-6 shadow-xs sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link to={`/team/rounds/${round.number}`}>
              <Button variant="outline" size="sm" leftIcon={ArrowLeft}>
                Back to Round
              </Button>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="neutral">
                <Hash className="h-3 w-3" aria-hidden="true" />
                <span>{team.teamId}</span>
              </Badge>
              <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0e61ba]">
                Round 0{round.number}
              </span>
              <Badge variant="primary">PS: {problemStatementId}</Badge>
            </div>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0e61ba]">
              ECE Hackathon • Deliverable Submission
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#04182e] sm:text-3xl">
              Submit Deliverables — {round.name}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
              Complete the configured requirements below, review your submission,
              and confirm twice to record a client-generated demonstration
              timestamp.
            </p>
          </div>
        </section>

        {/* Two-column Workspace */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SubmissionInstructions round={round} config={config} />
          </div>

          <div className="lg:col-span-7 space-y-5">
            {round.isExternalExam ? (
              <ActivityAccessCard round={round} />
            ) : (
              <>
                {/* Schedule Disabled State (LOCKED, UPCOMING or TIME_COMPLETED) */}
                {!isWindowOpen && (
                  <Card
                    className={
                      round.windowState === 'TIME_COMPLETED' || round.windowState === 'CLOSED'
                        ? 'border-red-200 bg-red-50/50'
                        : 'border-slate-200 bg-white'
                    }
                  >
                    <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                      <div className="flex items-start gap-3">
                        {round.windowState === 'TIME_COMPLETED' || round.windowState === 'CLOSED' ? (
                          <AlertCircle
                            className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                            aria-hidden="true"
                          />
                        ) : (
                          <Clock
                            className="mt-0.5 h-5 w-5 shrink-0 text-slate-500"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <h2 className="text-sm font-bold text-[#04182e]">
                            {round.windowState === 'TIME_COMPLETED' || round.windowState === 'CLOSED'
                              ? 'Round Time Completed — Submission Closed'
                              : round.windowState === 'LOCKED'
                                ? `Round ${round.number} Sequentially Locked`
                                : 'Submission Window Not Open Yet'}
                          </h2>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {round.windowState === 'TIME_COMPLETED' || round.windowState === 'CLOSED'
                              ? 'The scheduled submission deadline for this round has passed, so submissions are disabled.'
                              : round.windowState === 'LOCKED'
                                ? `Round ${round.number} unlocks only after the previous round's scheduled end time passes.`
                                : 'This round has not started yet. Submissions will enable automatically when the round opens.'}
                          </p>
                        </div>
                      </div>

                      {round.windowState !== 'LOCKED' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleDemoWindowOverride(round.id)}
                          className="shrink-0"
                        >
                          Demo Preview: Simulate Open
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                )}

                {/* Active Demo Preview Override Indicator */}
                {isDemoOverridden && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-200 bg-cyan-50/70 px-4 py-3 text-xs text-cyan-900">
                    <span>
                      <strong>Frontend Demo Override Active:</strong> Window
                      unlocked in memory for UI testing of Round {round.number} form.
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleDemoWindowOverride(round.id)}
                    >
                      Restore Real Schedule
                    </Button>
                  </div>
                )}

                {/* Duplicate Submission Blocked Banner */}
                {duplicateBlocked && (
                  <Card className="border-emerald-200 bg-emerald-50/45">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="success" dot>
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Already Submitted
                        </Badge>
                        <span className="font-mono text-xs font-semibold text-[#0e61ba]">
                          {existingSubmission.submissionId}
                        </span>
                      </div>
                      <CardTitle className="mt-3 text-lg">
                        Submission Locked for Round {round.number}
                      </CardTitle>
                      <CardDescription>
                        A submission has already been recorded for team{' '}
                        <strong>{team.teamId}</strong> at{' '}
                        <span className="font-mono font-medium text-[#04182e]">
                          {existingSubmission.demoTimestampLabel}
                        </span>
                        . Resubmission is disabled for this round to prevent
                        accidental duplicates.
                      </CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <Link to="/team/submissions">
                        <Button variant="primary" size="sm">
                          View Submission History
                        </Button>
                      </Link>
                      <Link to={`/team/rounds/${round.number}`}>
                        <Button variant="outline" size="sm">
                          Back to Round
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                )}

                {/* Resubmission Allowed Notice */}
                {existingSubmission && config.allowResubmission && isWindowOpen && (
                  <div className="flex items-start gap-3 rounded-xl border border-cyan-200 bg-cyan-50/60 p-4 text-xs text-[#04182e]">
                    <RefreshCw
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#3f85d1]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">
                        Previous Submission Detected ({existingSubmission.submissionId})
                      </p>
                      <p className="mt-0.5 text-slate-600">
                        Resubmission is enabled for Round {round.number}. Submitting
                        a new package will record an updated{' '}
                        <strong>Resubmitted</strong> entry in your history.
                      </p>
                    </div>
                  </div>
                )}

                {/* Dynamic Submission Form */}
                <Card>
                  <CardHeader className="border-b border-slate-100 pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <CardTitle className="text-lg">
                          Submission Form — Round 0{round.number}
                        </CardTitle>
                        <CardDescription className="text-xs">
                          Fields below are rendered dynamically from this
                          round&apos;s configuration.
                        </CardDescription>
                      </div>
                      <Badge variant={canInteractWithForm ? 'cyan' : 'neutral'} dot>
                        {canInteractWithForm ? 'Accepting Input' : 'Form Disabled'}
                      </Badge>
                    </div>
                  </CardHeader>

                  <form onSubmit={handleReviewClick} noValidate>
                    <CardContent className="space-y-6">
                      {config.confirmationOnly && (
                        <div className="space-y-2 rounded-xl border border-blue-200/80 bg-blue-50/45 p-4">
                          <label className="flex items-start gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={confirmationChecked}
                              disabled={!canInteractWithForm}
                              onChange={(e) => {
                                setConfirmationChecked(e.target.checked);
                                if (fieldErrors.confirmationOnly) {
                                  setFieldErrors((prev) => ({
                                    ...prev,
                                    confirmationOnly: '',
                                  }));
                                }
                              }}
                              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0e61ba] focus:ring-[#0e61ba]"
                            />
                            <span className="text-sm font-medium text-[#04182e]">
                              Confirmation-Only Checkpoint: I confirm that our team
                              has completed the required Round {round.number}{' '}
                              activity and is ready to record our submission.
                            </span>
                          </label>
                          {fieldErrors.confirmationOnly && (
                            <p className="animate-error-in text-xs font-medium text-red-600">
                              {fieldErrors.confirmationOnly}
                            </p>
                          )}
                        </div>
                      )}

                      {config.fileUpload?.enabled && (
                        <FileUpload
                          config={config.fileUpload}
                          files={files}
                          onChange={handleFilesChange}
                          error={fieldErrors.files}
                          disabled={!canInteractWithForm}
                        />
                      )}

                      {(config.urlFields || []).map((field) => (
                        <URLInput
                          key={field.id}
                          field={field}
                          value={initialUrlState[field.id]}
                          onChange={handleUrlChange}
                          error={fieldErrors[field.id]}
                          disabled={!canInteractWithForm}
                        />
                      ))}

                      {config.textField?.enabled && (
                        <TextSubmission
                          config={config.textField}
                          value={description}
                          onChange={handleDescriptionChange}
                          error={fieldErrors.description}
                          disabled={!canInteractWithForm}
                        />
                      )}

                      <div className="flex items-start gap-2 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3 text-[11px] leading-relaxed text-slate-500">
                        <ShieldAlert
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0e61ba]"
                          aria-hidden="true"
                        />
                        <span>
                          Demo persistence note: Submitting saves metadata and a
                          client-generated timestamp in <code className="font-mono">localStorage</code>{' '}
                          only. File objects are never serialized or uploaded to a server.
                        </span>
                      </div>
                    </CardContent>

                    <CardFooter>
                      <Link to={`/team/rounds/${round.number}`}>
                        <Button variant="ghost" size="sm">
                          Cancel
                        </Button>
                      </Link>

                      <Button
                        type="submit"
                        variant="primary"
                        size="md"
                        disabled={!canInteractWithForm}
                        leftIcon={canInteractWithForm ? undefined : Lock}
                        rightIcon={canInteractWithForm ? ArrowRight : undefined}
                      >
                        Review Submission
                      </Button>
                    </CardFooter>
                  </form>
                </Card>
              </>
            )}
          </div>
        </div>
      </main>

      {/* Stage 1: First Verification Screen */}
      <SubmissionReview
        isOpen={verifyStage === 1}
        onEdit={() => setVerifyStage(0)}
        onContinue={() => setVerifyStage(2)}
        teamId={team.teamId}
        problemStatementId={problemStatementId}
        round={round}
        config={config}
        files={files}
        urls={initialUrlState}
        description={description}
      />

      {/* Stage 2: Second Final Confirmation Modal */}
      <FinalConfirmationModal
        isOpen={verifyStage === 2}
        onCancel={() => setVerifyStage(0)}
        onConfirm={handleFinalConfirm}
        isSubmitting={isSubmitting}
        error={submitError}
        teamId={team.teamId}
        problemStatementId={problemStatementId}
        round={round}
        config={config}
        files={files}
        urls={initialUrlState}
        description={description}
        isResubmission={Boolean(existingSubmission)}
      />
    </div>
  );
}

/**
 * Round Submission Page mounted at /team/rounds/1/submit, /2/submit, /3/submit.
 */
export function SubmissionPage({ roundNumber }) {
  return (
    <DashboardProvider>
      <SubmissionProvider>
        <SubmissionPageContent explicitRoundNumber={roundNumber} />
      </SubmissionProvider>
    </DashboardProvider>
  );
}
