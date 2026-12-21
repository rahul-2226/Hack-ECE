import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Save } from 'lucide-react';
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

/**
 * Organizer Instructions and Rules Configuration page at /admin/instructions.
 */
export function InstructionsManagement() {
  const { examInstructions, updateExamInstructions } = useAdmin();

  const [examTitle, setExamTitle] = useState(examInstructions.examTitle || '');
  const [eventDuration, setEventDuration] = useState(
    examInstructions.eventDuration || ''
  );
  const [organizerNote, setOrganizerNote] = useState(
    examInstructions.organizerNote || ''
  );
  const [requireAcknowledgement, setRequireAcknowledgement] = useState(
    examInstructions.requireAcknowledgement !== false
  );
  const [generalRulesText, setGeneralRulesText] = useState(
    (examInstructions.generalRules || []).join('\n')
  );
  const [importantText, setImportantText] = useState(
    (examInstructions.importantInstructions || []).join('\n')
  );
  const [psProcess, setPsProcess] = useState(
    examInstructions.psSelectionProcess || ''
  );
  const [closedInstructions, setClosedInstructions] = useState(
    examInstructions.closedWindowInstructions || ''
  );
  const [externalRules, setExternalRules] = useState(
    examInstructions.externalWebsiteRules || ''
  );
  const [submissionRules, setSubmissionRules] = useState(
    examInstructions.submissionRules || ''
  );
  const [techReqText, setTechReqText] = useState(
    (examInstructions.technicalRequirements || []).join('\n')
  );
  const [disqualifyText, setDisqualifyText] = useState(
    (examInstructions.disqualificationRules || []).join('\n')
  );
  const [savedNotice, setSavedNotice] = useState('');

  const toLines = (txt) =>
    txt
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

  const handleSave = (event) => {
    event.preventDefault();
    updateExamInstructions({
      examTitle: examTitle.trim(),
      eventDuration: eventDuration.trim(),
      organizerNote: organizerNote.trim(),
      requireAcknowledgement,
      generalRules: toLines(generalRulesText),
      importantInstructions: toLines(importantText),
      psSelectionProcess: psProcess.trim(),
      closedWindowInstructions: closedInstructions.trim(),
      externalWebsiteRules: externalRules.trim(),
      submissionRules: submissionRules.trim(),
      technicalRequirements: toLines(techReqText),
      disqualificationRules: toLines(disqualifyText),
    });
    setSavedNotice('Examination instructions and acknowledgement settings saved.');
    window.setTimeout(() => setSavedNotice(''), 2500);
  };

  return (
    <AdminLayout>
      <section className="rounded-2xl liquid-glass p-6 shadow-xs">
        <Badge variant="primary" dot className="mb-2">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          Stage 2 Briefing Control
        </Badge>
        <h1 className="font-display text-2xl font-bold text-[#04182e]">
          Instructions &amp; Rules Configuration
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Customize examination rules, acknowledgement enforcement, and closed-window
          guidance shown to participants at /team/instructions.
        </p>
      </section>

      {savedNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>{savedNotice}</span>
        </div>
      )}

      <Card>
        <CardHeader className="border-b border-slate-100 pb-4">
          <CardTitle className="text-lg">Examination Briefing Settings</CardTitle>
          <CardDescription>
            Changes update the participant briefing screen immediately.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSave} noValidate>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Examination Title"
                value={examTitle}
                onChange={(e) => setExamTitle(e.target.value)}
                required
              />
              <Input
                label="Event Duration Label"
                value={eventDuration}
                onChange={(e) => setEventDuration(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Organizer / Department Label"
                value={organizerNote}
                onChange={(e) => setOrganizerNote(e.target.value)}
              />
              <div className="flex items-end pb-0.5">
                <label className="flex h-10 w-full items-center gap-2.5 rounded-lg border border-slate-200 bg-[#f0f7ff] px-3.5 text-xs font-semibold text-[#04182e] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={requireAcknowledgement}
                    onChange={(e) => setRequireAcknowledgement(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#0e61ba]"
                  />
                  <span>
                    Require Instruction Acknowledgement Before Problem Statements
                  </span>
                </label>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#04182e]">
                  Examination Rules (1 per line)
                </label>
                <textarea
                  rows={4}
                  value={generalRulesText}
                  onChange={(e) => setGeneralRulesText(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 p-3 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#04182e]">
                  Important Instructions (1 per line)
                </label>
                <textarea
                  rows={4}
                  value={importantText}
                  onChange={(e) => setImportantText(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 p-3 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#04182e]">
                  PS Selection Process
                </label>
                <textarea
                  rows={3}
                  value={psProcess}
                  onChange={(e) => setPsProcess(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 p-3 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#04182e]">
                  Closed PS Window Instructions (If Team Misses Selection)
                </label>
                <textarea
                  rows={3}
                  value={closedInstructions}
                  onChange={(e) => setClosedInstructions(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 p-3 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#04182e]">
                  External Website Usage Rules
                </label>
                <textarea
                  rows={3}
                  value={externalRules}
                  onChange={(e) => setExternalRules(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 p-3 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#04182e]">
                  Submission &amp; Timestamp Rules
                </label>
                <textarea
                  rows={3}
                  value={submissionRules}
                  onChange={(e) => setSubmissionRules(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 p-3 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#04182e]">
                  Technical Requirements (1 per line)
                </label>
                <textarea
                  rows={3}
                  value={techReqText}
                  onChange={(e) => setTechReqText(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 p-3 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-[#04182e]">
                  Disqualification Rules (1 per line)
                </label>
                <textarea
                  rows={3}
                  value={disqualifyText}
                  onChange={(e) => setDisqualifyText(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 p-3 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                />
              </div>
            </div>
          </CardContent>

          <CardFooter>
            <span className="text-xs text-slate-500">
              Saved to shared EventDataContext &amp; localStorage
            </span>
            <Button type="submit" variant="primary" leftIcon={Save}>
              Save Instructions
            </Button>
          </CardFooter>
        </form>
      </Card>
    </AdminLayout>
  );
}
