import React, { useState } from "react";

/**
 * ResultsViewer — High-precision optical detection output viewport.
 * Features:
 * - Empty state: Calibrated microscope lens reticle with scale bars.
 * - Loading state: Active laser scan beam and radar telemetry.
 * - Results state: Annotated YOLOv8 plot with corner brackets and zoom inspection.
 * - Error state: Scientific diagnostic message in strict 3-color palette.
 * Strictly 3 colors: #432F2E, #C4DAE8, #FEEFB8.
 */
export default function ResultsViewer({ resultImage, loading, error }) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  // 1. Error state
  if (error) {
    return (
      <div className="relative w-full min-h-[380px] rounded-xl border border-[#FEEFB8]/40 bg-[#432F2E] p-6 flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="w-12 h-12 rounded-full bg-[#FEEFB8]/10 border border-[#FEEFB8] flex items-center justify-center mb-4 text-[#FEEFB8]">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <span className="text-xs font-mono uppercase tracking-wider text-[#FEEFB8] font-bold">
          Pipeline Exception / Inference Interrupted
        </span>
        <p className="mt-2 text-xs font-mono text-[#C4DAE8]/90 max-w-md leading-relaxed">
          {error}
        </p>
        <span className="mt-4 inline-block text-[10px] font-mono text-[#C4DAE8]/60 bg-[#C4DAE8]/10 px-2.5 py-1 rounded border border-[#C4DAE8]/20">
          Ensure local Flask backend is listening on http://127.0.0.1:5000
        </span>
      </div>
    );
  }

  // 2. Loading state: Active Laser Scanning Animation
  if (loading) {
    return (
      <div className="relative w-full min-h-[380px] rounded-xl border border-[#C4DAE8]/40 bg-[#432F2E] p-6 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Background coordinate grid */}
        <div className="absolute inset-0 scientific-grid opacity-40 pointer-events-none" />

        {/* Moving laser scan beam */}
        <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#FEEFB8] to-transparent animate-scan shadow-[0_0_12px_#FEEFB8]" />

        {/* Rotating radar reticle */}
        <div className="relative w-28 h-28 mb-5 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#C4DAE8]/40 animate-spin" style={{ animationDuration: '6s' }} />
          <div className="absolute inset-3 rounded-full border border-[#FEEFB8]/30" />
          <div className="w-12 h-12 rounded-full border border-[#C4DAE8] flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-[#FEEFB8] animate-ping" />
          </div>
          {/* Crosshairs */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-full h-px bg-[#C4DAE8]/30" />
            <div className="h-full w-px bg-[#C4DAE8]/30 absolute" />
          </div>
        </div>

        <h4 className="text-sm font-bold text-[#FEEFB8] font-mono tracking-wider uppercase mb-1">
          Analysing Microscopic Particles...
        </h4>
        <p className="text-xs text-[#C4DAE8]/80 font-mono max-w-sm mb-4">
          Executing YOLOv8 neural inference across optical feature maps
        </p>

        {/* Telemetry processing steps */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] font-mono text-[#C4DAE8]/70">
          <span className="px-2 py-0.5 rounded bg-[#432F2E] border border-[#C4DAE8]/30 text-[#FEEFB8]">
            1. BBox Regression
          </span>
          <span>→</span>
          <span className="px-2 py-0.5 rounded bg-[#432F2E] border border-[#C4DAE8]/30 text-[#FEEFB8]">
            2. Morphological Class
          </span>
          <span>→</span>
          <span className="px-2 py-0.5 rounded bg-[#432F2E] border border-[#C4DAE8]/30 text-[#FEEFB8]">
            3. IoU Thresholding
          </span>
        </div>
      </div>
    );
  }

  // 3. Empty state: Calibrated Lens Reticle
  if (!resultImage) {
    return (
      <div className="relative w-full min-h-[380px] rounded-xl border border-dashed border-[#C4DAE8]/30 bg-[#432F2E]/60 p-6 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Subtle grid */}
        <div className="absolute inset-0 scientific-grid opacity-30 pointer-events-none" />

        {/* Corner calibration tick marks */}
        <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#C4DAE8]/50" />
        <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#C4DAE8]/50" />
        <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-[#C4DAE8]/50" />
        <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#C4DAE8]/50" />

        {/* Viewfinder circle */}
        <div className="relative w-24 h-24 mb-4 rounded-full border border-[#C4DAE8]/30 flex items-center justify-center">
          <div className="absolute inset-2 rounded-full border border-dashed border-[#C4DAE8]/20" />
          <div className="w-10 h-10 rounded-full border border-[#FEEFB8]/40 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#FEEFB8]" />
          </div>
          {/* Axis markers */}
          <div className="absolute top-0 w-px h-2 bg-[#C4DAE8]/60" />
          <div className="absolute bottom-0 w-px h-2 bg-[#C4DAE8]/60" />
          <div className="absolute left-0 h-px w-2 bg-[#C4DAE8]/60" />
          <div className="absolute right-0 h-px w-2 bg-[#C4DAE8]/60" />
        </div>

        <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#FEEFB8] mb-1">
          Optical Viewport · Standby
        </h4>
        <p className="text-xs text-[#C4DAE8]/70 font-mono max-w-xs leading-relaxed">
          Awaiting water sample ingestion. Processed YOLOv8 detections with bounding boxes will render here.
        </p>

        {/* Scale calibration bar */}
        <div className="mt-6 flex items-center gap-2 text-[10px] font-mono text-[#C4DAE8]/50">
          <span className="w-8 h-px bg-[#C4DAE8]/40" />
          <span>100 µm Optical Reference</span>
          <span className="w-8 h-px bg-[#C4DAE8]/40" />
        </div>
      </div>
    );
  }

  // 4. Annotated Image Results View
  return (
    <div className="relative w-full rounded-xl border border-[#C4DAE8]/40 bg-[#432F2E] overflow-hidden shadow-2xl">
      {/* Viewport HUD header bar */}
      <div className="px-3.5 py-2 bg-[#432F2E] border-b border-[#C4DAE8]/20 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#FEEFB8] animate-pulse" />
          <span className="text-[#FEEFB8] font-bold text-[11px] uppercase tracking-wider">
            YOLOv8 Plot Generated
          </span>
        </div>
        <button
          onClick={() => setIsFullscreen(!isFullscreen)}
          className="flex items-center gap-1.5 text-[11px] text-[#C4DAE8] hover:text-[#FEEFB8] transition-colors cursor-pointer"
          title="Toggle Expanded View"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
            {isFullscreen ? (
              <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
            ) : (
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            )}
          </svg>
          <span>{isFullscreen ? "Standard View" : "Expand"}</span>
        </button>
      </div>

      {/* Image container */}
      <div className={`relative flex items-center justify-center bg-[#432F2E] ${isFullscreen ? 'max-h-[750px]' : 'max-h-[500px]'} overflow-hidden`}>
        <img
          src={resultImage}
          alt="YOLOv8 Microplastic Annotated Result"
          className="w-full h-auto object-contain block select-none"
        />

        {/* Corner technical crosshairs */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#FEEFB8] pointer-events-none" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#FEEFB8] pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#FEEFB8] pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#FEEFB8] pointer-events-none" />
      </div>

      {/* Viewport HUD footer info */}
      <div className="px-3.5 py-1.5 bg-[#432F2E]/90 border-t border-[#C4DAE8]/20 flex items-center justify-between text-[10px] font-mono text-[#C4DAE8]/70">
        <span>BOUNDING BOXES &amp; CONFIDENCE ANNOTATED</span>
        <span className="text-[#FEEFB8]">CONF ≥ 0.40</span>
      </div>
    </div>
  );
}
