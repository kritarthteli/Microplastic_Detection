import React, { useState, useCallback } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import UploadZone from "./components/UploadZone";
import ImagePreview from "./components/ImagePreview";
import RunInferenceButton from "./components/RunInferenceButton";
import ResultsViewer from "./components/ResultsViewer";
import MetricsBar from "./components/MetricsBar";
import DetectionLog from "./components/DetectionLog";
import Footer from "./components/Footer";

// Initial application state
const INITIAL_STATE = {
  uploadedFile: null,       // File object
  previewUrl: null,         // Object URL for local image preview
  status: "idle",           // "idle" | "loading" | "done" | "error"
  resultImageUrl: null,     // Base64 annotated image returned by YOLOv8 backend
  metrics: null,            // { particlesDetected, fibersDetected, fragmentsDetected, avgConfidence, inferenceTime, modelVersion }
  detections: null,         // Individual detection objects array
  errorMessage: null,
};

export default function App() {
  const [state, setState] = useState(INITIAL_STATE);

  // ------------------------------------------------------------------ //
  // Handlers
  // ------------------------------------------------------------------ //

  const handleFileSelect = useCallback((file) => {
    // Revoke previous preview URL to avoid memory leak
    if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);

    const previewUrl = URL.createObjectURL(file);
    setState({
      ...INITIAL_STATE,
      uploadedFile: file,
      previewUrl,
    });
  }, [state.previewUrl]);

  const handleRemoveFile = useCallback(() => {
    if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
    if (state.resultImageUrl && state.resultImageUrl.startsWith("blob:")) {
      URL.revokeObjectURL(state.resultImageUrl);
    }
    setState(INITIAL_STATE);
  }, [state.previewUrl, state.resultImageUrl]);

  const handleRunInference = useCallback(async () => {
    if (!state.uploadedFile || state.status === "loading") return;

    setState((prev) => ({
      ...prev,
      status: "loading",
      resultImageUrl: null,
      metrics: null,
      detections: null,
      errorMessage: null,
    }));

    try {
      const formData = new FormData();
      formData.append("file", state.uploadedFile);

      // Attempt prediction from standard local Flask backend endpoint
      let response;
      try {
        response = await fetch("http://127.0.0.1:5000/predict", {
          method: "POST",
          body: formData,
        });
      } catch {
        // Fallback to localhost in case 127.0.0.1 binding differs on host machine
        response = await fetch("http://localhost:5000/predict", {
          method: "POST",
          body: formData,
        });
      }

      if (!response.ok) {
        const errorText = await response.text().catch(() => "");
        throw new Error(
          errorText || `Backend responded with HTTP status ${response.status}`
        );
      }

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      const detectionsList = Array.isArray(data.detections) ? data.detections : [];
      const avgConf = detectionsList.length
        ? Math.round(
            (detectionsList.reduce((sum, det) => sum + (det.confidence || 0), 0) /
              detectionsList.length) *
              100
          )
        : 0;

      setState((prev) => ({
        ...prev,
        status: "done",
        resultImageUrl: data.annotated_image,
        metrics: {
          particlesDetected: data.particle_count ?? detectionsList.length,
          fibersDetected: data.fibers_count ?? 0,
          fragmentsDetected: data.fragments_count ?? 0,
          avgConfidence: avgConf,
          inferenceTime: data.inference_time ?? 0,
          modelVersion: "YOLOv8s (V2)",
        },
        detections: detectionsList,
      }));
    } catch (err) {
      console.error("[Inference Pipeline Error]", err);
      setState((prev) => ({
        ...prev,
        status: "error",
        errorMessage:
          err.message ||
          "Unable to connect to Flask backend at http://127.0.0.1:5000. Ensure the Python server is running.",
      }));
    }
  }, [state.uploadedFile, state.status]);

  const handleReset = useCallback(() => {
    handleRemoveFile();
  }, [handleRemoveFile]);

  const handleExport = useCallback(() => {
    if (!state.detections || state.detections.length === 0) return;

    // Create CSV rows conforming to scientific report format
    const csvRows = ["ID,Class,Confidence,Coordinates"];

    state.detections.forEach((det, idx) => {
      const id = String(idx + 1).padStart(2, "0");
      const coordStr = det.coordinates
        ? det.coordinates.map((c) => Math.round(c)).join("; ")
        : "";
      csvRows.push(`${id},${det.class || "Microplastic"},${(det.confidence || 0).toFixed(4)},"${coordStr}"`);
    });

    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `microplastic_specimen_report_${Date.now()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }, [state.detections]);

  // Derived state
  const isLoading = state.status === "loading";
  const hasResult = state.status === "done";
  const hasError = state.status === "error";
  const hasFile = Boolean(state.uploadedFile);

  return (
    <div className="min-h-screen bg-[#97926C] text-[#C4DAE8] flex flex-col font-sans selection:bg-[#FEEFB8] selection:text-[#432F2E]">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Hero Section */}
        <HeroSection onReset={handleReset} hasFile={hasFile} />

        {/* ── Two-Column Detection Workspace ──────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
          
          {/* ── LEFT PANEL: 01 / Sample Input ── */}
          <section className="rounded-2xl border border-[#C4DAE8]/25 bg-[#432F2E] p-6 shadow-xl relative overflow-hidden">
            {/* Subtle technical background grid */}
            <div className="absolute inset-0 scientific-grid opacity-20 pointer-events-none" />

            {/* Panel Header */}
            <div className="relative z-10 flex items-center justify-between pb-4 mb-5 border-b border-[#C4DAE8]/20">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-[#FEEFB8]">
                    01 /
                  </span>
                  <h2 className="text-sm font-bold text-[#FEEFB8] uppercase tracking-wider font-mono">
                    Sample Input
                  </h2>
                </div>
                <p className="text-xs text-[#C4DAE8]/75 mt-0.5 font-mono">
                  Upload a microscopic water sample
                </p>
              </div>
              <StepBadge step="01" />
            </div>

            {/* Upload Zone */}
            <div className="relative z-10">
              <UploadZone onFileSelect={handleFileSelect} disabled={isLoading} />

              {/* Selected File Preview */}
              <ImagePreview
                file={state.uploadedFile}
                preview={state.previewUrl}
                onRemove={handleRemoveFile}
              />

              {/* Error Notice in strict 3-color palette */}
              {hasError && (
                <div className="mt-4 p-3.5 rounded-xl border border-[#FEEFB8] bg-[#432F2E] flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#FEEFB8] text-[#432F2E] flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                    !
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#FEEFB8] font-mono uppercase tracking-wide">
                      Pipeline Interruption
                    </p>
                    <p className="text-xs text-[#C4DAE8] mt-1 font-mono leading-relaxed">
                      {state.errorMessage}
                    </p>
                  </div>
                </div>
              )}

              {/* Run Inference Action Button */}
              <RunInferenceButton
                onClick={handleRunInference}
                disabled={!hasFile}
                loading={isLoading}
              />

              {/* Context Guidance */}
              <p className="mt-3 text-[11px] font-mono text-[#C4DAE8]/60 text-center">
                {hasFile
                  ? "Sample mounted. Click 'Run Neural Inference' to detect microplastics."
                  : "Ingest a microscopy water sample image to begin automated analysis."}
              </p>
            </div>
          </section>

          {/* ── RIGHT PANEL: 02 / Detection Analysis ── */}
          <section className="rounded-2xl border border-[#C4DAE8]/25 bg-[#432F2E] p-6 shadow-xl relative overflow-hidden">
            {/* Subtle technical background grid */}
            <div className="absolute inset-0 scientific-grid opacity-20 pointer-events-none" />

            {/* Panel Header */}
            <div className="relative z-10 flex items-center justify-between pb-4 mb-5 border-b border-[#C4DAE8]/20">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-[#FEEFB8]">
                    02 /
                  </span>
                  <h2 className="text-sm font-bold text-[#FEEFB8] uppercase tracking-wider font-mono">
                    Detection Analysis
                  </h2>
                </div>
                <p className="text-xs text-[#C4DAE8]/75 mt-0.5 font-mono">
                  YOLOv8 annotated output &amp; bounding box telemetry
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                {hasResult && state.detections?.length > 0 && (
                  <button
                    onClick={handleExport}
                    className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#432F2E] bg-[#C4DAE8] hover:bg-[#FEEFB8] border border-[#C4DAE8] rounded-lg px-3 py-1.5 transition-colors cursor-pointer shadow-sm"
                    title="Export Detection CSV Report"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-3.5 h-3.5"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    <span>Export CSV</span>
                  </button>
                )}
                <StepBadge step="02" />
              </div>
            </div>

            {/* Optical Detection Output Viewport */}
            <div className="relative z-10">
              <ResultsViewer
                resultImage={state.resultImageUrl}
                loading={isLoading}
                error={hasError ? state.errorMessage : null}
              />
            </div>
          </section>

        </div>

        {/* ── Results & Telemetry Analytics Section ──────────────── */}
        <MetricsBar metrics={state.metrics} visible={hasResult} />

        {/* ── Individual Detections Log Table ─────────────────────── */}
        <DetectionLog detections={state.detections} visible={hasResult} />

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

/** Step indicator badge adhering strictly to 3 colors */
function StepBadge({ step }) {
  return (
    <span className="text-[11px] font-mono font-bold text-[#FEEFB8] border border-[#C4DAE8]/40 bg-[#C4DAE8]/10 rounded-md px-2 py-0.5">
      PHASE {step}
    </span>
  );
}
