"use client";

import { motion } from "framer-motion";
import Image from "next/image";
// Profile image path is controlled in lib/data.ts (`SITE_CONFIG.profileImage`).
import { SITE_CONFIG } from "@/lib/data";

type ProfileImageProps = {
  className?: string;
  priority?: boolean;
};

export default function ProfileImage({ className = "", priority = false }: ProfileImageProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <motion.div
        className="absolute inset-0 rounded-full gradient-blue blur-2xl"
        animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.95, 1.05, 0.95] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      />
      <motion.div
        whileHover={{ scale: 1.03, rotate: 1 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="relative rounded-full p-[3px] gradient-emerald glow-emerald"
      >
        <div className="overflow-hidden rounded-full border border-white/10 bg-slate-950/80 p-2 backdrop-blur">
          <Image
            src={SITE_CONFIG.profileImage}
            alt={`${SITE_CONFIG.name} profile`}
            width={420}
            height={420}
            priority={priority}
            className="h-[260px] w-[260px] rounded-full object-cover sm:h-[320px] sm:w-[320px]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
