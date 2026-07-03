"use client";

import { motion } from "framer-motion";
import {
  SiDocker,
  SiExpress,
  SiFirebase,
  SiGithub,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { TECH_CATEGORIES } from "@/lib/data";
import type { IconType } from "react-icons";

const iconMap: Record<string, IconType> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  Python: SiPython,
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
  Supabase: SiSupabase,
  Firebase: SiFirebase,
  Docker: SiDocker,
  GitHub: SiGithub,
  Vercel: SiVercel,
};

export default function TechStack() {
  return (
    <section id="stack" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Modern tools across the full product stack"
          description="From polished interfaces to production infrastructure, these are the technologies I use to ship premium software."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {TECH_CATEGORIES.map((category) => (
            <GlassCard key={category.title} className="p-6">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold text-white">{category.title}</h3>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                    category.accent === "emerald" ? "gradient-emerald text-white" : "gradient-blue text-white"
                  }`}
                >
                  {category.accent}
                </span>
              </div>

              <div className="grid gap-3">
                {category.items.map((item) => {
                  const Icon = iconMap[item];
                  return (
                    <motion.div
                      key={item}
                      whileHover={{ x: 6 }}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      {Icon ? <Icon className="text-xl text-cyan-300" /> : null}
                      <span className="text-sm font-medium text-slate-200">{item}</span>
                    </motion.div>
                  );
                })}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
