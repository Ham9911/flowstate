"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import Marquee from "@/components/ui/Marquee";

const line = "Ship work, not busywork.";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Layered parallax on scroll
  const yCopy = useTransform(scrollYProgress, [0, 1], ["0%", "42%"]);
  const yMock = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const scaleMock = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const blur = useTransform(scrollYProgress, [0, 1], ["0px", "8px"]);

  // Pointer parallax on the glow orbs
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 20 });
  const py = useSpring(my, { stiffness: 60, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    const { innerWidth, innerHeight } = window;
    mx.set((e.clientX / innerWidth - 0.5) * 60);
    my.set((e.clientY / innerHeight - 0.5) * 60);
  };

  const words = line.split(" ");

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      className="noise relative min-h-[100svh] overflow-hidden pt-[74px]"
    >
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent)]" />
        <motion.div
          style={{ x: px, y: py }}
          className="orb-violet absolute -left-40 top-10 h-[560px] w-[560px] rounded-full blur-[130px] animate-pulse-glow"
        />
        <motion.div
          style={{ x: useTransform(px, (v) => -v), y: useTransform(py, (v) => -v) }}
          className="orb-acid absolute -right-32 top-40 h-[520px] w-[520px] rounded-full blur-[140px] animate-pulse-glow"
        />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink-950 to-transparent" />
      </div>

      <div className="container-x relative flex min-h-[calc(100svh-74px)] flex-col justify-between pb-10 pt-16 md:pt-24">
        <motion.div style={{ y: yCopy, opacity, filter: blur }}>
          {/* announcement pill */}
          <motion.a
            href="#platform"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="group inline-flex items-center gap-3 rounded-full border border-edge/10 bg-edge/[0.03] py-1.5 pl-1.5 pr-4 text-[13px] backdrop-blur-md"
          >
            <span className="rounded-full bg-acid px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-onacid">
              New
            </span>
            <span className="text-bone/70">
              Flowstate Agents are live — 2.0 is out
            </span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </motion.a>

          {/* headline */}
          <h1 className="mt-8 max-w-[16ch] text-[clamp(2.9rem,8.4vw,7.4rem)] font-medium leading-[0.92] tracking-tightest">
            {words.map((w, i) => (
              <span
                key={i}
                className="inline-block overflow-hidden pb-[0.08em] align-bottom"
              >
                <motion.span
                  initial={{ y: "110%", rotate: 5 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{
                    duration: 1.1,
                    delay: 0.25 + i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={
                    i === words.length - 1
                      ? "inline-block font-display italic text-accent"
                      : "inline-block"
                  }
                >
                  {w}
                  {i < words.length - 1 ? " " : ""}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7 }}
              className="max-w-md text-[17px] leading-relaxed text-bone/55"
            >
              Flowstate is the AI operations layer that turns scattered tools,
              tickets and threads into one system that actually moves work
              forward. No migration. No new habits.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.85 }}
              className="flex flex-wrap items-center gap-3"
            >
              <MagneticButton href="#cta">Start free — 14 days</MagneticButton>
              <MagneticButton href="#product" variant="ghost">
                Watch the 2-min tour
              </MagneticButton>
            </motion.div>
          </div>
        </motion.div>

        {/* product mock */}
        <motion.div
          style={{ y: yMock, scale: scaleMock }}
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="perspective mt-16 md:mt-20"
        >
          <AppMock />
        </motion.div>
      </div>

      {/* trust marquee */}
      <div className="relative border-y border-edge/[0.07] bg-ink-950/60 py-5 backdrop-blur-sm">
        <Marquee duration={34} className="mask-fade-x">
          {[
            "Northwind",
            "Cascade",
            "Lumen Health",
            "Arcadia",
            "Kite",
            "Monogram",
            "Vertex Labs",
            "Field & Co",
          ].map((n) => (
            <span
              key={n}
              className="mx-10 whitespace-nowrap text-lg font-medium tracking-tight text-bone/30 transition-colors duration-300 hover:text-bone/80"
            >
              {n}
            </span>
          ))}
        </Marquee>
      </div>

      {/* scroll cue */}
      <motion.div
        style={{ opacity }}
        className="pointer-events-none absolute bottom-24 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <div className="flex h-12 w-7 items-start justify-center rounded-full border border-edge/15 p-1.5">
          <motion.span
            animate={{ y: [0, 16, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="block h-1.5 w-1.5 rounded-full bg-acid"
          />
        </div>
      </motion.div>
    </section>
  );
}

/** Faux product window — all CSS, no image assets. */
function AppMock() {
  const rows = [
    { t: "Renewal risk flagged — Arcadia", s: "Auto-drafted save play", c: "acid" },
    { t: "3 duplicate tickets merged", s: "Zendesk · Linear", c: "violet" },
    { t: "Sprint scope drift detected", s: "Reassigned 2 issues", c: "acid" },
    { t: "Invoice mismatch resolved", s: "Netsuite sync", c: "violet" },
  ];

  return (
    <motion.div
      initial={{ rotateX: 16 }}
      animate={{ rotateX: 0 }}
      transition={{ duration: 1.4, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="glass relative mx-auto max-w-5xl overflow-hidden rounded-2xl shadow-float"
    >
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-edge/[0.07] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-edge/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-edge/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-edge/15" />
        <div className="ml-4 h-6 flex-1 rounded-md bg-edge/[0.04]" />
      </div>

      <div className="grid grid-cols-1 gap-px bg-edge/[0.05] sm:grid-cols-[200px_1fr]">
        {/* sidebar */}
        <div className="hidden space-y-2 bg-ink-900 p-4 sm:block">
          {["Inbox", "Signals", "Agents", "Runbooks", "Insights"].map((s, i) => (
            <motion.div
              key={s}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + i * 0.08 }}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] ${
                i === 1 ? "bg-edge/[0.06] text-bone" : "text-bone/40"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  i === 1 ? "bg-acid" : "bg-edge/20"
                }`}
              />
              {s}
            </motion.div>
          ))}
        </div>

        {/* feed */}
        <div className="relative space-y-2 bg-ink-900 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[13px] text-bone/50">Live signals</span>
            <span className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-accent">
              <motion.span
                animate={{ opacity: [1, 0.25, 1] }}
                transition={{ duration: 1.6, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-acid"
              />
              running
            </span>
          </div>

          {rows.map((r, i) => (
            <motion.div
              key={r.t}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15 + i * 0.13, duration: 0.6 }}
              className="flex items-center justify-between rounded-xl border border-edge/[0.06] bg-edge/[0.02] px-4 py-3.5"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`h-7 w-7 shrink-0 rounded-lg ${
                    r.c === "acid" ? "bg-acid/20" : "bg-violet/25"
                  }`}
                />
                <div>
                  <p className="text-[13.5px] text-bone/90">{r.t}</p>
                  <p className="text-[12px] text-bone/35">{r.s}</p>
                </div>
              </div>
              <span className="hidden rounded-full border border-edge/10 px-2.5 py-1 text-[11px] text-bone/45 sm:block">
                auto
              </span>
            </motion.div>
          ))}

          {/* scanline sweep */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="animate-scanline h-24 w-full bg-gradient-to-b from-transparent via-acid/[0.06] to-transparent" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

