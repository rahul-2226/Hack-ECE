import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  CalendarClock,
  Clock,
  Compass,
  Cpu,
  FileCheck2,
  KeyRound,
  Layers,
  LayoutDashboard,
  Link2,
  MonitorCheck,
  Users,
  X,
} from 'lucide-react';
import { cn } from '../../utilities/cn';

const ADMIN_NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/instructions', label: 'Instructions & Rules', icon: BookOpen },
  { to: '/admin/teams', label: 'Teams', icon: Users },
  { to: '/admin/credentials', label: 'Team Credentials', icon: KeyRound },
  { to: '/admin/problem-statements', label: 'Problem Statements', icon: Compass },
  { to: '/admin/scheduling', label: 'PS Scheduling', icon: CalendarClock },
  { to: '/admin/rounds', label: 'Round Configuration', icon: Layers },
  { to: '/admin/activity-links', label: 'Exam Links', icon: Link2 },
  { to: '/admin/submission-settings', label: 'Submission Configuration', icon: FileCheck2 },
  { to: '/admin/submissions', label: 'Submission Monitoring', icon: MonitorCheck },
  { to: '/admin/timestamps', label: 'Timestamp Records', icon: Clock },
  { to: '/admin/announcements', label: 'Announcements', icon: Bell },
];

/**
 * Persistent Organizer Console sidebar navigation (desktop sticky + mobile drawer).
 */
export function AdminSidebar({ isOpen, onClose }) {
  const navContent = (
    <div
      className="flex h-full flex-col border-r border-white/10 text-white"
      style={{
        background:
          'radial-gradient(120% 90% at 15% 6%, #1346A8 0%, #0A2050 48%, #050E26 100%)',
      }}
    >
      {/* Brand */}
      <div className="flex h-14 items-center justify-between border-b border-white/10 px-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#257BFF] text-white shadow-sm ring-1 ring-white/20">
            <Cpu className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <p className="font-display text-sm font-bold tracking-tight text-white">
              ECE Exam Control
            </p>
            <p className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[#56E0E8]">
              Organizer Console
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close sidebar"
          className="rounded-lg p-1.5 text-sky-200/70 hover:bg-white/10 hover:text-white lg:hidden cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav
        aria-label="Organizer sidebar navigation"
        className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
      >
        {ADMIN_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[#257BFF] text-white font-semibold shadow-sm ring-1 ring-white/20'
                    : 'text-sky-100/75 hover:bg-white/10 hover:text-white'
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer note */}
      <div className="border-t border-slate-100 p-4 text-[11px] text-slate-500">
        <p className="font-semibold text-[#04182e]">ECE Hackathon Admin</p>
        <p className="mt-0.5">Frontend Demo Console • Local Storage</p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden w-60 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#04182e]/45 backdrop-blur-[1px]"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
