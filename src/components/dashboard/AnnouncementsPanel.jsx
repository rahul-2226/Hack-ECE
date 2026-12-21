import React from 'react';
import { Bell, Calendar } from 'lucide-react';
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '../ui';
import { useDashboard } from '../../context/DashboardContext';

/**
 * Displays organizer announcements with published dates and importance badges.
 */
export function AnnouncementsPanel() {
  const { announcements } = useDashboard();

  return (
    <section id="announcements" aria-labelledby="announcements-heading">
      <Card>
        <CardHeader className="border-b border-slate-100 pb-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#0e61ba]">
                <Bell className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <CardTitle id="announcements-heading" className="text-lg">
                  Organizer Announcements
                </CardTitle>
                <p className="text-xs text-slate-500">
                  Latest event updates and schedule notices
                </p>
              </div>
            </div>
            <Badge variant="primary">{announcements.length} Updates</Badge>
          </div>
        </CardHeader>

        <CardContent className="divide-y divide-slate-100 py-2">
          {announcements.map((item) => (
            <article key={item.id} className="py-4 first:pt-2 last:pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#04182e]">
                  {item.title}
                </h3>
                {item.important && (
                  <Badge variant="cyan" dot>
                    Important
                  </Badge>
                )}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-400">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Published: {item.publishedAt}</span>
              </p>
            </article>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
