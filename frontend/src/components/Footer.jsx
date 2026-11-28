import React from "react";

/**
 * Footer — Premium scientific research lab footer.
 * Strictly 3 colors: #432F2E, #C4DAE8, #FEEFB8.
 */
export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#C4DAE8]/20 pt-8 pb-12 bg-[#432F2E] text-xs font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand identity & purpose */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <div className="w-7 h-7 rounded-lg bg-[#432F2E] border border-[#C4DAE8]/40 flex items-center justify-center p-1 text-[#FEEFB8]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="3" fill="#FEEFB8" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <span className="font-bold text-[#FEEFB8] font-sans text-sm tracking-tight">
                Microplastic Detector
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[#C4DAE8] px-1.5 py-0.2 rounded bg-[#C4DAE8]/10 border border-[#C4DAE8]/20">
                Research Edition
              </span>
            </div>
            <p className="text-[11px] text-[#C4DAE8]/70 mt-0.5">
              AI-Powered Microscopic Microplastic Analysis &amp; Morphology Classification
            </p>
          </div>
        </div>

        {/* System & Tech attributions */}
        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 text-[11px] text-[#C4DAE8]/80">
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#432F2E] border border-[#C4DAE8]/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FEEFB8]" />
            <span>YOLOv8 Neural Network</span>
          </span>
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#432F2E] border border-[#C4DAE8]/20">
            <span>React</span>
            <span className="text-[#FEEFB8] font-bold">·</span>
            <span>Vite</span>
          </span>
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#432F2E] border border-[#C4DAE8]/20">
            <span className="text-[#FEEFB8] font-bold">Host:</span>
            <span>127.0.0.1:5000</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
