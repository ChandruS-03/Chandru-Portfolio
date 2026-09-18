import { Calendar, MapPin, CheckCircle2, Building2 } from "lucide-react";
import { portfolioData, ExperienceItem } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 max-w-5xl mx-auto scroll-mt-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
          Work Experience
        </h2>
        <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-xl mx-auto font-normal">
          A progression of strategic, technical, and data-driven achievements.
        </p>
      </div>

      <div className="space-y-8 relative before:absolute before:inset-0 before:left-4 md:before:left-8 before:w-0.5 before:bg-gradient-to-b before:from-[var(--accent)] before:via-[var(--border-card)] before:to-transparent">
        {portfolioData.experience.map((item: ExperienceItem) => (
          <div
            key={item.id}
            className="relative pl-10 md:pl-16 group"
          >
            {/* Timeline Node */}
            <div className="absolute left-1 md:left-5 top-1.5 w-6 h-6 rounded-full bg-[var(--bg-page)] border-2 border-[var(--accent)] flex items-center justify-center group-hover:scale-110 transition-all shadow-lg shadow-[var(--accent)]/20">
              <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            </div>

            {/* Experience Card */}
            <div className="bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl p-6 sm:p-8 transition-all duration-300 shadow-xl shadow-black/20 backdrop-blur-sm theme-card">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {item.role}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[var(--text-primary)]/90 font-medium text-base mt-0.5">
                    <Building2 className="w-4 h-4 text-[var(--accent)]" />
                    <span>{item.company}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[var(--text-secondary)]">
                  <div className="flex items-center gap-1.5 bg-[var(--bg-badge)] px-3 py-1 rounded-full border border-[var(--border-badge)]">
                    <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>{item.period}</span>
                  </div>
                  {item.location && (
                    <div className="flex items-center gap-1.5 bg-[var(--bg-badge)] px-3 py-1 rounded-full border border-[var(--border-badge)]">
                      <MapPin className="w-3.5 h-3.5 opacity-70" />
                      <span>{item.location}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Highlights & Functional Areas */}
              <div className="space-y-3 mb-6">
                {item.highlights.map((hl, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[var(--text-primary)] font-semibold">{hl.label}: </strong>
                      <span className="text-[var(--text-secondary)]">{hl.text}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Skills Tags */}
              {item.skills && (
                <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border-card)]">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--bg-badge)] text-[var(--text-secondary)] border border-[var(--border-badge)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
