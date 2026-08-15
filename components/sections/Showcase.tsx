"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AnimatedHeading, { Eyebrow } from "@/components/ui/AnimatedHeading";

const steps = [
  {
    k: "Connect",
    h: "Plug in what you already run.",
    b: "Forty-plus native connectors and a universal webhook. Read-only to start — Flowstate maps your entities, owners and SLAs before it writes a single thing.",
    tags: ["Slack", "Linear", "Salesforce", "Notion", "GitHub", "Zendesk"],
  },
  {
    k: "Observe",
    h: "Watch it learn the shape of your week.",
    b: "For seven days Flowstate only listens. It learns who unblocks what, which threads stall, and where the same decision gets made four times.",
    tags: ["Entity graph", "Ownership map", "Stall detection"],
  },
  {
    k: "Automate",
    h: "Approve the first runbook.",
    b: "Flowstate proposes the automations with the highest return. You approve, edit or reject — each one ships behind a preview and a rollback.",
    tags: ["Preview mode", "Rollback", "Approvals"],
  },
  {
    k: "Compound",
    h: "It gets quieter every month.",
    b: "Every accepted action is training signal. Month three teams typically run 30+ runbooks and touch the console less than once a day.",
    tags: ["Impact report", "Benchmarks", "Quarterly review"],
  },
];

export default function Showcase() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative border-y border-edge/[0.07] bg-ink-900/40 py-24 md:py-36">
      <div className="container-x">
        <div className="max-w-3xl">
          <Eyebrow>How it works</Eyebrow>
          <AnimatedHeading
            as="h2"
            text="Live in an afternoon. *Compounding* by quarter two."
            className="mt-6 text-[clamp(2.2rem,5.2vw,4.4rem)] font-medium leading-[0.98] tracking-tightest"
          />
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          {/* sticky visual */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="glass relative aspect-[4/3.4] overflow-hidden rounded-2xl">
                <div className="grid-bg absolute inset-0 opacity-40" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 0.96, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.03, y: -18 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 p-8"
                  >
                    <StepVisual index={active} />
                  </motion.div>
                </AnimatePresence>

                {/* progress rail */}
                <div className="absolute bottom-6 left-8 right-8 flex gap-2">
                  {steps.map((s, i) => (
                    <div
                      key={s.k}
                      className="h-[3px] flex-1 overflow-hidden rounded-full bg-edge/10"
                    >
                      <motion.div
                        animate={{ scaleX: i <= active ? 1 : 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full origin-left bg-acid"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* steps */}
          <div className="space-y-4 lg:space-y-32">
            {steps.map((s, i) => (
              <motion.div
                key={s.k}
                onViewportEnter={() => setActive(i)}
                viewport={{ margin: "-45% 0px -45% 0px" }}
                className="lg:min-h-[42vh]"
              >
                <motion.div
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15%" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-2xl border border-edge/[0.07] p-6 lg:border-0 lg:p-0"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/40 text-[12px] font-semibold text-accent">
                      {i + 1}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.22em] text-bone/40">
                      {s.k}
                    </span>
                  </div>

                  <h3 className="mt-6 max-w-[18ch] text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-[1.06] tracking-tight">
                    {s.h}
                  </h3>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-bone/50">
                    {s.b}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-edge/10 px-3 py-1.5 text-[12px] text-bone/55 transition-colors duration-300 hover:border-accent/50 hover:text-bone"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* mobile visual */}
                  <div className="glass mt-8 aspect-[4/3] overflow-hidden rounded-xl p-6 lg:hidden">
                    <StepVisual index={i} />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Four hand-built CSS diagrams, one per step. */
function StepVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="grid h-full grid-cols-3 place-items-center gap-4">
        {["SL", "LN", "SF", "NT", "GH", "ZD", "S3", "OK", "PD"].map((t, i) => (
          <motion.div
            key={t}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05, type: "spring", stiffness: 220 }}
            className="flex h-14 w-14 items-center justify-center rounded-xl border border-edge/10 bg-edge/[0.04] text-[12px] font-semibold tracking-wider text-bone/60"
          >
            {t}
          </motion.div>
        ))}
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="relative h-full">
        <svg viewBox="0 0 300 220" className="h-full w-full">
          {[
            [40, 40, 150, 110],
            [260, 60, 150, 110],
            [60, 180, 150, 110],
            [250, 175, 150, 110],
          ].map(([x1, y1, x2, y2], i) => (
            <motion.line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="rgb(var(--accent) / 0.5)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.2 + i * 0.12 }}
            />
          ))}
          {[
            [40, 40],
            [260, 60],
            [60, 180],
            [250, 175],
          ].map(([cx, cy], i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r="7"
              fill="rgb(var(--edge) / 0.28)"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1 }}
            />
          ))}
          <motion.circle
            cx="150"
            cy="110"
            r="16"
            fill="rgb(var(--acid))"
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />
        </svg>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="flex h-full flex-col justify-center gap-3">
        {[
          "IF ticket unassigned > 4h",
          "THEN route to on-call owner",
          "AND post summary in #support",
          "LOG action · reversible",
        ].map((l, i) => (
          <motion.div
            key={l}
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.12 }}
            className="rounded-lg border border-edge/[0.07] bg-edge/[0.03] px-4 py-3 font-mono text-[12.5px] text-bone/70"
          >
            <span className="mr-2 text-accent">{String(i + 1).padStart(2, "0")}</span>
            {l}
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-full items-end gap-2.5 pb-10">
      {[22, 34, 30, 48, 55, 51, 68, 74, 88, 96].map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ delay: i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={`flex-1 rounded-t-md ${
            i > 6 ? "bg-acid" : "bg-edge/12"
          }`}
        />
      ))}
    </div>
  );
}

