import Image from "next/image";
import { BookOpen, ExternalLink, Users, Calendar, Activity, Cpu } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Research() {
  const paper = portfolioData.research;

  return (
    <section id="research" className="py-20 px-6 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Peer-Reviewed Publication</span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
          Research & Publications
        </h2>
        <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-xl mx-auto font-normal">
          Published investigations in applied multi-modal machine learning and diagnostic systems.
        </p>
      </div>

      {/* Featured Research Card */}
      <div className="bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl p-6 sm:p-10 shadow-2xl shadow-black/30 backdrop-blur-sm transition-all duration-300 theme-card">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Research Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)]">
              <span className="bg-purple-500/15 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30 font-semibold">
                Journal Publication
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 opacity-70" />
                {paper.publicationDate}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight leading-snug">
              {paper.title}
            </h3>

            <p className="text-[var(--text-primary)]/80 text-sm font-medium italic border-l-2 border-[var(--accent)] pl-3">
              {paper.journal}
            </p>

            {/* Authors */}
            <div className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
              <Users className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-[var(--text-primary)]">
                  {paper.authors.length > 1 ? "Authors: " : "Author: "}
                </strong>
                {paper.authors.join(", ")}
              </span>
            </div>

            {/* Research Focus */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider">
                <Cpu className="w-4 h-4 text-blue-400" />
                <span>Research Focus</span>
              </div>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed font-normal">
                {paper.researchFocus}
              </p>
            </div>

            {/* Data Modalities */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span>Data Modalities Analyzed</span>
              </div>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed font-normal">
                {paper.dataModalities}
              </p>
            </div>

            {/* Read Paper CTA */}
            <div className="pt-4">
              <a
                href={paper.link}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-btn-primary inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-xl active:scale-95 transition-all text-sm shadow-md cursor-pointer"
              >
                <span>View Paper on Google Drive</span>
                <ExternalLink className="w-4 h-4 stroke-[2.5]" />
              </a>
            </div>
          </div>

          {/* Research Preview Image */}
          <div className="lg:col-span-5 relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-[var(--border-card)] shadow-xl bg-slate-950">
            <Image
              src={paper.image}
              alt={paper.title}
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
