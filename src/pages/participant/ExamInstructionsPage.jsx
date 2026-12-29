import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Cpu, LogOut } from 'lucide-react';
import { useEventData } from '../../context/EventDataContext';
import { clearTeamSession, getTeamSession } from '../../services/mockAuth';
import { formatScheduleDateTime } from '../../utilities/dateFormat';

/**
 * Stage 2: Examination Instructions and Rules (/team/instructions).
 * Split-screen flagship briefing layout: dark sapphire event timeline rail on
 * the left + crisp bright scrollable rules & declaration flow on the right.
 */
export function ExamInstructionsPage() {
  const navigate = useNavigate();
  const session = getTeamSession();
  const {
    examInstructions,
    rounds,
    acknowledgeInstructions,
    hasAcknowledgedInstructions,
  } = useEventData();

  const teamId = session?.teamId || 'TEAM000';
  const alreadyAck = hasAcknowledgedInstructions(teamId);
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
    <div className="flex min-h-screen flex-col lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* LEFT — Commanding Dark Sapphire Event Rail & Live Schedule Timeline */}
      <aside
        className="relative flex w-full shrink-0 flex-col justify-between overflow-hidden px-7 py-8 text-white sm:px-10 lg:w-[41%] lg:px-12 lg:py-10"
        style={{
          background:
            'radial-gradient(120% 90% at 15% 12%, #1346A8 0%, #0A2050 48%, #050E26 100%)',
        }}
      >
        {/* Subtle Chip / Trace Watermark */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 opacity-[0.07]"
          viewBox="0 0 200 200"
          fill="none"
        >
          <rect x="44" y="44" width="112" height="112" rx="14" stroke="#99F4EE" strokeWidth="2.5" />
          <rect x="64" y="64" width="72" height="72" rx="8" stroke="#99F4EE" strokeWidth="1.5" />
          {[68, 92, 116, 140].map((p) => (
            <React.Fragment key={p}>
              <line x1={p} y1="12" x2={p} y2="44" stroke="#99F4EE" strokeWidth="2.5" />
              <line x1={p} y1="156" x2={p} y2="188" stroke="#99F4EE" strokeWidth="2.5" />
              <line x1="12" y1={p} x2="44" y2={p} stroke="#99F4EE" strokeWidth="2.5" />
              <line x1="156" y1={p} x2="188" y2={p} stroke="#99F4EE" strokeWidth="2.5" />
            </React.Fragment>
          ))}
        </svg>

        {/* Top Bar: Brand + Logout */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#257BFF] text-white shadow-sm ring-1 ring-white/20">
              <Cpu className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-white/95">
              ECE Hackathon
            </span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-sky-100/90 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>

        {/* Center Title + Vertical Round Timeline */}
        <div className="relative z-10 my-10 space-y-8 lg:my-auto lg:py-8">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#56E0E8]">
              {teamId}
              {session?.teamName ? ` • ${session.teamName}` : ''}
            </p>
            <h1 className="mt-2.5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl">
              {examInstructions.examTitle}
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-sky-100/75">
              {examInstructions.organizerNote} • {examInstructions.eventDuration}
            </p>
          </div>

          {/* Vertical Sequential Round Timeline */}
          <div className="space-y-0 border-l border-sky-300/25 pl-6">
            {rounds.map((r, idx) => (
              <div
                key={r.id}
                className={idx === rounds.length - 1 ? 'relative' : 'relative pb-6'}
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1 flex h-2.5 w-2.5 rounded-full bg-[#35B6FF] ring-4 ring-[#0A2050]"
                />
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#56E0E8]">
                    Round {r.number}
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {r.title}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-sky-100/65">
                  {formatScheduleDateTime(r.startsAt)} — {formatScheduleDateTime(r.endsAt)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Subtle Note */}
        <p className="relative z-10 text-xs text-sky-100/50">
          Stage 2 of 5 • Pre-Examination Briefing
        </p>
      </aside>

      {/* RIGHT — Clean Bright Scrollable Rules & Declaration */}
      <main className="flex min-h-0 flex-1 flex-col bg-white">
        <div className="flex-1 overflow-y-auto px-7 py-10 sm:px-12 lg:px-16 lg:py-12">
          <div className="mx-auto max-w-2xl space-y-10">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#146EF5]">
                Before You Begin
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                Examination Rules &amp; Guidelines
              </h2>
            </div>

            {/* Examination Rules */}
            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#64748B]">
                01 • General Rules
              </h3>
              <ol className="space-y-3.5 text-sm leading-relaxed text-[#334155]">
                {(examInstructions.generalRules || examInstructions.rules || []).map((rule, idx) => (
                  <li key={rule} className="flex items-start gap-3.5">
                    <span className="mt-0.5 font-mono text-xs font-bold text-[#146EF5]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Important Instructions */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#64748B]">
                02 • Important Instructions
              </h3>
              <ul className="space-y-3 text-sm leading-relaxed text-[#334155]">
                {(examInstructions.importantInstructions || []).map((inst) => (
                  <li key={inst} className="flex items-start gap-3">
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#146EF5]">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{inst}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* PS & Platforms */}
            <section className="space-y-5 border-t border-slate-200 pt-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#64748B]">
                03 • Problem Statements &amp; Submissions
              </h3>
              <div className="space-y-4 text-sm leading-relaxed text-[#334155]">
                <div>
                  <p className="font-semibold text-[#0F172A]">
                    Problem Statement Selection
                  </p>
                  <p className="mt-1 text-[#475569]">
                    {examInstructions.psSelectionProcess}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#0F172A]">
                    External Platforms
                  </p>
                  <p className="mt-1 text-[#475569]">
                    {examInstructions.externalWebsiteRules}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#0F172A]">
                    Submissions &amp; Timestamps
                  </p>
                  <p className="mt-1 text-[#475569]">
                    {examInstructions.submissionRules}
                  </p>
                </div>
              </div>
            </section>

            {/* Technical & Conduct */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#64748B]">
                04 • Technical Requirements
              </h3>
              <ul className="space-y-2 text-sm text-[#475569]">
                {(examInstructions.technicalRequirements || []).map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#146EF5]" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>

              {examInstructions.disqualificationRules?.length > 0 && (
                <div className="mt-4 border-l-[3px] border-amber-500 bg-amber-50/70 px-4 py-3 text-sm text-amber-950">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    Disqualification Rules
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs leading-relaxed">
                    {examInstructions.disqualificationRules.map((rule) => (
                      <li key={rule}>— {rule}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          </div>
        </div>

        {/* Sticky Bottom Declaration Bar */}
        <footer className="shrink-0 border-t border-slate-200 bg-[#F8FAFC] px-7 py-4 sm:px-12 lg:px-16">
          <div className="mx-auto flex max-w-2xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <label
              htmlFor="instructions-ack-checkbox"
              className="flex items-center gap-3 text-sm font-medium text-[#0F172A] cursor-pointer select-none"
            >
              <input
                id="instructions-ack-checkbox"
                type="checkbox"
                checked={checked}
                onChange={(e) => setChecked(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-[#0D63F3] focus:ring-[#146EF5]"
              />
              <span>I have read and understood all instructions.</span>
            </label>

            <button
              type="button"
              disabled={requireAck && !checked}
              onClick={handleContinue}
              style={{
                backgroundImage:
                  requireAck && !checked
                    ? undefined
                    : 'linear-gradient(180deg, #257BFF 0%, #0D63F3 100%)',
                boxShadow:
                  requireAck && !checked
                    ? undefined
                    : 'inset 0 1px 0 rgba(255,255,255,0.35), 0 8px 18px -8px rgba(13,99,243,0.55)',
              }}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-300 px-6 text-sm font-semibold text-white transition-[filter,transform] hover:brightness-110 active:translate-y-[0.5px] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
            >
              <span>Continue to Problem Statements</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
