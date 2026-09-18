"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { Palette, Check, Moon, Sun, Sparkles, Trees, Flame, Compass } from "lucide-react";

export interface ThemeOption {
  id: string;
  name: string;
  label: string;
  dotColor: string;
  accentColor: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const themes: ThemeOption[] = [
  {
    id: "dark",
    name: "Midnight",
    label: "Dark obsidian & cobalt",
    dotColor: "bg-[#060913]",
    accentColor: "bg-blue-500",
    icon: Moon,
  },
  {
    id: "light",
    name: "Daylight",
    label: "Clean slate & crisp white",
    dotColor: "bg-slate-100",
    accentColor: "bg-blue-600",
    icon: Sun,
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    label: "Neon synthwave & magenta",
    dotColor: "bg-[#0a0618]",
    accentColor: "bg-fuchsia-500",
    icon: Sparkles,
  },
  {
    id: "emerald",
    name: "Emerald",
    label: "Matrix obsidian & radiant green",
    dotColor: "bg-[#04100c]",
    accentColor: "bg-emerald-500",
    icon: Trees,
  },
  {
    id: "sunset",
    name: "Sunset",
    label: "Solar eclipse & warm amber",
    dotColor: "bg-[#120b07]",
    accentColor: "bg-amber-500",
    icon: Flame,
  },
  {
    id: "ocean",
    name: "Arctic Ocean",
    label: "Deep abyssal & cyan waters",
    dotColor: "bg-[#030f1c]",
    accentColor: "bg-sky-500",
    icon: Compass,
  },
];

function subscribeToTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getThemeSnapshot(): string {
  if (typeof window === "undefined") return "dark";
  return localStorage.getItem("portfolio-theme") || "dark";
}

function getThemeServerSnapshot(): string {
  return "dark";
}

export default function ThemeSelector() {
  const activeTheme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", activeTheme);
  }, [activeTheme]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (themeId: string) => {
    localStorage.setItem("portfolio-theme", themeId);
    document.documentElement.setAttribute("data-theme", themeId);
    window.dispatchEvent(new Event("storage"));
    setIsOpen(false);
  };

  const current = themes.find((t) => t.id === activeTheme) || themes[0];

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Theme Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Select website theme"
        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-700/80 bg-slate-900/60 text-slate-300 hover:text-white hover:border-slate-500 transition-all cursor-pointer backdrop-blur-sm"
      >
        <Palette className="w-3.5 h-3.5 text-blue-400" />
        <span className="hidden sm:inline text-xs font-medium">{current.name}</span>
        <div className={`w-2.5 h-2.5 rounded-full ${current.accentColor} ring-1 ring-white/20`} />
      </button>

      {/* Theme Dropdown Panel */}
      {isOpen && (
        <div className="absolute right-0 mt-2.5 w-64 rounded-2xl border border-slate-800 bg-[#0a0f1d]/95 backdrop-blur-2xl shadow-2xl shadow-black/80 py-2.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="px-3.5 py-1.5 mb-1 border-b border-slate-800/80">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>Color Themes</span>
              <span className="text-[10px] text-slate-500">{themes.length} available</span>
            </div>
          </div>

          <div className="space-y-1 px-1.5">
            {themes.map((theme) => {
              const isSelected = theme.id === activeTheme;

              return (
                <button
                  key={theme.id}
                  onClick={() => handleSelect(theme.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-all text-xs cursor-pointer ${
                    isSelected
                      ? "bg-blue-600/20 text-white border border-blue-500/40"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {/* Color Swatch indicator */}
                    <div className="relative flex items-center justify-center">
                      <div
                        className={`w-4 h-4 rounded-full ${theme.dotColor} border border-slate-700 flex items-center justify-center shadow-inner`}
                      >
                        <div className={`w-2 h-2 rounded-full ${theme.accentColor}`} />
                      </div>
                    </div>

                    <div>
                      <div className="font-semibold text-slate-200">{theme.name}</div>
                      <div className="text-[10px] text-slate-400">{theme.label}</div>
                    </div>
                  </div>

                  {isSelected && <Check className="w-3.5 h-3.5 text-blue-400" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
