import React from "react";

/**
 * MetricsBar — Laboratory quantitative telemetry panel.
 * Displays real detection metrics from the YOLOv8 model:
 * - Total particles, fibers, microplastics, avg confidence, inference time, model.
 * - Visual morphology proportion bar (Fibers vs Microplastics).
 * Strictly 3 colors: #432F2E, #C4DAE8, #FEEFB8.
 */

const METRIC_CONFIG = [
  {
    key: "particlesDetected",
    label: "Total Particles",
    unit: "",
    highlight: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="12" r="3" fill="currentColor" />
        <circle cx="12" cy="12" r="9" strokeDasharray="3 3" />
        <line x1="12" y1="1" x2="12" y2="4" />
        <line x1="12" y1="20" x2="12" y2="23" />
        <line x1="1" y1="12" x2="4" y2="12" />
        <line x1="20" y1="12" x2="23" y2="12" />
      </svg>
    ),
  },
  {
    key: "fibersDetected",
    label: "Fibers",
    unit: "",
    highlight: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M3 17c3-3 5-1 8-4s2-6 7-6 3 2 3 2" />
        <path d="M4 21c3-2 6-2 9-5s1-7 5-8" strokeDasharray="2 2" />
      </svg>
    ),
  },
  {
    key: "fragmentsDetected",
    label: "Microplastics",
    unit: "",
    highlight: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <polygon points="12 2 19 8 16 17 8 20 4 12" />
      </svg>
    ),
  },
  {
    key: "avgConfidence",
    label: "Avg Confidence",
    unit: "%",
    highlight: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    key: "inferenceTime",
    label: "Inference Latency",
    unit: "ms",
    highlight: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    key: "modelVersion",
    label: "Neural Architecture",
    unit: "",
    highlight: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
];

export default function MetricsBar({ metrics, visible }) {
  if (!visible || !metrics) return null;

  const total = (metrics.fibersDetected || 0) + (metrics.fragmentsDetected || 0);
  const fiberPct = total > 0 ? Math.round(((metrics.fibersDetected || 0) / total) * 100) : 0;
  const fragmentPct = total > 0 ? 100 - fiberPct : 0;

  return (
    <section className="mt-10 space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[#C4DAE8]/20 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#FEEFB8]" />
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FEEFB8] font-mono">
            03 / Quantitative Telemetry &amp; Analytics
          </h2>
        </div>
        <div className="text-[11px] font-mono text-[#C4DAE8]/70 flex items-center gap-2">
          <span className="hidden sm:inline">SAMPLE SYNCHRONIZED</span>
          <span className="px-2 py-0.5 rounded bg-[#C4DAE8]/10 border border-[#C4DAE8]/30 text-[#FEEFB8]">
            CONF ≥ 0.40
          </span>
        </div>
      </div>

      {/* 6 Metric Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {METRIC_CONFIG.map((conf) => {
          const val = metrics[conf.key] ?? "—";
          return (
            <div
              key={conf.key}
              className={`
                relative overflow-hidden rounded-xl p-4 border transition-all duration-200
                flex flex-col justify-between
                ${
                  conf.highlight
                    ? "bg-[#432F2E] border-[#FEEFB8] shadow-lg"
                    : "bg-[#432F2E] border-[#C4DAE8]/30 hover:border-[#C4DAE8]/60"
                }
              `}
            >
              {/* Corner accent for highlighted card */}
              {conf.highlight && (
                <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-[#FEEFB8]/25 to-transparent pointer-events-none" />
              )}

              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono font-medium text-[#C4DAE8]/80 uppercase tracking-wider truncate">
                  {conf.label}
                </span>
                <span className={conf.highlight ? "text-[#FEEFB8]" : "text-[#C4DAE8]"}>
                  {conf.icon}
                </span>
              </div>

              <div>
                <p className={`text-2xl sm:text-3xl font-extrabold tracking-tight font-mono ${conf.highlight ? "text-[#FEEFB8]" : "text-[#C4DAE8]"}`}>
                  {val}
                  {conf.unit && val !== "—" && (
                    <span className="text-xs font-semibold ml-1 text-[#C4DAE8]/70">
                      {conf.unit}
                    </span>
                  )}
                </p>
                <p className="text-[10px] font-mono text-[#C4DAE8]/50 mt-1">
                  YOLOv8 Observed
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Particle Morphology Breakdown Visual Bar */}
      {total > 0 && (
        <div className="rounded-xl border border-[#C4DAE8]/30 bg-[#432F2E] p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <span className="text-xs font-mono font-bold text-[#FEEFB8] uppercase tracking-wider flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[#C4DAE8]">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
              Morphological Composition Ratio
            </span>
            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#C4DAE8]" />
                <span className="text-[#C4DAE8]">Fibers: {metrics.fibersDetected} ({fiberPct}%)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#FEEFB8]" />
                <span className="text-[#FEEFB8]">Microplastics: {metrics.fragmentsDetected} ({fragmentPct}%)</span>
              </div>
            </div>
          </div>

          {/* Visual split progress bar */}
          <div className="w-full h-3 rounded-full bg-[#432F2E] border border-[#C4DAE8]/30 overflow-hidden flex">
            <div
              style={{ width: `${fiberPct}%` }}
              className="h-full bg-[#C4DAE8] transition-all duration-700 ease-out"
              title={`Fibers: ${fiberPct}%`}
            />
            <div
              style={{ width: `${fragmentPct}%` }}
              className="h-full bg-[#FEEFB8] transition-all duration-700 ease-out"
              title={`Microplastics: ${fragmentPct}%`}
            />
          </div>
        </div>
      )}
    </section>
  );
}
