import React from 'react';
import { ExternalLink, Info, Lock, Radio } from 'lucide-react';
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
 * External round exam / activity access panel.
 * Opens configured external URLs strictly in a new tab when the round is ACTIVE.
 */
export function ActivityAccessCard({ round }) {
  const isEnabled = round.windowState === 'ACTIVE';
  const isUpcoming = round.windowState === 'UPCOMING';
  const isExternalExam = Boolean(round.isExternalExam || round.number === 1);

  return (
    <Card>
      <CardHeader className="border-b border-slate-100 pb-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#0e61ba]">
              <ExternalLink className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <CardTitle className="text-base">
                {isExternalExam
                  ? round.platformLabel || 'CompCarta EDA Cloud'
                  : 'External Activity Access'}
              </CardTitle>
              <p className="text-xs text-slate-500">
                {isExternalExam
                  ? 'External Examination Platform'
                  : 'Configured Round Link'}
              </p>
            </div>
          </div>
          <Badge variant={isEnabled ? 'cyan' : 'neutral'} dot>
            {isEnabled ? 'Available Now' : isUpcoming ? 'Upcoming' : 'Closed'}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardDescription className="text-xs leading-relaxed">
            {round.activityLabel}
          </CardDescription>
          <Badge variant="primary">
            <Radio className="h-3 w-3" aria-hidden="true" />
            External Tab
          </Badge>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-[#f0f7ff] p-3">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Configured Destination URL
          </p>
          <p className="mt-1 break-all font-mono text-xs text-[#0e61ba]">
            {round.activityUrl}
          </p>
        </div>

        {isEnabled ? (
          <a
            href={round.activityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full"
          >
            <Button
              variant="primaryCyan"
              size="lg"
              fullWidth
              rightIcon={ExternalLink}
              className="font-semibold transition-colors duration-200"
            >
              {isExternalExam ? 'START ROUND 1 EXAM' : 'Open Round Activity'}
            </Button>
          </a>
        ) : (
          <Button variant="outline" size="lg" fullWidth disabled leftIcon={Lock}>
            {isExternalExam ? 'START ROUND 1 EXAM' : 'Open Round Activity'} (
            {isUpcoming ? 'Opens at Start' : round.windowState})
          </Button>
        )}

        <div className="flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50/45 p-3 text-xs leading-relaxed text-slate-700">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#0e61ba]"
            aria-hidden="true"
          />
          <span>
            {isExternalExam
              ? 'Clicking START ROUND 1 EXAM opens CompCarta EDA Cloud in a new browser tab. Keep this hackathon portal open in your original tab.'
              : 'Activity links open in a new browser tab. Return to this portal to submit your round deliverables.'}
          </span>
        </div>
      </CardContent>

      <CardFooter className="text-[11px] text-slate-500">
        <span>Configurable by Event Organizers • Opens in new tab</span>
      </CardFooter>
    </Card>
  );
}
