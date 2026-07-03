"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type GradientButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "blue" | "emerald" | "outline";
  className?: string;
  external?: boolean;
};

export default function GradientButton({
  href,
  children,
  variant = "blue",
  className,
  external,
}: GradientButtonProps) {
  const variantClass =
    variant === "emerald"
      ? "gradient-emerald"
      : variant === "outline"
        ? "border border-white/15 bg-white/5 hover:bg-white/10"
        : "gradient-blue";

  const content = (
    <motion.span
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-shadow",
        variantClass,
        variant !== "outline" && "soft-shadow hover:shadow-[0_18px_50px_rgb(37_99_235_/_0.35)]",
        className,
      )}
    >
      {children}
    </motion.span>
  );

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
        {content}
      </a>
    );
  }

  return <Link href={href}>{content}</Link>;
}
