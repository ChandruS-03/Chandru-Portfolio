"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, FileText } from "lucide-react";
import { LinkedinIcon } from "@/components/Icons";
import ThemeSelector from "@/components/ThemeSelector";
import { portfolioData } from "@/data/portfolio";
import { useResumeModal } from "@/context/ResumeModalContext";

export default function Navbar() {
  const { openResume } = useResumeModal();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[var(--bg-nav)] backdrop-blur-md border-b border-[var(--border-card)] shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Signature Branding */}
        <a
          href="#"
          onClick={scrollToTop}
          className="text-2xl md:text-3xl font-[family-name:var(--font-signature)] text-[var(--text-primary)] hover:text-[var(--accent)] hover:scale-105 active:scale-95 transition-all duration-200 tracking-wide select-none cursor-pointer group flex items-center"
          title="Chandru Srinivasan — Scroll to top"
          aria-label="Chandru Srinivasan — Back to top"
        >
          <span className="group-hover:drop-shadow-[0_0_10px_var(--accent-subtle)] transition-all duration-200">
            {portfolioData.personal.signatureLogo}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]">
          {portfolioData.navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="hover:text-[var(--text-primary)] transition-colors hover:scale-105 active:scale-95 duration-150"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right Actions: Resume Button, LinkedIn button & Multi-theme Selector */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Resume Trigger Button */}
          <button
            onClick={openResume}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95 transition-all shadow-sm group"
            title="View & Download Resume"
          >
            <FileText className="w-3.5 h-3.5 text-blue-400 group-hover:scale-110 transition-transform" />
            <span>Resume</span>
          </button>

          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-700/80 bg-slate-900/60 text-xs font-medium text-slate-200 hover:bg-slate-800 hover:border-slate-600 transition-all"
          >
            <LinkedinIcon className="w-3.5 h-3.5 text-blue-400" />
            <span>LinkedIn</span>
          </a>

          {/* Dedicated Theme Selector with Swatches */}
          <ThemeSelector />

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[var(--bg-nav)] backdrop-blur-xl border-b border-[var(--border-card)] px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {portfolioData.navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors py-1"
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="pt-4 border-t border-[var(--border-card)] flex items-center justify-between gap-3">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openResume();
              }}
              type="button"
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] active:scale-95 transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span>Resume PDF</span>
            </button>
            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] text-xs font-medium text-[var(--text-primary)]"
            >
              <LinkedinIcon className="w-3.5 h-3.5 text-blue-400" />
              <span>Connect on LinkedIn</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
