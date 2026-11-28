import React from "react";

/**
 * RunInferenceButton — High-priority primary action button to trigger YOLOv8 detection.
 * Distinct disabled, hover, active, and loading states.
 * Strictly 3 colors: #432F2E, #C4DAE8, #FEEFB8.
 */
export default function RunInferenceButton({ onClick, disabled, loading }) {
  const isDisabled = disabled || loading;

  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      aria-busy={loading}
      className={`
        w-full mt-5 relative group overflow-hidden rounded-xl font-mono text-xs sm:text-sm font-bold
        px-6 py-3.5 transition-all duration-200 select-none cursor-pointer
        flex items-center justify-center gap-2.5 tracking-wider uppercase
        ${
          isDisabled
            ? "bg-[#C4DAE8]/10 text-[#C4DAE8]/35 border border-[#C4DAE8]/15 cursor-not-allowed shadow-none"
            : "bg-[#FEEFB8] text-[#432F2E] hover:bg-[#C4DAE8] hover:scale-[1.01] active:scale-[0.99] shadow-lg border border-[#FEEFB8]"
        }
      `}
    >
      {/* Background sweep shimmer on hover when enabled */}
      {!isDisabled && (
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-[#C4DAE8]/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
      )}

      {loading ? (
        <>
          {/* Scientific radar scanning animation */}
          <div className="relative w-4 h-4">
            <svg
              className="animate-spin w-4 h-4 text-[#432F2E]"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-90"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          </div>
          <span className="tracking-wide">Analysing microscopic particles...</span>
        </>
      ) : (
        <>
          {/* Scientific scan reticle icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 flex-shrink-0"
          >
            <path d="M3 7V5a2 2 0 0 1 2-2h2" />
            <path d="M17 3h2a2 2 0 0 1 2 2v2" />
            <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
            <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
          <span>Run Neural Inference</span>
        </>
      )}
    </button>
  );
}
