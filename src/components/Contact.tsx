"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { LinkedinIcon } from "@/components/Icons";
import { portfolioData } from "@/data/portfolio";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");
    setErrorMessage("");

    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
      "fcd083de-069e-49f2-b3f9-469a998f0771";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "New Portfolio Message",
          message: formData.message,
          from_name: formData.name,
          replyto: formData.email,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(
          result.message || "Failed to send message. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage("Failed to send message. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
          Get in Touch
        </h2>
        <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-xl mx-auto font-normal">
          Let&apos;s collaborate on solution strategy, technical campaigns, or AI projects.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Contact Info & Socials */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/20 backdrop-blur-sm theme-card">
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">
              Direct Contact
            </h3>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6 font-normal">
              Feel free to reach out directly via email, phone, or LinkedIn for business inquiries, strategy discussions, or technical opportunities.
            </p>

            <div className="space-y-4">
              {/* Email */}
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[var(--bg-badge)] border border-[var(--border-badge)] hover:border-[var(--accent)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all group"
              >
                <div className="p-2.5 rounded-lg bg-blue-500/15 text-blue-400 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)] font-medium">Email</div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {portfolioData.personal.email}
                  </div>
                </div>
              </a>

              {/* Phone */}
              <a
                href={`tel:${portfolioData.personal.phone.replace(/[^0-9+]/g, "")}`}
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[var(--bg-badge)] border border-[var(--border-badge)] hover:border-emerald-500/40 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all group"
              >
                <div className="p-2.5 rounded-lg bg-emerald-500/15 text-emerald-400 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)] font-medium">Phone</div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {portfolioData.personal.phone}
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[var(--bg-badge)] border border-[var(--border-badge)] text-[var(--text-secondary)]">
                <div className="p-2.5 rounded-lg bg-rose-500/15 text-rose-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)] font-medium">Location</div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {portfolioData.personal.location}
                  </div>
                </div>
              </div>

              {/* LinkedIn */}
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[var(--bg-badge)] border border-[var(--border-badge)] hover:border-[var(--accent)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all group"
              >
                <div className="p-2.5 rounded-lg bg-blue-500/15 text-blue-400 group-hover:scale-110 transition-transform">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)] font-medium">LinkedIn</div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {portfolioData.personal.linkedinName}
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-[var(--bg-card)] border border-[var(--border-card)] rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/20 backdrop-blur-sm theme-card">
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-6">
              Send a Message
            </h3>

            {/* Inline Success Banner */}
            {status === "success" && (
              <div
                role="status"
                className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-start gap-3 animate-in fade-in duration-300"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
                <div className="text-sm">
                  <p className="font-semibold text-emerald-300">Message sent successfully!</p>
                  <p className="text-emerald-400/80 text-xs mt-0.5">
                    Thank you for reaching out, Chandru will get back to you shortly.
                  </p>
                </div>
              </div>
            )}

            {/* Inline Error Banner */}
            {status === "error" && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-start gap-3 animate-in fade-in duration-300"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
                <div className="text-sm">
                  <p className="font-semibold text-rose-300">Failed to send message</p>
                  <p className="text-rose-400/80 text-xs mt-0.5">
                    {errorMessage || "Failed to send message. Please try again."}
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Spam prevention honeypot */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[var(--text-primary)]/80 mb-2"
                  >
                    Your Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      if (status !== "idle") setStatus("idle");
                      setFormData({ ...formData, name: e.target.value });
                    }}
                    placeholder="e.g. Alex Taylor"
                    className="w-full bg-[var(--bg-badge)] border border-[var(--border-badge)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[var(--text-primary)]/80 mb-2"
                  >
                    Your Email <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      if (status !== "idle") setStatus("idle");
                      setFormData({ ...formData, email: e.target.value });
                    }}
                    placeholder="alex@company.com"
                    className="w-full bg-[var(--bg-badge)] border border-[var(--border-badge)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[var(--text-primary)]/80 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => {
                    if (status !== "idle") setStatus("idle");
                    setFormData({ ...formData, subject: e.target.value });
                  }}
                  placeholder="Solution Strategy / Project Collaboration"
                  className="w-full bg-[var(--bg-badge)] border border-[var(--border-badge)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[var(--text-primary)]/80 mb-2"
                >
                  Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => {
                    if (status !== "idle") setStatus("idle");
                    setFormData({ ...formData, message: e.target.value });
                  }}
                  placeholder="Tell me about your business goals, project requirements, or strategic vision..."
                  className="w-full bg-[var(--bg-badge)] border border-[var(--border-badge)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full theme-btn-primary font-semibold py-3 rounded-xl flex items-center justify-center gap-2 active:scale-[0.99] cursor-pointer shadow-md disabled:opacity-60 disabled:cursor-not-allowed transition-all"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
