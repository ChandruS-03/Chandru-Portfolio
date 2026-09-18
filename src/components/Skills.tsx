import { Cpu, TrendingUp, Clapperboard, Briefcase } from "lucide-react";
import { portfolioData, SkillCategory } from "@/data/portfolio";

export default function Skills() {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Data & Machine Learning":
        return <Cpu className="w-5 h-5 text-blue-400" />;
      case "Strategy & Marketing":
        return <TrendingUp className="w-5 h-5 text-purple-400" />;
      case "Creative & Media":
        return <Clapperboard className="w-5 h-5 text-rose-400" />;
      default:
        return <Briefcase className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="skills" className="py-20 px-6 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
          Skills & Tooling
        </h2>
        <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-xl mx-auto font-normal">
          The multidisciplinary matrix spanning data science, strategic roadmaps, and creative execution.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {portfolioData.skillsCategories.map((cat: SkillCategory) => (
          <div
            key={cat.category}
            className="bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-xl shadow-black/20 backdrop-blur-sm group hover:-translate-y-1 theme-card"
          >
            <div>
              <div className="flex items-center gap-3 mb-5 pb-3 border-b border-[var(--border-card)]">
                <div className="p-2 rounded-xl bg-[var(--bg-badge)] border border-[var(--border-badge)]">
                  {getCategoryIcon(cat.category)}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] tracking-tight">
                  {cat.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--bg-badge)] text-[var(--text-secondary)] border border-[var(--border-badge)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
