import React, { useState } from 'react';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { AdminHeader } from '../components/admin/AdminHeader';

/**
 * Shared layout shell for all authenticated Organizer Console pages.
 */
export function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-transparent text-[#04182e]">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader onOpenSidebar={() => setSidebarOpen(true)} />

        <main className="mx-auto w-full max-w-[1600px] flex-1 space-y-6 px-5 py-6 sm:px-8 lg:px-10">
          {children}
        </main>

        <footer className="liquid-glass-subtle border-t border-white/70">
          <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-2 px-5 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-8 lg:px-10">
            <span>CircuitForge ECE Hackathon • Organizer Console</span>
            <span>
              Frontend-only demo storage — changes persist locally in browser
              storage.
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
