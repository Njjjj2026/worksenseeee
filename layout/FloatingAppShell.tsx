"use client";

import React from "react";

export default function FloatingAppShell({
  sidebar,
  header,
  children,
}: {
  sidebar: React.ReactNode;
  header: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 bg-[#020617] text-white overflow-hidden">

      {/* Main workspace frame */}
      <div className="absolute inset-4 rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b0f1a] via-[#0f1629] to-[#070b14] shadow-2xl flex overflow-hidden">

        {/* SIDEBAR */}
        <aside className="w-[250px] shrink-0 h-full border-r border-white/5 bg-[#0a0e18]">
          {sidebar}
        </aside>

        {/* RIGHT AREA */}
        <div className="flex-1 min-w-0 min-h-0 flex flex-col">

          {/* HEADER */}
          <div className="shrink-0 border-b border-white/5">
            {header}
          </div>

          {/* PAGE CONTENT (IMPORTANT AREA) */}
          <main className="flex-1 min-h-0 overflow-hidden">
            <div className="h-full min-h-0 overflow-auto">
              {children}
            </div>
          </main>

        </div>
      </div>
    </div>
  );
}