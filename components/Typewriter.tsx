"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

type TypewriterProps = {
  words: string[];
};

export default function Typewriter({ words }: TypewriterProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const timeout = window.setTimeout(
      () => {
        if (!isDeleting) {
          const next = currentWord.slice(0, displayed.length + 1);
          setDisplayed(next);
          if (next === currentWord) {
            window.setTimeout(() => setIsDeleting(true), 1400);
          }
          return;
        }

        const next = currentWord.slice(0, displayed.length - 1);
        setDisplayed(next);
        if (next.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      },
      isDeleting ? 45 : 85,
    );

    return () => window.clearTimeout(timeout);
  }, [displayed, isDeleting, wordIndex, words]);

  return (
    <span className="inline-flex min-h-[1.5em] items-center font-semibold">
      <AnimatePresence mode="wait">
        <motion.span
          key={displayed}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          className="gradient-text-blue"
        >
          {displayed}
        </motion.span>
      </AnimatePresence>
      <motion.span
        aria-hidden
        className="ml-1 inline-block h-6 w-[2px] rounded-full bg-cyan-400"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
      />
    </span>
  );
}
