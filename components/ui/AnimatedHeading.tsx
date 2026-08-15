"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type Props = {
  text: string;
  className?: string;
  delay?: number;
  /** Words wrapped in *asterisks* render in the display serif + accent color. */
  once?: boolean;
  as?: "h1" | "h2" | "h3" | "p";
};

/**
 * Masked, per-word "curtain lift" heading. Each word sits in an overflow-hidden
 * box and slides up from below with a staggered spring.
 */
export default function AnimatedHeading({
  text,
  className = "",
  delay = 0,
  once = true,
  as = "h2",
}: Props) {
  const Tag = motion[as];
  const words = text.split(" ");

  return (
    <Tag
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-10% 0px -10% 0px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.045, delayChildren: delay } },
      }}
      className={className}
      aria-label={text.replace(/\*/g, "")}
    >
      {words.map((word, i) => {
        const accent = word.startsWith("*") && word.endsWith("*");
        const clean = word.replace(/\*/g, "");
        return (
          <span
            key={`${word}-${i}`}
            aria-hidden
            className="inline-block overflow-hidden pb-[0.12em] align-bottom"
          >
            <motion.span
              variants={{
                hidden: { y: "115%", rotate: 4 },
                show: {
                  y: "0%",
                  rotate: 0,
                  transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className={
                accent
                  ? "inline-block font-display italic text-accent"
                  : "inline-block"
              }
            >
              {clean}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

/** Small helper for eyebrow rows: a line that draws itself in. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
      className="eyebrow"
    >
      <motion.span
        variants={{
          hidden: { scaleX: 0 },
          show: { scaleX: 1, transition: { duration: 0.7, ease: "easeOut" } },
        }}
        className="block h-px w-10 origin-left bg-acid"
      />
      <motion.span
        variants={{
          hidden: { opacity: 0, x: -8 },
          show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
        }}
      >
        {children}
      </motion.span>
    </motion.div>
  );
}

