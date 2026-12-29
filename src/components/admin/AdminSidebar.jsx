import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  BookOpen,
  Compass,
  Cpu,
  KeyRound,
  Layers,
  LayoutDashboard,
  MonitorCheck,
  Users,
  X,
} from 'lucide-react';
import { cn } from '../../utilities/cn';

const ADMIN_NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/teams', label: 'Teams', icon: Users },
  { to: '/admin/credentials', label: 'Credentials', icon: KeyRound },
  { to: '/admin/problem-statements', label: 'Problem Statements', icon: Compass },
  { to: '/admin/rounds', label: 'Round Schedule', icon: Layers },
  { to: '/admin/submissions', label: 'Submissions', icon: MonitorCheck },
  { to: '/admin/instructions', label: 'Instructions & Rules', icon: BookOpen },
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
              ECE Hackathon
            </p>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#56E0E8]">
              Admin Console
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
                    ? 'bg-[#257BFF] font-semibold text-white shadow-sm ring-1 ring-white/20'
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
      <div className="border-t border-white/10 px-4 py-3.5 text-[11px] text-sky-100/60">
        <p className="font-semibold text-white/90">Organizer Portal</p>
        <p className="mt-0.5 text-sky-200/50">Frontend Demo • Local Storage</p>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-60 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#050E26]/55 backdrop-blur-[2px]"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-64 max-w-[85vw] shadow-2xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
