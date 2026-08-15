"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

export default function CTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.94]);

  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setEmail("");
    }, 4000);
  };

  return (
    <section
      id="cta"
      ref={ref}
      className="noise relative overflow-hidden py-28 md:py-44"
    >
      <motion.div style={{ y }} className="pointer-events-none absolute inset-0">
        <div className="orb-violet absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px]" />
        <div className="orb-acid absolute left-[30%] top-1/3 h-[420px] w-[420px] rounded-full blur-[140px]" />
      </motion.div>

      <motion.div style={{ scale }} className="container-x relative text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[16ch] text-[clamp(2.6rem,7.4vw,6.6rem)] font-medium leading-[0.94] tracking-tightest"
        >
          Get your week{" "}
          <span className="font-display italic text-accent">back</span>.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mx-auto mt-7 max-w-lg text-[16.5px] leading-relaxed text-bone/55"
        >
          Fourteen days, every feature, no card. Most teams see their first
          automated hour back before the trial is half over.
        </motion.p>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.28 }}
          className="mx-auto mt-10 flex max-w-lg flex-col gap-3 sm:flex-row"
        >
          <div className="glass relative flex-1 overflow-hidden rounded-full">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full bg-transparent px-6 py-3.5 text-[14.5px] outline-none placeholder:text-bone/30"
            />
          </div>
          <button
            type="submit"
            data-cursor="Send"
            className="group relative overflow-hidden rounded-full bg-acid px-7 py-3.5 text-sm font-medium text-onacid"
          >
            <span className="absolute inset-0 translate-y-full bg-acidhover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
            <span className="relative">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={sent ? "sent" : "idle"}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="block whitespace-nowrap"
                >
                  {sent ? "Check your inbox ✓" : "Start free trial"}
                </motion.span>
              </AnimatePresence>
            </span>
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[12.5px] text-bone/35"
        >
          {["No credit card", "SOC 2 Type II", "Cancel any time", "11-min setup"].map(
            (b) => (
              <span key={b} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-acid" />
                {b}
              </span>
            )
          )}
        </motion.div>

        <div className="mt-10">
          <MagneticButton href="#faq" variant="ghost" className="text-[13.5px]">
            Or read the FAQ first
          </MagneticButton>
        </div>
      </motion.div>
    </section>
  );
}

