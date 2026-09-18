import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { LinkedinIcon } from "@/components/Icons";
import { portfolioData } from "@/data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-card)] bg-[var(--footer-bg)] text-[var(--text-secondary)] py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1.5">
          <Link
            href="#hero"
            className="text-2xl font-[family-name:var(--font-signature)] text-[var(--text-primary)] hover:text-blue-400 transition-colors select-none"
          >
            {portfolioData.personal.signatureLogo}
          </Link>
          <p className="text-xs text-[var(--text-secondary)]">
            {portfolioData.personal.roleSubtitle}
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            © {currentYear} {portfolioData.personal.name}. All rights reserved.
          </p>
        </div>

        {/* Quick Nav Links */}
        <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[var(--text-secondary)]">
          {portfolioData.navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Social & Contact icons */}
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${portfolioData.personal.email}`}
            aria-label="Email"
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href={`tel:${portfolioData.personal.phone.replace(/[^0-9+]/g, "")}`}
            aria-label="Phone"
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Phone className="w-4 h-4" />
          </a>
          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <LinkedinIcon className="w-4 h-4 text-blue-400" />
          </a>
          <span className="text-xl font-[family-name:var(--font-signature)] text-[var(--text-muted)] italic ml-2">
            c
          </span>
        </div>
      </div>
    </footer>
  );
}
