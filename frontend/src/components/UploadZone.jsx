import React, { useRef, useState } from "react";

/**
 * UploadZone — Scientific sample ingestion port with drag-and-drop,
 * specimen slide illustration, and precise optical styling.
 * Strictly 3 colors: #432F2E, #C4DAE8, #FEEFB8.
 */
export default function UploadZone({ onFileSelect, disabled }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      onFileSelect(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleInputChange = (e) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
    e.target.value = "";
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => !disabled && inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && !disabled && inputRef.current?.click()}
      aria-label="Upload water sample image"
      className={`
        relative group overflow-hidden rounded-xl border-2 border-dashed
        p-8 text-center transition-all duration-300 cursor-pointer
        flex flex-col items-center justify-center min-h-[260px]
        ${
          isDragging
            ? "border-[#FEEFB8] bg-[#C4DAE8]/10 scale-[1.01]"
            : "border-[#C4DAE8]/40 bg-[#432F2E]/60 hover:border-[#C4DAE8] hover:bg-[#C4DAE8]/5"
        }
        ${disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : ""}
      `}
    >
      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleInputChange}
      />

      {/* Optical specimen grid overlay */}
      <div className="absolute inset-0 scientific-grid opacity-30 pointer-events-none" />

      {/* Corner calibration tick marks */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[#C4DAE8]/60" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-[#C4DAE8]/60" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[#C4DAE8]/60" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#C4DAE8]/60" />

      {/* Microscope Slide / Specimen Carrier Icon */}
      <div className="relative mb-4 w-16 h-16 rounded-2xl bg-[#432F2E] border border-[#C4DAE8]/40 flex items-center justify-center group-hover:border-[#FEEFB8] transition-colors duration-300 shadow-md">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-9 h-9"
        >
          {/* Microscope slide rectangle */}
          <rect x="8" y="14" width="32" height="20" rx="3" stroke="#C4DAE8" strokeWidth="1.75" />
          {/* Circular coverslip chamber */}
          <circle cx="24" cy="24" r="7" stroke="#FEEFB8" strokeWidth="1.5" strokeDasharray="3 2" />
          {/* Microplastic particle markers */}
          <circle cx="23" cy="23" r="2" fill="#FEEFB8" />
          <circle cx="27" cy="25" r="1.2" fill="#C4DAE8" />
          {/* Ingestion arrow */}
          <path d="M24 6V12M24 12L20 8.5M24 12L28 8.5" stroke="#C4DAE8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="absolute -bottom-1 -right-1 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FEEFB8] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FEEFB8]"></span>
        </span>
      </div>

      {/* Instructions */}
      <h3 className="text-base font-semibold text-[#FEEFB8] mb-1 font-sans">
        Drop Microscopy Sample Here
      </h3>
      <p className="text-xs text-[#C4DAE8]/80 max-w-sm mb-4 font-mono">
        Drag &amp; drop an optical water specimen or select from local storage
      </p>

      {/* Browse Files CTA */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C4DAE8] text-[#432F2E] font-medium text-xs font-mono tracking-wide shadow transition-all duration-200 group-hover:bg-[#FEEFB8]">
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
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="12" y1="18" x2="12" y2="12" />
          <line x1="9" y1="15" x2="15" y2="15" />
        </svg>
        <span>Browse Sample Image</span>
      </div>

      {/* File format specs */}
      <div className="mt-4 flex items-center gap-2 text-[11px] font-mono text-[#C4DAE8]/60">
        <span>PNG · JPG · JPEG · TIFF</span>
        <span>—</span>
        <span>Max 20 MB</span>
      </div>

      {/* Dragging active state overlay */}
      {isDragging && (
        <div className="absolute inset-0 rounded-xl bg-[#432F2E]/95 border-2 border-[#FEEFB8] flex flex-col items-center justify-center z-20">
          <div className="w-10 h-10 rounded-full border-2 border-dashed border-[#FEEFB8] flex items-center justify-center animate-spin mb-2">
            <div className="w-3 h-3 bg-[#FEEFB8] rounded-full" />
          </div>
          <span className="text-[#FEEFB8] font-bold text-sm font-mono tracking-wider">
            RELEASE TO LOAD SPECIMEN
          </span>
        </div>
      )}
    </div>
  );
}
