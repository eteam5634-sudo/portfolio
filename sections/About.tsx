"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import GlassCard from "@/components/ui/GlassCard";
import ProfileImage from "@/components/ProfileImage";
import SectionHeading from "@/components/ui/SectionHeading";
import { ABOUT_CONTENT } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About"
          title="Building products with precision and polish"
          description="A developer focused on premium interfaces, resilient architecture, and measurable business outcomes."
          accent="emerald"
        />

        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex justify-center lg:justify-start">
            <ProfileImage />
          </div>

          <GlassCard className="p-8 sm:p-10">
            <p className="text-base leading-8 text-slate-300 sm:text-lg">{ABOUT_CONTENT.bio}</p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {ABOUT_CONTENT.skills.map((skill) => (
                <div
                  key={skill}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200"
                >
                  {skill}
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {ABOUT_CONTENT.counters.map((counter) => (
                <motion.div
                  key={counter.label}
                  className="rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-center"
                >
                  <p className="font-display text-3xl font-bold text-white">
                    <AnimatedCounter value={counter.value} suffix={counter.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-slate-400">{counter.label}</p>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
