"use client";

import { FileText } from "lucide-react";
import { useResumeModal } from "@/context/ResumeModalContext";

export default function ResumeFAB() {
  const { openResume } = useResumeModal();

  return (
    <button
      onClick={openResume}
      type="button"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-3.5 py-3 sm:px-4 sm:py-2.5 rounded-full bg-[var(--bg-card)]/90 backdrop-blur-md border border-[var(--border-card)] text-[var(--text-primary)] shadow-2xl shadow-black/50 hover:scale-105 hover:border-[var(--accent)] active:scale-95 transition-all duration-300 group theme-card ring-1 ring-white/10"
      aria-label="Open Resume Preview"
      title="View & Download Resume"
    >
      <div className="p-1 rounded-full bg-blue-500/15 text-blue-400 group-hover:scale-110 transition-transform">
        <FileText className="w-4 h-4" />
      </div>
      <span className="text-xs sm:text-sm font-semibold hidden sm:inline tracking-wide">
        Resume
      </span>
    </button>
  );
}
