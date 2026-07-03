"use client";

import { motion } from "framer-motion";
import {
  FiCloud,
  FiCode,
  FiCpu,
  FiDatabase,
  FiGrid,
  FiLayers,
  FiLink,
} from "react-icons/fi";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/data";
import type { IconType } from "react-icons";

const serviceIcons: Record<string, IconType> = {
  code: FiCode,
  cloud: FiCloud,
  api: FiLink,
  dashboard: FiGrid,
  database: FiDatabase,
  design: FiLayers,
  ai: FiCpu,
};

export default function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Services"
          title="End-to-end development for ambitious teams"
          description="Premium delivery across product strategy, engineering, and launch-ready polish."
          accent="emerald"
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            const accent = index % 2 === 0 ? "blue" : "emerald";

            return (
              <GlassCard key={service.title} className="group p-6 transition-transform hover:-translate-y-1">
                <motion.div whileHover={{ scale: 1.04 }} className="mb-5 inline-flex">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white ${
                      accent === "emerald" ? "gradient-emerald" : "gradient-blue"
                    }`}
                  >
                    <Icon className="text-xl" />
                  </span>
                </motion.div>
                <h3 className="font-display text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
