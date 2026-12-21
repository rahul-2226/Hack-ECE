import React, { useState } from 'react';
import { ChevronDown, LogOut, Menu, Radio, ShieldCheck } from 'lucide-react';
import { Badge, Button } from '../ui';
import { useAdmin } from '../../context/AdminContext';
import { cn } from '../../utilities/cn';

/**
 * Organizer portal top header with mobile menu button, event status,
 * organizer profile dropdown, and logout button.
 */
export function AdminHeader({ onOpenSidebar }) {
  const { adminSession, stats, logout } = useAdmin();
  const [profileOpen, setProfileOpen] = useState(false);

  const eventStatus =
    stats.activeRounds > 0
      ? `Event Live • ${stats.activeRounds} Active Round`
      : 'Event Scheduled';

  return (
    <header className="liquid-glass-subtle sticky top-0 z-30 border-b border-white/75">
      <div className="flex h-14 items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left: Mobile Sidebar Toggle + Title */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Open navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-[#04182e] lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2.5">
            <span className="font-display text-sm font-bold text-[#04182e] sm:text-base">
              ECE Hackathon Organizer Portal
            </span>
            <Badge variant="cyan" dot className="hidden sm:inline-flex">
              <Radio className="h-3 w-3" aria-hidden="true" />
              <span>{eventStatus}</span>
            </Badge>
          </div>
        </div>

        {/* Right: Profile Menu + Logout */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((p) => !p)}
              aria-expanded={profileOpen}
              className="inline-flex items-center gap-2 rounded-xl border border-white/80 bg-white/55 px-3 py-1.5 text-left shadow-xs backdrop-blur-md transition-colors hover:bg-white/80 cursor-pointer"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1c1b19] text-[#d6c5ab]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="hidden sm:block leading-tight">
                <p className="text-xs font-semibold text-[#1c1b19]">
                  {adminSession?.name || 'Event Organizer'}
                </p>
                <p className="font-mono text-[11px] text-[#8c6d46]">
                  {adminSession?.username || 'ADMIN001'}
                </p>
              </div>
              <ChevronDown
                className={cn(
                  'h-4 w-4 text-slate-400 transition-transform',
                  profileOpen && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>

            {profileOpen && (
              <div className="liquid-glass-strong absolute right-0 mt-2 w-64 rounded-2xl p-4">
                <p className="text-sm font-semibold text-[#04182e]">
                  {adminSession?.name || 'Event Organizer'}
                </p>
                <p className="text-xs text-slate-500">
                  {adminSession?.title || 'Chief Event Organizer'}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  <span className="text-slate-500">Demo Role</span>
                  <Badge variant="primary">Organizer</Badge>
                </div>
              </div>
            )}
          </div>

          <Button
            variant="outline"
            size="sm"
            leftIcon={LogOut}
            onClick={logout}
          >
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
