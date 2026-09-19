import Image from "next/image";
import { ExternalLink, Layers, ArrowUpRight } from "lucide-react";
import { portfolioData, ProjectItem } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
          Projects & Live Demos
        </h2>
        <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-xl mx-auto font-normal">
          Applied machine learning systems, interactive web platforms, and solution architectures.
        </p>
      </div>

      {/* Projects Grid */}
      <div
        className={`grid grid-cols-1 ${
          portfolioData.projects.length === 2
            ? "md:grid-cols-2 max-w-5xl mx-auto"
            : "md:grid-cols-2 lg:grid-cols-3"
        } gap-6 sm:gap-8`}
      >
        {portfolioData.projects.map((project: ProjectItem) => (
          <div
            key={project.id}
            className="group bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 shadow-xl shadow-black/20 backdrop-blur-sm theme-card"
          >
            <div>
              {/* Project Preview Banner */}
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-5 border border-[var(--border-card)] bg-slate-950/80">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                {project.badge && (
                  <span className="absolute top-3 right-3 bg-black/75 backdrop-blur-md border border-slate-700/70 text-blue-300 text-xs px-2.5 py-1 rounded-full font-medium shadow-sm">
                    {project.badge}
                  </span>
                )}
              </div>

              {/* Type Category */}
              <div className="text-xs font-semibold text-[var(--accent)] uppercase tracking-wider mb-2">
                {project.type}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent)] transition-colors tracking-tight leading-snug">
                {project.title}
              </h3>

              {/* Key Contribution */}
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4 font-normal">
                {project.keyContribution}
              </p>

              {/* Architecture Detail if exists */}
              {project.architecture && (
                <div className="p-3 rounded-xl bg-[var(--bg-badge)] border border-[var(--border-badge)] mb-5 text-xs text-[var(--text-secondary)] leading-relaxed flex items-start gap-2">
                  <Layers className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span>{project.architecture}</span>
                </div>
              )}

              {/* Tags Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--bg-badge)] text-[var(--text-secondary)] border border-[var(--border-badge)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Card Footer Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-[var(--border-card)] mt-auto">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
                  rel={project.liveUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="theme-btn-primary px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 active:scale-95 shadow-sm cursor-pointer"
                >
                  <span>{project.id === "portfolio-showcase" ? "Explore Portfolio" : "Launch Live Demo"}</span>
                  <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
                </a>
              ) : project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-btn-primary px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 active:scale-95 shadow-sm cursor-pointer"
                >
                  <span>View on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
                </a>
              ) : (
                <div className="text-xs font-medium text-[var(--text-muted)] italic">
                  Internal Pipeline Project
                </div>
              )}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center gap-1 underline underline-offset-4"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
                  rel={project.liveUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center gap-1 underline underline-offset-4"
                >
                  <span>Visit App</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
