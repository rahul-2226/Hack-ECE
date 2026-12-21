import React from 'react';
import { Cpu } from 'lucide-react';
import { Navbar } from '../components/Navbar';

/**
 * Shared public layout with top navigation bar and structured footer.
 */
export function PublicLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#04182e]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-200 bg-[#f0f7ff]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0e61ba] text-white">
              <Cpu className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#04182e]">
                CircuitForge ECE Hackathon Platform
              </p>
              <p className="text-xs text-slate-500">
                Frontend Architecture Foundation • Step 1 Prototype
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            Designed for Electronics &amp; Communication Engineering Competitions
          </p>
        </div>
      </footer>
    </div>
  );
}
