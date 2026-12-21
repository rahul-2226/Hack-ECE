import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, FileCheck2 } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui';

/**
 * Displays submission requirements for Round 2 & Round 3, or notes that
 * Round 1 is evaluated externally via CompCarta EDA Cloud.
 */
export function SubmissionRequirements({ round }) {
  const req = round.submissionRequirements;
  const isActive = round.windowState === 'ACTIVE';
  const isExternalExam = Boolean(round.isExternalExam || round.number === 1);

  return (
    <Card>
      <CardHeader className="border-b border-slate-100 pb-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-50 text-[#3f85d1]">
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <CardTitle className="text-base">
                {isExternalExam
                  ? 'External Assessment Mode'
                  : 'Submission Requirements'}
              </CardTitle>
              <p className="text-xs text-slate-500">
                {isExternalExam ? 'CompCarta EDA Cloud' : 'Configured Deliverables'}
              </p>
            </div>
          </div>
          <Badge variant={isActive ? 'cyan' : 'neutral'}>
            {isActive
              ? 'Open'
              : round.windowState === 'UPCOMING'
              ? 'Upcoming'
              : round.windowState === 'DISABLED'
              ? 'Disabled'
              : 'Closed'}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <CardDescription className="text-xs leading-relaxed">
          {req.summary}
        </CardDescription>

        <div className="space-y-2.5 rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3.5 text-xs">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              {isExternalExam ? 'Assessment Mode' : 'Accepted Formats'}
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {(req.acceptedTypes || []).map((type) => (
                <Badge key={type} variant="primary">
                  {type}
                </Badge>
              ))}
            </div>
          </div>

          <div className="pt-1">
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              {isExternalExam ? 'Submission Handling' : 'Submission Limit'}
            </p>
            <p className="mt-0.5 font-medium text-[#04182e]">{req.maxFiles}</p>
          </div>

          <div className="pt-1">
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Organizer Note
            </p>
            <p className="mt-0.5 text-slate-600">{req.notes}</p>
          </div>
        </div>
      </CardContent>

      <CardFooter>
        {isExternalExam ? (
          isActive ? (
            <a
              href={round.activityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            >
              <Button
                variant="primary"
                size="sm"
                fullWidth
                rightIcon={ExternalLink}
              >
                START ROUND 1 EXAM
              </Button>
            </a>
          ) : (
            <Button variant="outline" size="sm" fullWidth disabled>
              External Exam ({round.windowState})
            </Button>
          )
        ) : (
          <Link to={`/team/rounds/${round.number}/submit`} className="w-full">
            <Button
              variant={isActive ? 'primary' : 'outline'}
              size="sm"
              fullWidth
              rightIcon={ArrowRight}
            >
              {isActive ? 'Open Submission Desk' : 'View Submission Status'}
            </Button>
          </Link>
        )}
      </CardFooter>
    </Card>
  );
}
