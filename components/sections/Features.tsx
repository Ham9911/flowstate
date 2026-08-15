"use client";

import { useRef } from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import AnimatedHeading, { Eyebrow } from "@/components/ui/AnimatedHeading";
import Reveal from "@/components/ui/Reveal";

const pillars = [
  {
    n: "01",
    title: "Signal",
    body: "Flowstate reads every tool you already run — tickets, repos, calls, docs — and surfaces only the handful of things that will actually change the week.",
    points: ["Cross-tool graph", "Anomaly detection", "Priority scoring"],
  },
  {
    n: "02",
    title: "Agents",
    body: "Give an agent a runbook once. It drafts the reply, files the ticket, updates the record and hands you the decision — never the paperwork around it.",
    points: ["Runbook builder", "Human-in-the-loop", "Full audit trail"],
  },
  {
    n: "03",
    title: "Proof",
    body: "Every automated action is logged, reversible and attributable. Show finance the hours saved and show security exactly what touched what.",
    points: ["SOC 2 Type II", "One-click rollback", "Impact reporting"],
  },
];

export default function Features() {
  return (
    <section id="platform" className="relative py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>The platform</Eyebrow>
            <AnimatedHeading
              as="h2"
              text="Three moving parts. *One* outcome."
              className="mt-6 max-w-[15ch] text-[clamp(2.2rem,5.2vw,4.4rem)] font-medium leading-[0.98] tracking-tightest"
            />
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-[15px] leading-relaxed text-bone/50">
              Not a dashboard you have to remember to open. A layer that sits
              under the tools your team already lives in.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <SpotlightCard key={p.n} index={i}>
              <div className="flex items-start justify-between">
                <span className="font-display text-2xl text-accent">{p.n}</span>
                <span className="h-8 w-8 rounded-full border border-edge/10 transition-all duration-500 group-hover:rotate-90 group-hover:border-accent/60" />
              </div>

              <h3 className="mt-14 text-3xl font-medium tracking-tight">
                {p.title}
              </h3>
              <p className="mt-4 text-[14.5px] leading-relaxed text-bone/50">
                {p.body}
              </p>

              <ul className="mt-8 space-y-2.5">
                {p.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-center gap-3 text-[13.5px] text-bone/65"
                  >
                    <span className="h-1 w-1 rounded-full bg-acid" />
                    {pt}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Card with a pointer-tracked radial spotlight and a lift on hover. */
function SpotlightCard({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const background = useMotionTemplate`radial-gradient(340px circle at ${mx}px ${my}px, rgb(var(--acid) / var(--spot)), transparent 72%)`;

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      data-cursor="Explore"
      className="group relative overflow-hidden rounded-2xl border border-edge/[0.07] bg-ink-900/60 p-8 backdrop-blur-sm transition-colors duration-500 hover:border-edge/15"
    >
      <motion.div
        style={{ background }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative">{children}</div>
    </motion.div>
  );
}

