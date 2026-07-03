"use client";

import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin, FiSend } from "react-icons/fi";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/data";

export default function Contact() {
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSending(true);
    window.setTimeout(() => setIsSending(false), 1200);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something exceptional"
          description="Share your product goals and I'll respond with a clear plan, timeline, and next steps."
          accent="emerald"
        />

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <GlassCard className="p-8">
            <div className="space-y-5">
              <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-3 text-slate-200 transition hover:text-white">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl gradient-blue text-white">
                  <FiMail />
                </span>
                {SITE_CONFIG.email}
              </a>
              <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-200 transition hover:text-white">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl gradient-emerald text-white">
                  <FaWhatsapp />
                </span>
                WhatsApp
              </a>
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-200 transition hover:text-white">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <FaGithub />
                </span>
                GitHub
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-200 transition hover:text-white">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <FaLinkedinIn />
                </span>
                LinkedIn
              </a>
              <div className="flex items-center gap-3 text-slate-200">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <FiMapPin />
                </span>
                {SITE_CONFIG.location}
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <input
                  required
                  name="name"
                  placeholder="Your name"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50"
                />
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="Your email"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50"
                />
              </div>
              <input
                required
                name="subject"
                placeholder="Subject"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50"
              />
              <textarea
                required
                name="message"
                rows={6}
                placeholder="Tell me about your project"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSending}
                className="inline-flex items-center gap-2 rounded-full gradient-emerald px-6 py-3 text-sm font-semibold text-white disabled:opacity-70"
              >
                {isSending ? "Sending..." : "Send Message"}
                <FiSend />
              </motion.button>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
