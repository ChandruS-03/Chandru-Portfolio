import { GraduationCap, Award, CheckCircle, School, ExternalLink } from "lucide-react";
import { portfolioData, EducationItem, CertificationItem } from "@/data/portfolio";

export default function Credentials() {
  return (
    <section id="credentials" className="py-20 px-6 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
          Education & Certifications
        </h2>
        <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-xl mx-auto font-normal">
          Academic foundations and industry-recognized professional credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Education Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-2.5 text-lg font-bold text-[var(--text-primary)] mb-2">
            <div className="p-2 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/20">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span>Academic Education</span>
          </div>

          <div className="space-y-4">
            {portfolioData.education.map((item: EducationItem, idx: number) => (
              <div
                key={idx}
                className="bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl p-6 transition-all duration-300 shadow-xl shadow-black/20 backdrop-blur-sm group hover:-translate-y-1 theme-card"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {item.degree}
                  </h3>
                  {item.grade && (
                    <span className="bg-blue-500/15 text-blue-400 text-xs px-2.5 py-1 rounded-full border border-blue-500/30 font-semibold shrink-0">
                      {item.grade}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-[var(--text-primary)]/80 text-sm mb-2 font-medium">
                  <School className="w-4 h-4 opacity-70 shrink-0" />
                  <span>{item.institution}</span>
                </div>

                <div className="text-xs text-[var(--text-secondary)] flex items-center justify-between">
                  <span>{item.period}</span>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-blue-400 hover:underline"
                    >
                      Institution Info <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2.5 text-lg font-bold text-[var(--text-primary)]">
              <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                <Award className="w-5 h-5" />
              </div>
              <span>Industry Certifications</span>
            </div>
            <span className="text-xs text-[var(--text-secondary)] hidden sm:inline">
              Click to view credential
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {portfolioData.certifications.map((cert: CertificationItem, idx: number) => {
              const cardInner = (
                <div className="bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl p-5 transition-all duration-300 shadow-xl shadow-black/20 backdrop-blur-sm group flex flex-col justify-between h-full hover:border-emerald-500/40 hover:-translate-y-1 theme-card">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <h4 className="text-sm font-bold text-[var(--text-primary)] group-hover:text-emerald-400 transition-colors leading-snug">
                          {cert.title}
                        </h4>
                      </div>
                      {cert.url && (
                        <ExternalLink className="w-3.5 h-3.5 text-[var(--text-secondary)] group-hover:text-emerald-400 transition-colors shrink-0 mt-0.5" />
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-card)] mt-3 text-xs font-semibold text-[var(--text-secondary)] flex items-center justify-between gap-2">
                    <span className="text-[var(--text-primary)] bg-[var(--bg-badge)] px-2.5 py-1 rounded-md border border-[var(--border-badge)] text-[11px] truncate">
                      {cert.issuer}
                    </span>
                    {cert.url ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 group-hover:text-emerald-300 group-hover:underline shrink-0">
                        Verify
                        <ExternalLink className="w-3 h-3" />
                      </span>
                    ) : (
                      <span className="text-[11px] text-[var(--text-secondary)] opacity-70">
                        Certified
                      </span>
                    )}
                  </div>
                </div>
              );

              return cert.url ? (
                <a
                  key={idx}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-2xl group"
                  title={`Open ${cert.title} certificate link`}
                >
                  {cardInner}
                </a>
              ) : (
                <div key={idx} className="h-full">
                  {cardInner}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
