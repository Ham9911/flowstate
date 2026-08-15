"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AnimatedHeading, { Eyebrow } from "@/components/ui/AnimatedHeading";

const items = [
  {
    q: "How long does setup actually take?",
    a: "Most teams connect their first three tools in under twenty minutes. Flowstate then runs read-only for seven days before it proposes anything, so nothing changes in your stack while it learns.",
  },
  {
    q: "Do we have to move off our current tools?",
    a: "No. Flowstate is deliberately not a system of record. It sits above Slack, Linear, Salesforce, Zendesk and the rest — if you churn, your data stays exactly where it already lives.",
  },
  {
    q: "What stops an agent doing something we didn't want?",
    a: "Every runbook ships in preview mode first: it shows you what it would have done, for as long as you want, before it is allowed to act. Live actions are logged, attributable and reversible with one click.",
  },
  {
    q: "How is our data handled?",
    a: "Encrypted in transit and at rest, single-tenant storage, configurable retention from 7 to 365 days, and no customer data used for training. SOC 2 Type II and ISO 27001 reports are available under NDA.",
  },
  {
    q: "Can it work with our internal tooling?",
    a: "Yes — the universal webhook and REST API cover anything without a native connector, and Enterprise plans include a named architect to build the first custom integrations with your team.",
  },
  {
    q: "What does support look like?",
    a: "Starter is email with a one-business-day target. Scale adds a shared Slack channel and four-hour responses. Enterprise adds a named architect and a 24/7 on-call escalation path.",
  },
  {
    q: "Can we cancel whenever?",
    a: "Monthly plans cancel any time from the billing page, no call required. Annual plans can be cancelled at renewal, and you can export every runbook and log before you go.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 md:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <Eyebrow>FAQ</Eyebrow>
          <AnimatedHeading
            as="h2"
            text="The things people *actually* ask."
            className="mt-6 text-[clamp(2rem,4.4vw,3.6rem)] font-medium leading-[1] tracking-tightest"
          />
          <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-bone/50">
            Still unsure? Talk to a real engineer, not a form.
          </p>
          <a
            href="#cta"
            className="mt-6 inline-flex items-center gap-2 text-[14.5px] text-accent"
          >
            Book 20 minutes
            <span className="transition-transform duration-300 hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        <div>
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={it.q}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="border-b border-edge/[0.08]"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span
                    className={`text-[clamp(1.05rem,1.7vw,1.35rem)] font-medium tracking-tight transition-colors duration-300 ${
                      isOpen ? "text-accent" : "text-bone group-hover:text-bone/70"
                    }`}
                  >
                    {it.q}
                  </span>
                  <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-edge/12 transition-colors duration-300 group-hover:border-edge/30">
                    <span className="absolute h-px w-3.5 bg-bone" />
                    <motion.span
                      animate={{ rotate: isOpen ? 0 : 90, opacity: isOpen ? 0 : 1 }}
                      transition={{ duration: 0.35 }}
                      className="absolute h-px w-3.5 bg-bone"
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-7 text-[15px] leading-relaxed text-bone/50">
                        {it.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

