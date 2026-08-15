"use client";

import { motion } from "framer-motion";
import Marquee from "@/components/ui/Marquee";

const cols = [
  {
    t: "Product",
    l: ["Signals", "Agents", "Runbooks", "Integrations", "Changelog"],
  },
  { t: "Company", l: ["About", "Careers", "Customers", "Press", "Contact"] },
  { t: "Resources", l: ["Docs", "API", "Status", "Security", "Blog"] },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-edge/[0.07] bg-ink-900/40 pt-20">
      <div className="container-x">
        <div className="grid gap-12 pb-20 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-7 w-7 items-center justify-center">
                <span className="absolute inset-0 rounded-[9px] bg-acid" />
                <span className="absolute inset-[7px] rounded-[3px] bg-onacid" />
              </span>
              <span className="text-[15px] font-semibold tracking-tight">
                Flowstate
              </span>
            </div>
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-bone/45">
              The AI operations layer for teams who would rather be building than
              chasing.
            </p>
            <div className="mt-8 flex gap-2">
              {["X", "in", "GH", "YT"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-edge/10 text-[12px] text-bone/50 transition-all duration-300 hover:border-acid hover:bg-acid hover:text-onacid"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.t}>
                <p className="text-[11px] uppercase tracking-[0.2em] text-bone/35">
                  {c.t}
                </p>
                <ul className="mt-5 space-y-3">
                  {c.l.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="group relative inline-block text-[14px] text-bone/60 transition-colors hover:text-bone"
                      >
                        {l}
                        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-acid transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* oversized wordmark marquee */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="select-none"
      >
        <Marquee duration={28} pauseOnHover={false}>
          <span className="mx-6 whitespace-nowrap text-[clamp(4rem,15vw,13rem)] font-medium leading-[0.85] tracking-tightest text-transparent [-webkit-text-stroke:1px_rgb(var(--bone)/var(--stroke))]">
            NEVER STOP SHIPPING
          </span>
          <span className="mx-6 whitespace-nowrap font-display text-[clamp(4rem,15vw,13rem)] italic leading-[0.85] tracking-tight text-accent/20">
            ™
          </span>
        </Marquee>
      </motion.div>

      <div className="container-x">
        <div className="hairline flex flex-col items-center justify-between gap-4 py-7 text-[12.5px] text-bone/35 sm:flex-row">
          <p>© {new Date().getFullYear()} Flowstate Labs. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Security", "DPA"].map((l) => (
              <a key={l} href="#" className="transition-colors hover:text-bone">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

