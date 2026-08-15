"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AnimatedHeading, { Eyebrow } from "@/components/ui/AnimatedHeading";

const tiers = [
  {
    name: "Starter",
    monthly: 24,
    blurb: "For a single team getting the noise down.",
    features: [
      "Up to 15 seats",
      "8 connectors",
      "10 active runbooks",
      "Email support",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Scale",
    monthly: 58,
    blurb: "For orgs running work across many tools.",
    features: [
      "Unlimited seats",
      "All 40+ connectors",
      "Unlimited runbooks",
      "SSO + SCIM",
      "Impact reporting",
      "Shared Slack channel",
    ],
    cta: "Start free trial",
    featured: true,
  },
  {
    name: "Enterprise",
    monthly: null,
    blurb: "For regulated teams with their own rules.",
    features: [
      "Private deployment",
      "Custom retention",
      "Audit exports",
      "99.99% SLA",
      "Named architect",
    ],
    cta: "Talk to sales",
    featured: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="relative py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Pricing</Eyebrow>
            <AnimatedHeading
              as="h2"
              text="Priced per seat. *Never* per surprise."
              className="mt-6 max-w-[14ch] text-[clamp(2.2rem,5.2vw,4.4rem)] font-medium leading-[0.98] tracking-tightest"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <span
              className={`text-[13.5px] transition-colors ${
                !yearly ? "text-bone" : "text-bone/40"
              }`}
            >
              Monthly
            </span>
            <button
              onClick={() => setYearly((v) => !v)}
              aria-label="Toggle billing period"
              className="relative h-7 w-14 rounded-full border border-edge/12 bg-edge/[0.04] p-1"
            >
              <motion.span
                animate={{ x: yearly ? 26 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
                className="block h-5 w-5 rounded-full bg-acid"
              />
            </button>
            <span
              className={`text-[13.5px] transition-colors ${
                yearly ? "text-bone" : "text-bone/40"
              }`}
            >
              Yearly
            </span>
            <span className="rounded-full bg-acid/15 px-2.5 py-1 text-[11px] font-medium text-accent">
              −20%
            </span>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {tiers.map((t, i) => {
            const price =
              t.monthly === null
                ? null
                : yearly
                ? Math.round(t.monthly * 0.8)
                : t.monthly;

            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 44 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.11,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6 }}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border p-8 transition-colors duration-500 ${
                  t.featured
                    ? "border-accent/40 bg-gradient-to-b from-acid/[0.07] to-transparent"
                    : "border-edge/[0.07] bg-ink-900/50 hover:border-edge/15"
                }`}
              >
                {t.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-acid px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-onacid">
                    Most picked
                  </span>
                )}

                <h3 className="text-xl font-medium tracking-tight">{t.name}</h3>
                <p className="mt-2 text-[13.5px] text-bone/45">{t.blurb}</p>

                <div className="mt-8 flex items-end gap-2">
                  {price === null ? (
                    <span className="font-display text-5xl tracking-tight">
                      Custom
                    </span>
                  ) : (
                    <>
                      <span className="font-display text-2xl text-bone/50">
                        $
                      </span>
                      <div className="relative h-[54px] overflow-hidden">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={price}
                            initial={{ y: 44, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -44, opacity: 0 }}
                            transition={{
                              duration: 0.45,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="block font-display text-[3.4rem] leading-none tracking-tight"
                          >
                            {price}
                          </motion.span>
                        </AnimatePresence>
                      </div>
                      <span className="pb-2 text-[13px] text-bone/40">
                        /seat/mo
                      </span>
                    </>
                  )}
                </div>

                <ul className="mt-8 flex-1 space-y-3 border-t border-edge/[0.07] pt-8">
                  {t.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-[14px] text-bone/65"
                    >
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-acid" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#cta"
                  className={`group/btn relative mt-10 overflow-hidden rounded-full py-3.5 text-center text-sm font-medium transition-colors duration-300 ${
                    t.featured
                      ? "bg-acid text-onacid"
                      : "border border-edge/15 text-bone"
                  }`}
                >
                  {!t.featured && (
                    <span className="absolute inset-0 translate-y-full bg-bone transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-y-0" />
                  )}
                  <span
                    className={`relative ${
                      !t.featured ? "group-hover/btn:text-ink-950" : ""
                    }`}
                  >
                    {t.cta}
                  </span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

