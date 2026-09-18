import Image from "next/image";
import { ExternalLink, Play, Video, Sparkles } from "lucide-react";
import { InstagramIcon } from "@/components/Icons";
import { portfolioData, MediaProductionItem } from "@/data/portfolio";

export default function MediaProduction() {
  const items = portfolioData.mediaProduction || [];

  return (
    <section id="media-production" className="py-20 px-6 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-semibold uppercase tracking-wider mb-4">
          <Video className="w-3.5 h-3.5" />
          <span>Media & Creative Production</span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
          On-Camera Delivery & Video Production
        </h2>
        <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-2xl mx-auto font-normal">
          Combining scriptwriting, visual storyboarding, and screen presence for client campaigns.
        </p>
      </div>

      {/* 9:16 Reel Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto justify-items-center">
        {items.map((item: MediaProductionItem) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`Watch "${item.title}" on Instagram`}
            className="group w-full max-w-[340px] sm:max-w-[360px] focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 rounded-[2.5rem]"
          >
            {/* Phone Bezel & Outer Shell */}
            <div className="relative rounded-[2.5rem] p-3 bg-gradient-to-b from-slate-800/80 via-slate-900/90 to-black border border-white/15 dark:border-white/15 shadow-2xl shadow-black/50 transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-[1.02] group-hover:border-pink-500/50 group-hover:shadow-pink-500/10 theme-card">
              
              {/* Smartphone Top Speaker Bar */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/20 rounded-full z-30" />

              {/* 9:16 Screen Viewport */}
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[2rem] bg-slate-950">
                
                {/* Reel Video or Image Thumbnail */}
                {item.videoUrl ? (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    poster={item.thumbnail}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  >
                    <source src={item.videoUrl} type="video/mp4" />
                  </video>
                ) : (
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    unoptimized
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}

                {/* Ambient Cinematic Overlay Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-black/60 pointer-events-none" />

                {/* Top Bar: Instagram Badge & External Link */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white text-xs font-semibold shadow-lg">
                    <InstagramIcon className="w-3.5 h-3.5 text-pink-400" />
                    <span>{item.badge || "Instagram Reel"}</span>
                    {item.videoUrl && (
                      <span className="flex h-1.5 w-1.5 relative ml-0.5" title="Live Preview">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-pink-500"></span>
                      </span>
                    )}
                  </span>

                  <div className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/80 group-hover:text-pink-400 group-hover:scale-110 transition-all shadow-lg">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Center Animated Play Icon Button */}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <div
                    className={`w-14 h-14 rounded-full bg-black/60 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-xl transition-all duration-300 group-hover:scale-115 group-hover:bg-pink-600/90 group-hover:border-pink-400 ${
                      item.videoUrl ? "opacity-0 group-hover:opacity-100" : "opacity-90"
                    }`}
                  >
                    <Play className="w-6 h-6 fill-current translate-x-0.5" />
                  </div>
                </div>

                {/* Bottom Content Area */}
                <div className="absolute bottom-0 left-0 right-0 p-5 z-20 space-y-3">
                  {/* Client / Context Tag */}
                  <div className="text-[11px] font-semibold text-pink-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" />
                    <span>{item.client}</span>
                  </div>

                  {/* Reel Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-tight group-hover:text-pink-200 transition-colors drop-shadow-sm">
                    {item.title}
                  </h3>

                  {/* Brief Narrative/Description if present */}
                  {item.description && (
                    <p className="text-xs text-white/75 line-clamp-2 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  )}

                  {/* Specific Role Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.roles.map((role, rIdx) => (
                      <span
                        key={rIdx}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90"
                      >
                        {role}
                      </span>
                    ))}
                  </div>

                  {/* Action Link Row */}
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-medium text-white/90 group-hover:text-pink-300 transition-colors">
                    <span>Watch Reel</span>
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-pink-400 group-hover:translate-x-0.5 transition-transform">
                      Open in Instagram ↗
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
