"use client";

import { motion } from "framer-motion";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  accent?: "blue" | "emerald";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  accent = "blue",
}: SectionHeadingProps) {
  const accentClass = accent === "emerald" ? "gradient-text-emerald" : "gradient-text-blue";

  return (
    <motion.div
      className="mx-auto mb-14 max-w-3xl text-center"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
    >
      <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.3em] ${accentClass}`}>
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">{description}</p>
    </motion.div>
  );
}
