"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { EXPERIENCE } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Experience"
          title="A timeline of product-focused engineering"
          description="Roles shaped by shipping premium software, mentoring teams, and scaling reliable systems."
          accent="emerald"
        />

        <div className="relative space-y-8">
          <motion.div
            className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-400"
            aria-hidden
          />

          {EXPERIENCE.map((item, index) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative pl-12"
            >
              <span className="absolute top-6 left-2.5 h-4 w-4 rounded-full border-4 border-slate-950 gradient-blue glow-blue" />
              <div className="glass-card rounded-3xl p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">{item.period}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">{item.role}</h3>
                <p className="mt-1 text-sm font-medium text-slate-300">{item.company}</p>
                <p className="mt-4 text-sm leading-7 text-slate-300">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
