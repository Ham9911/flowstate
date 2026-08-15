"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/AnimatedHeading";
import Marquee from "@/components/ui/Marquee";

const quotes = [
  {
    q: "We cut our weekly ops sync from ninety minutes to a Slack thread. Nobody has asked to bring the meeting back.",
    n: "Priya Raman",
    r: "VP Operations, Northwind",
  },
  {
    q: "The rollback log is what got it through security review. Every action attributable, every action reversible.",
    n: "Daniel Okafor",
    r: "Head of Platform, Lumen Health",
  },
  {
    q: "It found four duplicate workflows we'd been paying two vendors for. Paid for itself before the pilot ended.",
    n: "Erin Whitlock",
    r: "COO, Arcadia",
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback((next: number) => {
    setDir(next > 0 ? 1 : -1);
    setI((v) => (v + next + quotes.length) % quotes.length);
  }, []);

  useEffect(() => {
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [go]);

  const t = quotes[i];

  return (
    <section id="customers" className="relative overflow-hidden py-24 md:py-36">
      <div className="container-x">
        <div className="flex items-end justify-between">
          <Eyebrow>Customers</Eyebrow>
          <div className="flex gap-2">
            {[-1, 1].map((d) => (
              <button
                key={d}
                onClick={() => go(d)}
                aria-label={d < 0 ? "Previous" : "Next"}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-edge/12 text-bone/60 transition-all duration-300 hover:border-acid hover:bg-acid hover:text-onacid"
              >
                {d < 0 ? "←" : "→"}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-12 min-h-[300px] md:min-h-[260px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.blockquote
              key={i}
              custom={dir}
              initial={{ opacity: 0, y: 40 * dir, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -40 * dir, filter: "blur(8px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl"
            >
              <p className="text-[clamp(1.5rem,3.6vw,3rem)] font-medium leading-[1.16] tracking-tight">
                <span className="font-display italic text-accent">“</span>
                {t.q}
                <span className="font-display italic text-accent">”</span>
              </p>
              <footer className="mt-10 flex items-center gap-4">
                <span className="h-11 w-11 rounded-full bg-gradient-to-br from-acid/40 to-violet/40" />
                <div>
                  <p className="text-[14.5px] font-medium">{t.n}</p>
                  <p className="text-[13px] text-bone/45">{t.r}</p>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex gap-2">
          {quotes.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDir(idx > i ? 1 : -1);
                setI(idx);
              }}
              aria-label={`Quote ${idx + 1}`}
              className="h-[3px] w-12 overflow-hidden rounded-full bg-edge/10"
            >
              <motion.span
                animate={{ scaleX: idx === i ? 1 : 0 }}
                transition={{ duration: 0.5 }}
                className="block h-full origin-left bg-acid"
              />
            </button>
          ))}
        </div>
      </div>

      {/* awards strip */}
      <div className="mt-24 border-y border-edge/[0.07] py-6">
        <Marquee duration={46} reverse className="mask-fade-x">
          {[
            "SaaS Product of the Year 2025",
            "G2 Leader — Ops Automation",
            "SOC 2 Type II",
            "Fast Company Innovation",
            "ISO 27001",
            "Best UX — Webby Honoree",
          ].map((a) => (
            <span
              key={a}
              className="mx-8 flex items-center gap-3 whitespace-nowrap text-[13px] uppercase tracking-[0.18em] text-bone/35"
            >
              <span className="h-1 w-1 rounded-full bg-acid" />
              {a}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

