import React from "react";

/**
 * HeroSection — Laboratory introduction with scientific graphics,
 * particle lattice visuals, and research telemetry indicators.
 * Strictly 3-color palette: #432F2E, #C4DAE8, #FEEFB8.
 */
export default function HeroSection({ onReset, hasFile }) {
  return (
    <div className="relative mb-10 overflow-hidden rounded-2xl border border-[#C4DAE8]/25 bg-[#432F2E] p-6 sm:p-8 lg:p-10 shadow-2xl">
      {/* Background subtle scientific particle grid & coordinate accents */}
      <div className="absolute inset-0 scientific-grid opacity-70 pointer-events-none" />
      
      {/* Corner calibration brackets */}
      <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#C4DAE8]/50" />
      <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#C4DAE8]/50" />
      <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#C4DAE8]/50" />
      <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#C4DAE8]/50" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Typography and Laboratory Meta */}
        <div className="lg:col-span-7 space-y-4">
          {/* Scientific badge & breadcrumb */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C4DAE8]/10 border border-[#C4DAE8]/30 text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FEEFB8] animate-pulse" />
            <span className="text-[#FEEFB8] font-semibold tracking-wider uppercase text-[11px]">
              Microplastic Intelligence Lab
            </span>
            <span className="text-[#C4DAE8]/50">/</span>
            <span className="text-[#C4DAE8]/80 text-[11px]">System Model v8</span>
          </div>

          {/* Main Hero Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#FEEFB8] tracking-tight leading-[1.15] font-sans">
            Automated Microscopic Particle Detection
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base text-[#C4DAE8]/85 leading-relaxed max-w-2xl font-normal">
            High-precision computer vision pipeline engineered to isolate, classify, and quantify environmental microplastic fragments and synthetic fibers directly from aqueous microscopy samples.
          </p>

          {/* Scientific parameter pills */}
          <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs font-mono">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#432F2E] border border-[#C4DAE8]/30 text-[#C4DAE8]">
              <span className="text-[#FEEFB8] font-bold">Conf:</span> ≥0.40
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#432F2E] border border-[#C4DAE8]/30 text-[#C4DAE8]">
              <span className="text-[#FEEFB8] font-bold">Classes:</span> Fiber · Microplastic
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#432F2E] border border-[#C4DAE8]/30 text-[#C4DAE8]">
              <span className="text-[#FEEFB8] font-bold">Inference:</span> GPU/CPU Tensor
            </div>
          </div>
        </div>

        {/* Right Column: Abstract Microscopic Particle Illustration */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[320px] aspect-square rounded-2xl border border-[#C4DAE8]/30 bg-[#432F2E]/60 p-4 flex items-center justify-center overflow-hidden group">
            {/* Concentric microscope reticle circles */}
            <div className="absolute inset-4 rounded-full border border-dashed border-[#C4DAE8]/30 animate-spin" style={{ animationDuration: '40s' }} />
            <div className="absolute inset-10 rounded-full border border-[#C4DAE8]/20" />
            <div className="absolute inset-16 rounded-full border border-[#FEEFB8]/30" />

            {/* Crosshair grid lines */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-full h-px bg-[#C4DAE8]/25" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="h-full w-px bg-[#C4DAE8]/25" />
            </div>

            {/* SVG particle illustration */}
            <svg viewBox="0 0 200 200" className="w-full h-full relative z-10" fill="none">
              {/* Fibers (elongated microplastic threads) */}
              <path
                d="M45,65 Q80,45 110,85 T160,110"
                stroke="#C4DAE8"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="opacity-90"
              />
              <path
                d="M30,135 Q70,160 115,130 T170,145"
                stroke="#C4DAE8"
                strokeWidth="2"
                strokeDasharray="4 2"
                strokeLinecap="round"
                className="opacity-80"
              />

              {/* Fragment polygons (irregular microplastic debris) */}
              <polygon points="125,50 145,58 138,75 118,68" stroke="#FEEFB8" strokeWidth="1.5" fill="#FEEFB8" fillOpacity="0.2" />
              <polygon points="60,95 78,102 72,120 54,115" stroke="#FEEFB8" strokeWidth="1.5" fill="#FEEFB8" fillOpacity="0.3" />
              <polygon points="135,120 152,125 148,140 130,135" stroke="#C4DAE8" strokeWidth="1.5" fill="#C4DAE8" fillOpacity="0.2" />

              {/* Bounding reticles around particles */}
              <rect x="42" y="55" width="22" height="22" stroke="#FEEFB8" strokeWidth="1" strokeDasharray="2 2" fill="none" />
              <rect x="115" y="48" width="34" height="30" stroke="#C4DAE8" strokeWidth="1" strokeDasharray="2 2" fill="none" />

              {/* Center reticle target */}
              <circle cx="100" cy="100" r="4" fill="#FEEFB8" />
              <circle cx="100" cy="100" r="18" stroke="#FEEFB8" strokeWidth="1" />
              <line x1="90" y1="100" x2="110" y2="100" stroke="#FEEFB8" strokeWidth="1" />
              <line x1="100" y1="90" x2="100" y2="110" stroke="#FEEFB8" strokeWidth="1" />

              {/* Detection classification labels on diagram */}
              <text x="117" y="44" fill="#FEEFB8" fontSize="8" fontFamily="monospace" fontWeight="bold">FRAG [98%]</text>
              <text x="44" y="52" fill="#C4DAE8" fontSize="8" fontFamily="monospace" fontWeight="bold">FIBR [94%]</text>
            </svg>

            {/* Specimen HUD overlay banner */}
            <div className="absolute bottom-2 inset-x-3 bg-[#432F2E]/90 border border-[#C4DAE8]/30 rounded-lg px-2.5 py-1.5 flex items-center justify-between text-[10px] font-mono">
              <span className="text-[#C4DAE8]/70">SPECIMEN FIELD</span>
              <span className="text-[#FEEFB8] font-bold">100X MAG</span>
            </div>
          </div>

          {/* Reset / Clear analysis button if active */}
          {hasFile && (
            <button
              onClick={onReset}
              className="mt-4 flex items-center gap-2 text-xs font-mono font-medium text-[#432F2E] bg-[#C4DAE8] hover:bg-[#FEEFB8] px-4 py-2 rounded-lg transition-all duration-200 shadow-md cursor-pointer select-none"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                <polyline points="1 4 1 10 7 10" />
                <path d="M3.51 15a9 9 0 1 0 .49-5.5" />
              </svg>
              <span>Reset / New Specimen</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
