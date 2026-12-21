import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Lock } from 'lucide-react';
import { cn } from '../../utilities/cn';

/**
 * Fixed/sticky Left Problem Statement Panel (~35% width on desktop)
 * with independent internal scrolling and mobile collapse toggle.
 */
export function StickyProblemPanel({ lockedSelection, fullPs }) {
  const [mobileCollapsed, setMobileCollapsed] = useState(false);

  const psId = fullPs?.id || lockedSelection?.psId || 'PS';
  const title = fullPs?.title || lockedSelection?.title || 'Problem Statement';
  const category = fullPs?.category || lockedSelection?.category || 'ECE';
  const difficulty =
    fullPs?.difficulty || lockedSelection?.difficulty || 'Intermediate';
  const description =
    fullPs?.fullDescription ||
    lockedSelection?.description ||
    'No description available.';
  const expectedOutcome = fullPs?.expectedSolution || '';
  const requirements = fullPs?.technicalRequirements || [];
  const evaluationCriteria = fullPs?.evaluationCriteria || [];

  return (
    <aside
      aria-label="Problem Statement Panel"
      className="liquid-glass flex h-full flex-col rounded-2xl overflow-hidden"
    >
      {/* Compact Panel Header */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#a8caf0]/45 bg-[#f0f7ff]/75 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="rounded bg-[#0e61ba] px-1.5 py-0.5 font-mono text-[11px] font-bold text-white">
            {psId}
          </span>
          <span className="truncate text-xs font-bold text-[#04182e]">
            Problem Statement
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
            <Lock className="h-3 w-3" aria-hidden="true" />
            Locked
          </span>
          <button
            type="button"
            onClick={() => setMobileCollapsed((c) => !c)}
            aria-label={mobileCollapsed ? 'Expand problem statement' : 'Collapse problem statement'}
            className="inline-flex h-6 w-6 items-center justify-center rounded border border-slate-200 bg-white text-slate-600 lg:hidden"
          >
            {mobileCollapsed ? (
              <ChevronDown className="h-3.5 w-3.5" />
            ) : (
              <ChevronUp className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Independently Scrollable PS Content */}
      <div
        className={cn(
          'flex-1 space-y-4 overflow-y-auto p-4 text-xs leading-relaxed text-slate-700',
          mobileCollapsed && 'hidden lg:block'
        )}
      >
        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="rounded-md border border-[#a8caf0] bg-[#f0f7ff] px-2 py-0.5 font-medium text-[#09396b]">
              {category}
            </span>
            <span className="rounded-md border border-[#71a8e3]/70 bg-[#d4e4f7]/75 px-2 py-0.5 font-medium text-[#06284d]">
              {difficulty}
            </span>
          </div>
          <h1 className="mt-2 font-display text-base font-bold text-[#04182e] leading-snug">
            {title}
          </h1>
        </div>

        <div className="border-t border-slate-100 pt-3">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Description
          </h2>
          <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-slate-700">
            {description}
          </p>
        </div>

        {requirements.length > 0 && (
          <div className="border-t border-slate-100 pt-3">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Requirements
            </h2>
            <ul className="mt-1.5 space-y-1.5">
              {requirements.map((req) => (
                <li key={req} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3f85d1]"
                    aria-hidden="true"
                  />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {expectedOutcome && (
          <div className="border-t border-slate-100 pt-3">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#0e61ba]">
              Expected Outcome
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#04182e]">
              {expectedOutcome}
            </p>
          </div>
        )}

        {evaluationCriteria.length > 0 && (
          <div className="border-t border-slate-100 pt-3">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Evaluation Criteria
            </h2>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-600">
              {evaluationCriteria.map((crit) => (
                <li key={crit}>{crit}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
}
