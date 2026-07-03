"use client";

import { motion } from "framer-motion";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/data";
import SocialLinks from "@/components/SocialLinks";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-slate-950/60">
      <motion.div
        className="section-padding mx-auto max-w-7xl"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">{SITE_CONFIG.name}</h3>
            <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
              Premium full stack development for ambitious products, polished interfaces, and scalable systems.
            </p>
          </div>

          <motion.div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Navigation</p>
            <div className="grid gap-2">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-slate-300 transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Connect</p>
            <SocialLinks />
            <p className="mt-4 text-sm text-slate-400">{SITE_CONFIG.email}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-400/40 hover:bg-white/10"
          >
            Back to top
          </a>
        </div>
      </motion.div>
    </footer>
  );
}
