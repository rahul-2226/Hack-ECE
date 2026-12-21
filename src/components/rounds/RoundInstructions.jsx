import React from 'react';
import { Award, BookOpen, CheckCircle2, ListChecks, Target } from 'lucide-react';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui';

/**
 * Displays round overview, objective, technical requirements, step-by-step
 * instructions, and optional evaluation criteria.
 */
export function RoundInstructions({ round }) {
  return (
    <Card>
      <CardHeader className="border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#0e61ba]">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <CardTitle className="text-lg">
              Round Brief &amp; Instructions
            </CardTitle>
            <CardDescription className="mt-0.5 text-xs">
              Review objectives, requirements, and guidelines before opening the
              external activity.
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Detailed Description */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Detailed Description
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            {round.detailedDescription}
          </p>
        </div>

        {/* Activity Objective */}
        <div className="rounded-xl border border-blue-100 bg-blue-50/45 p-4">
          <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0e61ba]">
            <Target className="h-3.5 w-3.5" aria-hidden="true" />
            Activity Objective
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#04182e]">
            {round.objective}
          </p>
        </div>

        {/* Technical Requirements */}
        <div>
          <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <ListChecks className="h-3.5 w-3.5 text-[#3f85d1]" aria-hidden="true" />
            Technical Requirements
          </h3>
          <ul className="mt-2.5 space-y-2">
            {round.technicalRequirements.map((req) => (
              <li
                key={req}
                className="flex items-start gap-2.5 text-sm text-slate-700"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#3f85d1]"
                  aria-hidden="true"
                />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Step-by-Step Instructions
          </h3>
          <ol className="mt-2.5 space-y-2.5">
            {round.instructions.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3 text-sm text-slate-700"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0e61ba] font-mono text-xs font-semibold text-white">
                  {index + 1}
                </span>
                <span className="pt-0.5 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Evaluation Criteria */}
        {round.evaluationCriteria && round.evaluationCriteria.length > 0 && (
          <div>
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <Award className="h-3.5 w-3.5 text-[#0e61ba]" aria-hidden="true" />
              Evaluation Criteria
            </h3>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              {round.evaluationCriteria.map((item) => (
                <div
                  key={item.criterion}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs"
                >
                  <span className="font-medium text-[#04182e]">
                    {item.criterion}
                  </span>
                  <Badge variant="primary">{item.weight}</Badge>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
