import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cpu, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from './ui/Button';

/**
 * Top navigation bar for public landing and portal entry routes.
 */
export function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-[#04182e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0e61ba]/35 rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0e61ba] text-white shadow-xs">
            <Cpu className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-tight text-[#04182e] sm:text-base">
              CircuitForge ECE
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              Hackathon Management Platform
            </span>
          </div>
        </Link>

        {/* Anchor Navigation (Landing Page) */}
        {isHome && (
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex"
          >
            <a
              href="#capabilities"
              className="transition-colors hover:text-[#0e61ba]"
            >
              Capabilities
            </a>
            <a
              href="#workflow"
              className="transition-colors hover:text-[#0e61ba]"
            >
              3-Round Flow
            </a>
            <a
              href="#portals"
              className="transition-colors hover:text-[#0e61ba]"
            >
              Portals
            </a>
          </nav>
        )}

        {/* Portal Actions */}
        <div className="flex items-center gap-2.5">
          <Link to="/admin/login">
            <Button
              variant="outline"
              size="sm"
              leftIcon={ShieldCheck}
              className="hidden sm:inline-flex"
            >
              Organizer Portal
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="primary" size="sm" rightIcon={ArrowRight}>
              Team Portal
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
