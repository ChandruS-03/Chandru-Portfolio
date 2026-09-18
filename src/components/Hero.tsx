"use client";

import Image from "next/image";
import { ArrowDownRight, BookOpen, Mail, GraduationCap, Award, Briefcase, FileText } from "lucide-react";
import { LinkedinIcon } from "@/components/Icons";
import { portfolioData, QuickBadge } from "@/data/portfolio";
import { useResumeModal } from "@/context/ResumeModalContext";

export default function Hero() {
  const { openResume } = useResumeModal();
  const getBadgeIcon = (iconType?: string) => {
    switch (iconType) {
      case "education":
        return <GraduationCap className="w-3.5 h-3.5 text-blue-400 shrink-0" />;
      case "research":
        return <Award className="w-3.5 h-3.5 text-purple-400 shrink-0" />;
      case "work":
        return <Briefcase className="w-3.5 h-3.5 text-emerald-400 shrink-0" />;
      default:
        return <Award className="w-3.5 h-3.5 text-blue-400 shrink-0" />;
    }
  };

  return (
    <section id="hero" className="relative min-h-[94vh] flex flex-col justify-center items-center pt-28 pb-16 px-6 glow-ambient overflow-hidden">
      {/* Ambient background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[var(--glow-color)] blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[250px] bg-[var(--glow-color)] blur-[110px] rounded-full pointer-events-none opacity-60" />

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Profile Avatar Frame with Ring */}
        <div className="relative mb-8 group">
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-blue-500/30 to-indigo-500/30 blur-md group-hover:blur-lg transition-all duration-300" />
          <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-[3px] border-[var(--border-card)] shadow-2xl ring-4 ring-[var(--accent)]/30 bg-[var(--bg-card)]">
            <Image
              src={portfolioData.personal.avatarUrl}
              alt={portfolioData.personal.name}
              fill
              priority
              unoptimized
              sizes="(max-width: 768px) 160px, 192px"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Quick Stats Badges Pill Row */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6 max-w-2xl">
          {portfolioData.quickBadges.map((badge: QuickBadge, idx: number) => (
            <div
              key={idx}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] backdrop-blur-md text-xs font-medium text-[var(--text-secondary)] shadow-sm theme-card"
            >
              {getBadgeIcon(badge.iconType)}
              <span>{badge.text}</span>
            </div>
          ))}
        </div>

        {/* Name Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
          {portfolioData.personal.name}
        </h1>

        {/* Role Subtitle */}
        <h2 className="text-xl sm:text-2xl font-semibold text-[var(--text-primary)]/90 mb-4 tracking-tight">
          {portfolioData.personal.roleSubtitle}
        </h2>

        {/* Value Tagline */}
        <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          {portfolioData.personal.valueTagline}
        </p>

        {/* CTA Buttons Row */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-8">
          <a
            href="#projects"
            className="theme-btn-primary font-semibold px-6 py-2.5 rounded-lg flex items-center gap-2 active:scale-95 transition-all shadow-md text-sm sm:text-base cursor-pointer"
          >
            <span>View Work</span>
            <ArrowDownRight className="w-4 h-4" />
          </a>

          <button
            onClick={openResume}
            type="button"
            className="border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--text-primary)] font-medium px-5 py-2.5 rounded-lg flex items-center gap-2 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95 transition-all text-sm sm:text-base cursor-pointer backdrop-blur-sm shadow-sm group"
            title="View & Download Resume PDF"
          >
            <FileText className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
            <span>Resume</span>
          </button>

          <a
            href="#research"
            className="theme-btn-secondary font-medium px-6 py-2.5 rounded-lg flex items-center gap-2 active:scale-95 transition-all text-sm sm:text-base cursor-pointer backdrop-blur-sm border"
          >
            <BookOpen className="w-4 h-4 text-purple-400" />
            <span>Read Research</span>
          </a>

          <a
            href="#contact"
            className="border border-[var(--accent)]/50 bg-[var(--accent-subtle)] text-[var(--text-primary)] font-medium px-6 py-2.5 rounded-lg flex items-center gap-2 hover:border-[var(--accent)] active:scale-95 transition-all text-sm sm:text-base cursor-pointer backdrop-blur-sm"
          >
            <Mail className="w-4 h-4 text-blue-400" />
            <span>Contact Me</span>
          </a>
        </div>

        {/* Quick Social Icons */}
        <div className="flex items-center gap-4 text-[var(--text-secondary)] text-xs">
          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
          >
            <LinkedinIcon className="w-4 h-4 text-blue-400" />
            <span>{portfolioData.personal.linkedinName}</span>
          </a>
          <span className="opacity-40">·</span>
          <a
            href={`mailto:${portfolioData.personal.email}`}
            className="flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
          >
            <Mail className="w-4 h-4 text-blue-400" />
            <span>{portfolioData.personal.email}</span>
          </a>
        </div>
      </div>

      {/* Stylized Bottom-Right Corner Monogram Logo */}
      <div className="absolute bottom-6 right-8 hidden sm:block select-none pointer-events-none opacity-60">
        <span className="text-3xl font-[family-name:var(--font-signature)] text-[var(--text-secondary)] italic">
          c
        </span>
      </div>
    </section>
  );
}
