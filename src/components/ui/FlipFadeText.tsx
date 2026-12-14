"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const defaultWords = ["LOADING", "COMPUTING", "SEARCHING", "RETRIEVING", "ASSEMBLING"];

type FlipFadeTextProps = {
  words?: string[];
  interval?: number;
  className?: string;
  textClassName?: string;
};

export function FlipFadeText({
  words = defaultWords,
  interval = 2500,
  className,
  textClassName,
}: FlipFadeTextProps) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const currentWord = words[index] ?? "";

  useEffect(() => {
    if (words.length < 2) return;
    const timer = window.setInterval(
      () => setIndex((previous) => (previous + 1) % words.length),
      interval,
    );
    return () => window.clearInterval(timer);
  }, [interval, words]);

  return (
    <span
      className={cn("inline-flex flex-wrap gap-x-[0.25em] align-baseline", className)}
      aria-label={currentWord}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={currentWord}
          aria-hidden="true"
          className={cn("inline-flex flex-wrap gap-x-[0.25em]", textClassName)}
          initial={prefersReducedMotion ? { opacity: 0 } : "initial"}
          animate="animate"
          exit={prefersReducedMotion ? { opacity: 0 } : "exit"}
          variants={{
            initial: { opacity: 1 },
            animate: {
              opacity: 1,
              transition: { staggerChildren: prefersReducedMotion ? 0 : 0.1 },
            },
            exit: {
              opacity: 1,
              transition: { staggerChildren: prefersReducedMotion ? 0 : 0.05 },
            },
          }}
        >
          {currentWord.split(" ").map((word, wordIndex) => (
            <motion.span
              key={`${word}-${wordIndex}`}
              className="inline-flex whitespace-nowrap"
              variants={{
                initial: { opacity: 1 },
                animate: {
                  opacity: 1,
                  transition: { staggerChildren: prefersReducedMotion ? 0 : 0.025 },
                },
                exit: {
                  opacity: 1,
                  transition: { staggerChildren: prefersReducedMotion ? 0 : 0.01 },
                },
              }}
            >
              {Array.from(word).map((character, characterIndex) => (
                <motion.span
                  key={`${character}-${characterIndex}`}
                  className="inline-block"
                  variants={{
                    initial: { rotateX: 90, y: 12, opacity: 0, filter: "blur(5px)" },
                    animate: {
                      rotateX: 0,
                      y: 0,
                      opacity: 1,
                      filter: "blur(0px)",
                      transition: { duration: prefersReducedMotion ? 0 : 0.45 },
                    },
                    exit: {
                      rotateX: -90,
                      y: -12,
                      opacity: 0,
                      filter: "blur(5px)",
                      transition: { duration: prefersReducedMotion ? 0 : 0.25 },
                    },
                  }}
                >
                  {character}
                </motion.span>
              ))}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
