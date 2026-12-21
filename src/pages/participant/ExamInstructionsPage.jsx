import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Compass,
  Cpu,
  ExternalLink,
  FileCheck2,
  LogOut,
  Monitor,
  ShieldCheck,
} from 'lucide-react';
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '../../components/ui';
import { useEventData } from '../../context/EventDataContext';
import { clearTeamSession, getTeamSession } from '../../services/mockAuth';
import { formatScheduleDateTime } from '../../utilities/dateFormat';

/**
 * Stage 2: Examination Instructions and Rules (/team/instructions).
 * Participants must acknowledge all instructions before proceeding to Problem Statements.
 */
export function ExamInstructionsPage() {
  const navigate = useNavigate();
  const session = getTeamSession();
  const {
    examInstructions,
    rounds,
    instructionsAckMap,
    acknowledgeInstructions,
    hasAcknowledgedInstructions,
  } = useEventData();

  const teamId = session?.teamId || 'TEAM000';
  const alreadyAck = hasAcknowledgedInstructions(teamId);
  const ackRecord = instructionsAckMap[teamId] || null;
  const requireAck = examInstructions?.requireAcknowledgement !== false;

  const [checked, setChecked] = useState(alreadyAck || !requireAck);

  const handleContinue = () => {
    if (requireAck && !checked) return;
    if (!alreadyAck) {
      acknowledgeInstructions(teamId);
    }
    navigate('/team/problem-statements', { replace: true });
  };

  const handleLogout = () => {
    clearTeamSession();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-transparent text-[#04182e]">
      {/* Compact Exam Top Bar */}
      <header className="liquid-glass-subtle sticky top-0 z-30 border-b border-[#a8caf0]/55">
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1c1b19] text-[#fbf9f5]">
              <Cpu className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-bold text-[#04182e]">
                ECE Examination Portal
              </p>
              <p className="text-[10px] font-medium text-slate-500">
                Stage 2 of 5 • Examination Instructions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Badge variant="primary" dot>
              {teamId} • {session?.teamName || 'Team'}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              leftIcon={LogOut}
              onClick={handleLogout}
              className="h-8 px-2.5 text-xs"
            >
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1440px] space-y-5 px-5 py-6 sm:px-8 lg:px-10">
        {/* Title Banner */}
        <section className="rounded-2xl liquid-glass p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <Badge variant="cyan" dot>
                Mandatory Pre-Exam Briefing
              </Badge>
              <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#04182e]">
                {examInstructions.examTitle}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {examInstructions.organizerNote} • {examInstructions.eventDuration}
              </p>
            </div>

            {alreadyAck && ackRecord && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs text-emerald-800">
                <p className="inline-flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Acknowledged
                </p>
                <p className="mt-0.5 font-mono text-[11px]">
                  {ackRecord.formattedTimestamp}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Examination Rules & Important Instructions */}
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardHeader className="border-b border-slate-100 pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <BookOpen className="h-4 w-4 text-[#0e61ba]" />
                Examination Rules
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <ul className="space-y-2.5 text-xs leading-relaxed text-slate-700">
                {(examInstructions.generalRules || []).map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0e61ba]" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b border-slate-100 pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <ShieldCheck className="h-4 w-4 text-[#3f85d1]" />
                Important Instructions
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <ul className="space-y-2.5 text-xs leading-relaxed text-slate-700">
                {(examInstructions.importantInstructions || []).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3f85d1]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Round-Wise Schedule Table */}
        <Card>
          <CardHeader className="border-b border-slate-100 pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <CalendarClock className="h-4 w-4 text-[#0e61ba]" />
              Round-Wise Sequential Examination Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
                <thead className="bg-[#f0f7ff] font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3 whitespace-nowrap">Round</th>
                    <th className="px-5 py-3 whitespace-nowrap">Title</th>
                    <th className="px-5 py-3 whitespace-nowrap">Start Date &amp; Time</th>
                    <th className="px-5 py-3 whitespace-nowrap">End Date &amp; Time</th>
                    <th className="px-5 py-3">Unlock Policy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {rounds.map((r) => (
                    <tr key={r.id}>
                      <td className="px-5 py-3 whitespace-nowrap font-mono font-bold text-[#1c1b19]">
                        ROUND {r.number}
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap font-semibold text-[#1c1b19]">
                        {r.title}
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap font-mono text-slate-700">
                        {formatScheduleDateTime(r.startsAt)}
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap font-mono text-slate-700">
                        {formatScheduleDateTime(r.endsAt)}
                      </td>
                      <td className="px-5 py-3 text-slate-600">
                        {r.number === 1
                          ? 'Opens at Round 1 start time'
                          : `Unlocks after Round ${r.number - 1} end time & Round ${r.number} start`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* PS Selection, External Website, Submission, Tech & Disqualification Rules */}
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardHeader className="border-b border-slate-100 pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Compass className="h-4 w-4 text-[#0e61ba]" />
                Problem Statement &amp; External Platforms
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-4 text-xs leading-relaxed text-slate-700">
              <div>
                <p className="font-semibold text-[#04182e]">
                  PS Selection Process
                </p>
                <p className="mt-1">{examInstructions.psSelectionProcess}</p>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <p className="inline-flex items-center gap-1.5 font-semibold text-[#04182e]">
                  <ExternalLink className="h-3.5 w-3.5 text-[#3f85d1]" />
                  External Website Usage
                </p>
                <p className="mt-1">{examInstructions.externalWebsiteRules}</p>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <p className="inline-flex items-center gap-1.5 font-semibold text-[#04182e]">
                  <FileCheck2 className="h-3.5 w-3.5 text-[#0e61ba]" />
                  Submission &amp; Timestamp Policy
                </p>
                <p className="mt-1">{examInstructions.submissionRules}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b border-slate-100 pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Monitor className="h-4 w-4 text-[#3f85d1]" />
                Technical &amp; Disqualification Rules
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-4 text-xs leading-relaxed text-slate-700">
              <div>
                <p className="font-semibold text-[#04182e]">
                  Technical Requirements
                </p>
                <ul className="mt-1.5 space-y-1">
                  {(examInstructions.technicalRequirements || []).map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3f85d1]" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {examInstructions.disqualificationRules?.length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
                  <p className="inline-flex items-center gap-1.5 font-semibold text-amber-900">
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                    Disqualification Rules
                  </p>
                  <ul className="mt-1.5 space-y-1 text-amber-950">
                    {examInstructions.disqualificationRules.map((rule) => (
                      <li key={rule}>• {rule}</li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Acknowledgement Bar */}
        <section className="rounded-2xl border border-blue-200 bg-white p-5 shadow-xs">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <label
              htmlFor="instructions-ack-checkbox"
              className="flex items-start gap-3 text-sm font-medium text-[#04182e] cursor-pointer select-none"
            >
              <input
                id="instructions-ack-checkbox"
                type="checkbox"
                checked={checked}
                onChange={(e) => setChecked(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0e61ba] focus:ring-[#0e61ba]"
              />
              <span>I have read and understood all instructions.</span>
            </label>

            <Button
              variant="primaryCyan"
              size="lg"
              disabled={requireAck && !checked}
              rightIcon={ArrowRight}
              onClick={handleContinue}
              className="shrink-0"
            >
              Continue to Problem Statements
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
