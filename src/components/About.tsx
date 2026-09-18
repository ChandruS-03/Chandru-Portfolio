import { Globe, MapPin, Sparkles, Layers, Cpu, Compass } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
          About & Background
        </h2>
        <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-xl mx-auto font-normal">
          Where engineering rigor meets strategic business innovation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Bio Card */}
        <div className="lg:col-span-8 bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/20 backdrop-blur-sm flex flex-col justify-between theme-card">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)] mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Executive Summary</span>
            </div>

            <p className="text-[var(--text-primary)]/90 text-base sm:text-lg leading-relaxed mb-6 font-normal">
              {portfolioData.about.summary}
            </p>
          </div>

          {/* Strategic Pillar Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[var(--border-card)]">
            <div className="bg-[var(--bg-badge)] border border-[var(--border-badge)] p-4 rounded-xl">
              <div className="flex items-center gap-2 text-[var(--text-primary)] font-semibold text-sm mb-1">
                <Layers className="w-4 h-4 text-blue-400" />
                <span>Solution Architecture</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Structuring technical systems that scale predictably and eliminate operational waste.
              </p>
            </div>

            <div className="bg-[var(--bg-badge)] border border-[var(--border-badge)] p-4 rounded-xl">
              <div className="flex items-center gap-2 text-[var(--text-primary)] font-semibold text-sm mb-1">
                <Compass className="w-4 h-4 text-purple-400" />
                <span>Creative Strategy</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Formulating brand narratives, pitch proposals, and data-backed campaign roadmaps.
              </p>
            </div>

            <div className="bg-[var(--bg-badge)] border border-[var(--border-badge)] p-4 rounded-xl">
              <div className="flex items-center gap-2 text-[var(--text-primary)] font-semibold text-sm mb-1">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <span>Machine Learning</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Applied optimization algorithms (DE, CTGAN) and predictive classification modeling.
              </p>
            </div>
          </div>
        </div>

        {/* Side Info Cards */}
        <div className="lg:col-span-4 space-y-6">
          {/* Languages */}
          <div className="bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl p-6 shadow-xl shadow-black/20 backdrop-blur-sm theme-card">
            <div className="flex items-center gap-2 text-[var(--text-primary)] font-bold text-base mb-4">
              <Globe className="w-4 h-4 text-blue-400" />
              <span>Languages</span>
            </div>
            <div className="space-y-3">
              {portfolioData.about.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-badge)] border border-[var(--border-badge)]"
                >
                  <span className="text-sm font-semibold text-[var(--text-primary)]">{lang.name}</span>
                  <span className="text-xs text-[var(--text-secondary)] bg-[var(--bg-card)] px-2.5 py-1 rounded-md border border-[var(--border-card)]">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl p-6 shadow-xl shadow-black/20 backdrop-blur-sm theme-card">
            <div className="flex items-center gap-2 text-[var(--text-primary)] font-bold text-base mb-3">
              <MapPin className="w-4 h-4 text-rose-400" />
              <span>Location & Availability</span>
            </div>
            <p className="text-sm text-[var(--text-primary)] mb-2 font-medium">
              {portfolioData.about.locations}
            </p>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Open to on-site, hybrid, and remote strategic technology & engineering opportunities worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
