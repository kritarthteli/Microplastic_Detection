import React from "react";

/**
 * ImagePreview — Displays the selected microscopic sample thumbnail with metadata,
 * specimen readiness status, and remove/replace controls.
 * Strictly 3 colors: #432F2E, #C4DAE8, #FEEFB8.
 */
export default function ImagePreview({ file, preview, onRemove }) {
  if (!preview) return null;

  const sizeFormatted = file
    ? file.size > 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
      : `${(file.size / 1024).toFixed(1)} KB`
    : "—";
  const name = file?.name ?? "microscopy_sample.png";

  return (
    <div className="mt-4 p-3.5 rounded-xl bg-[#432F2E] border border-[#C4DAE8]/35 shadow-md flex items-center justify-between gap-3">
      {/* Thumbnail with scientific reticle border */}
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="relative w-14 h-14 rounded-lg overflow-hidden border border-[#C4DAE8]/60 bg-[#432F2E] flex-shrink-0">
          <img
            src={preview}
            alt="Sample Specimen Preview"
            className="w-full h-full object-cover"
          />
          {/* Subtle reticle watermark */}
          <div className="absolute inset-0 pointer-events-none border border-[#FEEFB8]/40" />
          <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-[#FEEFB8]" />
          <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-[#FEEFB8]" />
        </div>

        {/* Metadata */}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#C4DAE8] text-[#432F2E] font-bold">
              SPECIMEN
            </span>
            <p className="text-xs font-semibold text-[#FEEFB8] truncate font-sans max-w-[180px] sm:max-w-[240px]" title={name}>
              {name}
            </p>
          </div>
          
          <div className="flex items-center gap-2 text-[11px] font-mono text-[#C4DAE8]/80 mt-1">
            <span>{sizeFormatted}</span>
            <span>·</span>
            <span className="text-[#FEEFB8]/90 font-medium">Ready for YOLOv8</span>
          </div>
        </div>
      </div>

      {/* Remove / Replace action */}
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          type="button"
          title="Remove sample"
          className="p-2 rounded-lg bg-[#C4DAE8]/10 border border-[#C4DAE8]/30 text-[#C4DAE8] hover:text-[#432F2E] hover:bg-[#C4DAE8] transition-colors cursor-pointer flex-shrink-0"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
}
