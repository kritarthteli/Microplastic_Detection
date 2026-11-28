import React from "react";

/**
 * Navbar — Top scientific laboratory header with brand identity and neural engine status.
 * Strictly adheres to the 3-color palette:
 * - Chocopie Brown: #432F2E
 * - Blue: #C4DAE8
 * - Butter Yellow: #FEEFB8
 */
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#432F2E] border-b border-[#C4DAE8]/20 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand identity */}
        <div className="flex items-center gap-3.5">
          {/* Distinctive Microscopy / Particle Lens Icon */}
          <div className="relative w-10 h-10 rounded-xl bg-[#432F2E] border border-[#C4DAE8]/40 flex items-center justify-center p-2 shadow-inner group">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              {/* Outer reticle circle */}
              <circle
                cx="16"
                cy="16"
                r="13"
                stroke="#C4DAE8"
                strokeWidth="1.5"
                strokeDasharray="2 2"
                className="opacity-70 group-hover:rotate-45 transition-transform duration-700"
              />
              {/* Crosshair marks */}
              <line x1="16" y1="2" x2="16" y2="7" stroke="#C4DAE8" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="16" y1="25" x2="16" y2="30" stroke="#C4DAE8" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="2" y1="16" x2="7" y2="16" stroke="#C4DAE8" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="25" y1="16" x2="30" y2="16" stroke="#C4DAE8" strokeWidth="1.5" strokeLinecap="round" />
              {/* Focus lens circle */}
              <circle cx="16" cy="16" r="7" stroke="#FEEFB8" strokeWidth="1.5" />
              {/* Core detected particle */}
              <circle cx="16" cy="16" r="2.5" fill="#FEEFB8" />
              {/* Secondary microplastic particle */}
              <circle cx="21" cy="12" r="1.2" fill="#C4DAE8" />
              <circle cx="11" cy="20" r="1" fill="#C4DAE8" />
            </svg>
            <div className="absolute -inset-0.5 rounded-xl border border-[#FEEFB8]/20 pointer-events-none" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg sm:text-xl text-[#FEEFB8] tracking-tight leading-none font-sans">
                Microplastic Detector
              </span>
              <span className="hidden md:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-[#432F2E] bg-[#C4DAE8] rounded">
                LAB SPEC
              </span>
            </div>
            <p className="text-xs text-[#C4DAE8]/80 font-mono tracking-wide mt-1">
              AI-Powered Microscopic Analysis
            </p>
          </div>
        </div>

        {/* Engine status indicators */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Neural Engine status badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#C4DAE8]/10 border border-[#C4DAE8]/25 text-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FEEFB8] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FEEFB8]"></span>
            </span>
            <span className="text-[#FEEFB8] font-mono font-medium hidden xs:inline">
              YOLOv8 Engine
            </span>
            <span className="text-[#C4DAE8] font-mono text-[11px] hidden sm:inline opacity-80">
              · Online
            </span>
          </div>

          {/* System version badge */}
          <div className="px-2.5 py-1.5 rounded-lg bg-[#432F2E] border border-[#C4DAE8]/30 text-xs font-mono text-[#C4DAE8] hidden sm:flex items-center gap-1.5">
            <span className="text-[10px] uppercase tracking-widest text-[#FEEFB8]/70">REV</span>
            <span className="font-semibold text-[#FEEFB8]">v2.4</span>
          </div>
        </div>
      </div>
    </header>
  );
}
