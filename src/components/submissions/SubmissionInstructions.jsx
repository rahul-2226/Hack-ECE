import React from 'react';
import { CalendarClock, CheckCircle2, FileCheck2, Info, Lock } from 'lucide-react';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui';
import { RoundCountdown, RoundStatusBadge } from '../rounds';
import { formatScheduleDateTime } from '../../utilities/dateFormat';

/**
 * Displays Round Information + Submission Instructions alongside live schedule state.
 */
export function SubmissionInstructions({ round, config }) {
  if (!round || !config) return null;

  const fileCfg = config.fileUpload;

  return (
    <div className="space-y-6">
      {/* A. Round Information Card */}
      <Card>
        <CardHeader className="border-b border-slate-100 pb-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#0e61ba]">
                <CalendarClock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <CardTitle className="text-base">{round.name}</CardTitle>
                <p className="text-xs text-slate-500">Round 0{round.number} Window</p>
              </div>
            </div>
            <RoundStatusBadge status={round.roundStatus || round.status} />
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <CardDescription className="text-xs leading-relaxed">
            {round.shortDescription}
          </CardDescription>

          <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">Scheduled End Time</span>
              <span className="font-mono font-semibold text-[#04182e]">
                {formatScheduleDateTime(round.endsAt)}
              </span>
            </div>
          </div>

          <RoundCountdown
            windowState={round.windowState}
            remainingMs={round.remainingMs}
            countdownLabel={round.countdownLabel}
          />
        </CardContent>
      </Card>

      {/* B. Submission Instructions Card */}
      <Card>
        <CardHeader className="border-b border-slate-100 pb-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-50 text-[#3f85d1]">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <CardTitle className="text-base">
                  Submission Instructions
                </CardTitle>
                <p className="text-xs text-slate-500">
                  Deliverables, Limits &amp; Rules
                </p>
              </div>
            </div>
            <Badge variant={config.allowResubmission ? 'cyan' : 'neutral'}>
              {config.allowResubmission ? 'Resubmission ON' : 'Single Submit'}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 text-xs">
          <div className="space-y-2 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">Required Deliverables</span>
              <span className="font-semibold text-[#04182e]">
                {round.deliverableType}
              </span>
            </div>

            {fileCfg?.enabled ? (
              <>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Accepted Formats</span>
                  <span className="font-mono font-medium text-[#0e61ba]">
                    {fileCfg.allowedExtensions.join(', ')}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">File Size &amp; Count</span>
                  <span className="font-medium text-[#04182e]">
                    Max {fileCfg.maxFiles} file(s), {fileCfg.maxFileSizeMb} MB each
                  </span>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500">Submission Mode</span>
                <span className="font-medium text-[#04182e]">
                  Verified URL(s) &amp; Technical Summary
                </span>
              </div>
            )}

            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">Resubmission Policy</span>
              <span className="inline-flex items-center gap-1 font-medium text-[#04182e]">
                {!config.allowResubmission && (
                  <Lock className="h-3 w-3 text-slate-400" aria-hidden="true" />
                )}
                {config.allowResubmission
                  ? 'Allowed before deadline'
                  : 'Locked after confirmation'}
              </span>
            </div>
          </div>

          <div>
            <h4 className="mb-2 font-semibold uppercase tracking-wider text-slate-500 text-[11px]">
              Submission Guidelines
            </h4>
            <ul className="space-y-2">
              {config.guidelines.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2 text-slate-600 leading-relaxed"
                >
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3f85d1]"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50/45 p-3 text-[11px] leading-relaxed text-slate-700">
            <Info
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0e61ba]"
              aria-hidden="true"
            />
            <span>
              Deadline enforcement and submission timestamps are simulated locally
              using your browser clock for frontend demonstration only.
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
