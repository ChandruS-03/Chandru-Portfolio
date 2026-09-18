"use client";

import { Download, ExternalLink, X, FileText } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md transition-opacity duration-300 animate-in fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Modal Container */}
      <div className="relative w-full max-w-5xl h-[92vh] max-h-[920px] bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden theme-card transition-all duration-300 animate-in zoom-in-95">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[var(--border-card)] bg-[var(--bg-nav)]/80 backdrop-blur-md shrink-0">
          {/* Title & Document Meta */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/25 shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3
                id="resume-modal-title"
                className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-tight"
              >
                Chandru Srinivasan — Resume
              </h3>
              <p className="text-xs text-[var(--text-secondary)] hidden sm:block">
                Solutions Strategist | Computer Science & Engineering
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Download PDF Button */}
            <a
              href="/Srinivasan%20CHANDRU%20-%20CV.pdf"
              download="Srinivasan CHANDRU - CV.pdf"
              className="theme-btn-primary px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
              title="Download Resume PDF"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Download PDF</span>
              <span className="sm:hidden">Download</span>
            </a>

            {/* Open in New Tab Button */}
            <a
              href="/Srinivasan%20CHANDRU%20-%20CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-[var(--border-card)] bg-[var(--bg-badge)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] active:scale-95 transition-all"
              title="Open PDF in new tab"
            >
              <ExternalLink className="w-4 h-4" />
            </a>

            {/* Close Button */}
            <button
              onClick={onClose}
              type="button"
              className="p-2 rounded-lg border border-[var(--border-card)] bg-[var(--bg-badge)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-red-500/50 hover:bg-red-500/10 active:scale-95 transition-all ml-1"
              aria-label="Close resume modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Viewer Body with embedded PDF iframe & fallback */}
        <div className="flex-1 w-full h-full p-2 sm:p-4 bg-black/40 overflow-hidden flex flex-col">
          <iframe
            src="/Srinivasan%20CHANDRU%20-%20CV.pdf#toolbar=0"
            title="Chandru Srinivasan Resume Preview"
            className="w-full h-full rounded-xl border border-[var(--border-card)] bg-slate-950/60 shadow-inner"
          />

          {/* Friendly Mobile/Browser Fallback Footer */}
          <div className="pt-2 px-1 text-center text-xs text-[var(--text-secondary)] flex items-center justify-center gap-2">
            <span>Viewing inline PDF preview.</span>
            <span className="opacity-50">·</span>
            <a
              href="/Srinivasan%20CHANDRU%20-%20CV.pdf"
              download="Srinivasan CHANDRU - CV.pdf"
              className="text-[var(--accent)] hover:underline font-medium"
            >
              Click here to download directly
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
