import React, { useState, useMemo } from "react";

/**
 * DetectionLog — Detailed inventory table of individual detected particles.
 * Allows filtering by morphology (All, Fiber, Microplastic) and displays
 * exact bounding box coordinates and confidence levels.
 * Strictly 3 colors: #432F2E, #C4DAE8, #FEEFB8.
 */
export default function DetectionLog({ detections, visible }) {
  const [filterClass, setFilterClass] = useState("all");

  const filteredDetections = useMemo(() => {
    if (!detections) return [];
    if (filterClass === "all") return detections;
    return detections.filter(
      (d) => (d.class || "Microplastic").toLowerCase() === filterClass.toLowerCase()
    );
  }, [detections, filterClass]);

  if (!visible || !detections || detections.length === 0) return null;

  const fiberCount = detections.filter(
    (d) => (d.class || "").toLowerCase() === "fiber"
  ).length;
  const microplasticCount = detections.length - fiberCount;

  return (
    <section className="mt-10">
      {/* Header and Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 border-b border-[#C4DAE8]/20 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#FEEFB8]" />
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FEEFB8] font-mono">
            04 / Individual Particle Inventory
          </h2>
          <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[#C4DAE8]/10 text-[#C4DAE8] border border-[#C4DAE8]/30">
            {detections.length} Total
          </span>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto bg-[#432F2E] p-1 rounded-lg border border-[#C4DAE8]/30 text-xs font-mono">
          <button
            onClick={() => setFilterClass("all")}
            className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
              filterClass === "all"
                ? "bg-[#C4DAE8] text-[#432F2E] font-bold"
                : "text-[#C4DAE8] hover:text-[#FEEFB8]"
            }`}
          >
            All ({detections.length})
          </button>
          <button
            onClick={() => setFilterClass("fiber")}
            className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
              filterClass === "fiber"
                ? "bg-[#C4DAE8] text-[#432F2E] font-bold"
                : "text-[#C4DAE8] hover:text-[#FEEFB8]"
            }`}
          >
            Fibers ({fiberCount})
          </button>
          <button
            onClick={() => setFilterClass("microplastic")}
            className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
              filterClass === "microplastic"
                ? "bg-[#FEEFB8] text-[#432F2E] font-bold"
                : "text-[#C4DAE8] hover:text-[#FEEFB8]"
            }`}
          >
            Microplastics ({microplasticCount})
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto rounded-xl border border-[#C4DAE8]/30 bg-[#432F2E] shadow-xl">
        <table className="w-full text-xs font-mono border-collapse">
          <thead>
            <tr className="bg-[#432F2E] border-b border-[#C4DAE8]/30 text-[#C4DAE8]/80 text-[11px] uppercase tracking-wider">
              <th className="text-left px-4 py-3 font-semibold w-12">#</th>
              <th className="text-left px-4 py-3 font-semibold">Morphology Class</th>
              <th className="text-left px-4 py-3 font-semibold">Neural Confidence</th>
              <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">
                Bounding Box [X1, Y1, X2, Y2]
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#C4DAE8]/15">
            {filteredDetections.map((det, idx) => {
              const className = det.class || "Microplastic";
              const isFiber = className.toLowerCase() === "fiber";
              const confidencePct = Math.round(det.confidence * 100);

              return (
                <tr
                  key={idx}
                  className="hover:bg-[#C4DAE8]/5 transition-colors"
                >
                  {/* Particle ID */}
                  <td className="px-4 py-3 text-[#C4DAE8]/60 font-semibold">
                    {String(idx + 1).padStart(2, "0")}
                  </td>

                  {/* Morphology Class */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full flex-shrink-0 ${
                          isFiber ? "bg-[#C4DAE8]" : "bg-[#FEEFB8]"
                        }`}
                      />
                      <span className={`font-semibold ${isFiber ? "text-[#C4DAE8]" : "text-[#FEEFB8]"}`}>
                        {className}
                      </span>
                    </div>
                  </td>

                  {/* Confidence Pill */}
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold border ${
                        confidencePct >= 80
                          ? "bg-[#FEEFB8] text-[#432F2E] border-[#FEEFB8]"
                          : "bg-[#C4DAE8] text-[#432F2E] border-[#C4DAE8]"
                      }`}
                    >
                      {confidencePct}% Conf
                    </span>
                  </td>

                  {/* Coordinates */}
                  <td className="px-4 py-3 text-[#C4DAE8]/70 hidden md:table-cell">
                    {det.coordinates
                      ? `[${det.coordinates.map((c) => Math.round(c)).join(", ")}]`
                      : "N/A"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filteredDetections.length === 0 && (
        <div className="p-8 text-center text-xs font-mono text-[#C4DAE8]/60 border border-t-0 border-[#C4DAE8]/30 rounded-b-xl bg-[#432F2E]">
          No particles matched the selected filter criteria.
        </div>
      )}
    </section>
  );
}
