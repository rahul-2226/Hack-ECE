import React from 'react';
import { LogOut, Menu, Radio, ShieldCheck } from 'lucide-react';
import { Badge, Button } from '../ui';
import { useAdmin } from '../../context/AdminContext';

/**
 * Clean Organizer portal top header.
 */
export function AdminHeader({ onOpenSidebar }) {
  const { adminSession, stats, logout } = useAdmin();

  const eventStatus =
    stats.activeRounds > 0
      ? `${stats.activeRounds} Round${stats.activeRounds > 1 ? 's' : ''} Live`
      : 'Scheduled';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      <div className="flex h-14 items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left: Mobile Sidebar Toggle + Status */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Open navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-[#0F172A] lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <Badge variant={stats.activeRounds > 0 ? 'cyan' : 'neutral'} dot>
            <Radio className="h-3 w-3" aria-hidden="true" />
            <span>{eventStatus}</span>
          </Badge>
        </div>

        {/* Right: Admin Identity + Logout */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 sm:flex">
            <ShieldCheck className="h-4 w-4 text-[#146EF5]" aria-hidden="true" />
            <span className="font-mono text-xs font-bold text-[#0F172A]">
              {adminSession?.username || 'ADMIN001'}
            </span>
          </div>

          <Button
            variant="outline"
            size="sm"
            leftIcon={LogOut}
            onClick={logout}
          >
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
