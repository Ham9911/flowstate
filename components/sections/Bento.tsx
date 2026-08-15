"use client";

import { motion } from "framer-motion";
import AnimatedHeading, { Eyebrow } from "@/components/ui/AnimatedHeading";

const cardBase =
  "group relative overflow-hidden rounded-2xl border border-edge/[0.07] bg-ink-900/50 p-7 transition-colors duration-500 hover:border-edge/15";

const enter = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-8%" },
};

export default function Bento() {
  return (
    <section className="relative py-24 md:py-36">
      <div className="container-x">
        <div className="max-w-2xl">
          <Eyebrow>Under the hood</Eyebrow>
          <AnimatedHeading
            as="h2"
            text="Built for the boring parts *too*."
            className="mt-6 text-[clamp(2.2rem,5.2vw,4.4rem)] font-medium leading-[0.98] tracking-tightest"
          />
        </div>

        <div className="mt-16 grid auto-rows-[minmax(200px,auto)] gap-4 md:grid-cols-3">
          {/* integrations orbit */}
          <motion.div
            {...enter}
            transition={{ duration: 0.8 }}
            className={`${cardBase} md:col-span-2 md:row-span-2`}
          >
            <div className="relative z-10">
              <h3 className="text-2xl font-medium tracking-tight">
                40+ native connectors
              </h3>
              <p className="mt-3 max-w-sm text-[14.5px] leading-relaxed text-bone/50">
                Two-way sync with the tools your team already opens every
                morning — plus a universal webhook for everything you built
                yourself.
              </p>
            </div>

            <div className="relative mt-10 flex h-56 items-center justify-center">
              {[
                { r: 78, d: 26, n: 6 },
                { r: 128, d: 40, n: 9 },
              ].map((ring, ri) => (
                <motion.div
                  key={ri}
                  animate={{ rotate: ri === 0 ? 360 : -360 }}
                  transition={{
                    duration: ring.d,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute rounded-full border border-edge/[0.07]"
                  style={{ width: ring.r * 2, height: ring.r * 2 }}
                >
                  {Array.from({ length: ring.n }).map((_, i) => {
                    const a = (i / ring.n) * Math.PI * 2;
                    // Rounded to whole pixels and written as explicit strings:
                    // raw trig output serialises differently on the server than
                    // the client computes it, which trips React's hydration check.
                    const left = Math.round(ring.r + Math.cos(a) * ring.r - 18);
                    const top = Math.round(ring.r + Math.sin(a) * ring.r - 18);
                    return (
                      <span
                        key={i}
                        className="absolute h-9 w-9 rounded-lg border border-edge/10 bg-ink-800"
                        style={{ left: `${left}px`, top: `${top}px` }}
                      />
                    );
                  })}
                </motion.div>
              ))}
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-acid">
                <span className="h-5 w-5 rounded bg-onacid" />
              </div>
            </div>
          </motion.div>

          {/* uptime */}
          <motion.div
            {...enter}
            transition={{ duration: 0.8, delay: 0.1 }}
            className={cardBase}
          >
            <p className="eyebrow">Reliability</p>
            <p className="mt-6 font-display text-6xl tracking-tight">99.98%</p>
            <p className="mt-3 text-[13.5px] text-bone/45">
              Rolling 24-month uptime across all regions.
            </p>
            <div className="mt-6 flex gap-1">
              {Array.from({ length: 28 }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ scaleY: 0.2, opacity: 0.3 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.02 }}
                  className={`h-7 flex-1 origin-bottom rounded-sm ${
                    i === 19 ? "bg-violet/60" : "bg-acid/50"
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* security */}
          <motion.div
            {...enter}
            transition={{ duration: 0.8, delay: 0.18 }}
            className={cardBase}
          >
            <p className="eyebrow">Security</p>
            <h3 className="mt-6 text-xl font-medium tracking-tight">
              Reversible by design
            </h3>
            <p className="mt-3 text-[13.5px] leading-relaxed text-bone/45">
              Every write is queued, signed and one-click undoable. Nothing an
              agent does is a one-way door.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["SOC 2", "ISO 27001", "GDPR", "HIPAA"].map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-edge/10 px-2.5 py-1 text-[11px] text-bone/50"
                >
                  {b}
                </span>
              ))}
            </div>
          </motion.div>

          {/* speed */}
          <motion.div
            {...enter}
            transition={{ duration: 0.8, delay: 0.24 }}
            className={`${cardBase} md:col-span-3`}
          >
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-md">
                <p className="eyebrow">Latency</p>
                <h3 className="mt-5 text-2xl font-medium tracking-tight">
                  Signal to action in under 400ms
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-bone/50">
                  Streaming ingestion, no nightly batch. If something breaks at
                  9:04, the runbook has already fired by 9:05.
                </p>
              </div>

              <div className="flex w-full max-w-md flex-col gap-3">
                {[
                  { l: "Ingest", w: 22 },
                  { l: "Decide", w: 46 },
                  { l: "Act", w: 88 },
                ].map((r, i) => (
                  <div key={r.l} className="flex items-center gap-4">
                    <span className="w-14 text-[12px] text-bone/40">{r.l}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-edge/[0.06]">
                      <motion.span
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: r.w / 100 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.1,
                          delay: 0.2 + i * 0.14,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="block h-full origin-left rounded-full bg-gradient-to-r from-acid to-violet"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
