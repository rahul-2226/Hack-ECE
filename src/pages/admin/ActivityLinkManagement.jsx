import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Link2, Save } from 'lucide-react';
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
import { isValidHttpUrl } from '../../utils/submissionUtils';

/**
 * External Activity Link Management page at /admin/activity-links.
 */
export function ActivityLinkManagement() {
  const { rounds, updateRound } = useAdmin();

  const [drafts, setDrafts] = useState(() => {
    const map = {};
    rounds.forEach((r) => {
      map[r.id] = {
        activityLabel: r.activityLabel || '',
        activityUrl: r.activityUrl || '',
        instructions: (r.instructions || []).join('\n'),
        enabled: r.enabled !== false,
      };
    });
    return map;
  });

  const [errors, setErrors] = useState({});
  const [savedId, setSavedId] = useState('');

  const updateDraft = (roundId, key, val) => {
    setDrafts((prev) => ({
      ...prev,
      [roundId]: { ...prev[roundId], [key]: val },
    }));
    if (errors[roundId]) {
      setErrors((prev) => ({ ...prev, [roundId]: '' }));
    }
  };

  const handleSaveRoundLink = (round) => {
    const draft = drafts[round.id];
    if (!draft.activityLabel.trim()) {
      setErrors((p) => ({ ...p, [round.id]: 'Activity title is required.' }));
      return;
    }
    if (!isValidHttpUrl(draft.activityUrl)) {
      setErrors((p) => ({
        ...p,
        [round.id]: 'Please enter a valid URL starting with http:// or https://.',
      }));
      return;
    }

    updateRound(round.id, {
      activityLabel: draft.activityLabel.trim(),
      activityUrl: draft.activityUrl.trim(),
      instructions: draft.instructions
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      enabled: draft.enabled,
    });

    setSavedId(round.id);
    window.setTimeout(() => setSavedId(''), 2200);
  };

  return (
    <AdminLayout>
      <section className="rounded-2xl liquid-glass p-6 shadow-xs">
        <Badge variant="cyan" dot className="mb-2">
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          External Activity URLs
        </Badge>
        <h1 className="font-display text-2xl font-bold text-[#04182e]">
          Activity Link Management
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Configure external example URLs, titles, and instructions for each
          round. Participant round pages open these links in a new browser tab.
        </p>
      </section>

      <div className="space-y-5">
        {rounds.map((round) => {
          const draft = drafts[round.id] || {
            activityLabel: '',
            activityUrl: '',
            instructions: '',
            enabled: true,
          };
          const canPreview = isValidHttpUrl(draft.activityUrl);

          return (
            <Card key={round.id}>
              <CardHeader className="border-b border-slate-100 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-base">
                      Round 0{round.number}: {round.name}
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Demo external activity link configuration
                    </CardDescription>
                  </div>
                  <Badge variant={draft.enabled ? 'success' : 'warning'} dot>
                    {draft.enabled ? 'Link Enabled' : 'Round Disabled'}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {errors[round.id] && (
                  <div className="animate-error-in rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                    {errors[round.id]}
                  </div>
                )}

                {savedId === round.id && (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>Activity link updated for Round {round.number}.</span>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Activity Title"
                    value={draft.activityLabel}
                    onChange={(e) =>
                      updateDraft(round.id, 'activityLabel', e.target.value)
                    }
                    required
                  />
                  <Input
                    label="External Activity URL (Demo)"
                    type="url"
                    value={draft.activityUrl}
                    onChange={(e) =>
                      updateDraft(round.id, 'activityUrl', e.target.value)
                    }
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-[#04182e]">
                    Round Instructions (1 step per line)
                  </label>
                  <textarea
                    rows={3}
                    value={draft.instructions}
                    onChange={(e) =>
                      updateDraft(round.id, 'instructions', e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-200 p-3 text-xs text-[#04182e] focus:border-[#0e61ba] focus:outline-none"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-xs font-medium text-[#04182e] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.enabled}
                    onChange={(e) =>
                      updateDraft(round.id, 'enabled', e.target.checked)
                    }
                    className="h-4 w-4 rounded border-slate-300 text-[#0e61ba]"
                  />
                  <span>Round &amp; Activity Link Available During Schedule</span>
                </label>
              </CardContent>

              <CardFooter>
                {canPreview ? (
                  <a
                    href={draft.activityUrl.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm" rightIcon={ExternalLink}>
                      Preview URL
                    </Button>
                  </a>
                ) : (
                  <Button variant="outline" size="sm" disabled>
                    Preview URL
                  </Button>
                )}

                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={Save}
                  onClick={() => handleSaveRoundLink(round)}
                >
                  Save Changes
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </AdminLayout>
  );
}
