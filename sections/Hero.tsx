"use client";

import { motion } from "framer-motion";
import GradientButton from "@/components/ui/GradientButton";
import ProfileImage from "@/components/ProfileImage";
import SocialLinks from "@/components/SocialLinks";
import Typewriter from "@/components/Typewriter";
import { SITE_CONFIG, TYPEWRITER_WORDS } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="section-padding relative overflow-hidden pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
            Premium Full Stack Portfolio
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m {SITE_CONFIG.name}
          </h1>
          <p className="mt-4 text-xl font-medium text-slate-200 sm:text-2xl">{SITE_CONFIG.title}</p>
          <div className="mt-3 text-lg text-slate-300">
            <Typewriter words={TYPEWRITER_WORDS} />
          </div>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{SITE_CONFIG.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <GradientButton href="#contact">Hire Me</GradientButton>
            <GradientButton href={SITE_CONFIG.cvUrl} variant="outline" external>
              Download CV
            </GradientButton>
          </div>

          <SocialLinks className="mt-8" />
        </motion.div>

        <div className="flex justify-center lg:justify-end">
          <ProfileImage priority />
        </div>
      </div>
    </section>
  );
}
