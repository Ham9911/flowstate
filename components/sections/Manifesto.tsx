"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { Eyebrow } from "@/components/ui/AnimatedHeading";

const copy =
  "Most software adds another place to check. Another tab, another queue, another status nobody updates. Flowstate goes the other way — it reads the work you already do, decides what matters, and clears the path before you ask.";

/** Word-by-word illumination driven by the section's scroll progress. */
export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.15"],
  });

  const words = copy.split(" ");

  return (
    <section id="product" className="relative py-32 md:py-48">
      <div className="container-x">
        <Eyebrow>Why Flowstate</Eyebrow>

        <div ref={ref} className="mt-10 max-w-5xl">
          <p className="flex flex-wrap text-[clamp(1.5rem,3.6vw,3.1rem)] font-medium leading-[1.22] tracking-tight">
            {words.map((word, i) => {
              const start = i / words.length;
              const end = start + 1 / words.length;
              return (
                <Word key={i} progress={scrollYProgress} range={[start, end]}>
                  {word}
                </Word>
              );
            })}
          </p>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-edge/[0.07] bg-edge/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: "41%", v: "less time in status meetings" },
            { k: "6.2h", v: "returned per person, per week" },
            { k: "99.98%", v: "platform uptime, 24 months" },
            { k: "11 min", v: "median time to first value" },
          ].map((s, i) => (
            <motion.div
              key={s.k}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.09 }}
              className="group relative bg-ink-950 p-8 transition-colors duration-500 hover:bg-ink-900"
            >
              <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-acid transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
              <p className="font-display text-5xl tracking-tight text-bone">
                {s.k}
              </p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-bone/45">
                {s.v}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);

  return (
    <span className="relative mr-[0.28em] inline-block">
      <motion.span style={{ opacity, y }} className="inline-block">
        {children}
      </motion.span>
    </span>
  );
}

