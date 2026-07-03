"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { SiGmail, SiX } from "react-icons/si";
// Social URLs are configured in lib/data.ts (`SOCIAL_LINKS`).
import { SOCIAL_LINKS } from "@/lib/data";

const socialItems = [
  { label: "GitHub", href: SOCIAL_LINKS.github, icon: FaGithub },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: FaLinkedinIn },
  { label: "Twitter/X", href: SOCIAL_LINKS.twitter, icon: SiX },
  { label: "WhatsApp", href: SOCIAL_LINKS.whatsapp, icon: FaWhatsapp },
  { label: "Gmail", href: SOCIAL_LINKS.gmail, icon: SiGmail },
];

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`flex flex-wrap items-center gap-3 ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
    >
      {socialItems.map((item) => {
        const Icon = item.icon;
        return (
          <motion.a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
            whileHover={{ y: -4, scale: 1.05 }}
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all hover:border-cyan-400/40 hover:bg-white/10 hover:shadow-[0_0_24px_rgba(6,182,212,0.35)]"
          >
            <Icon className="text-lg transition-transform group-hover:scale-110" />
          </motion.a>
        );
      })}
    </motion.div>
  );
}
