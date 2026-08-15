"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { label: "Product", href: "#product" },
  { label: "Platform", href: "#platform" },
  { label: "Customers", href: "#customers" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    setSolid(y > 24);
    if (open) return;
    setHidden(y > last && y > 220);
    setLast(y);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-[80]"
      >
        <div
          className={`transition-all duration-500 ${
            solid
              ? "border-b border-edge/[0.07] bg-ink-950/70 backdrop-blur-xl"
              : "border-b border-transparent"
          }`}
        >
          <nav className="container-x flex h-[74px] items-center justify-between">
            <a href="#top" className="group flex items-center gap-2.5">
              <span className="relative flex h-7 w-7 items-center justify-center">
                <span className="absolute inset-0 rounded-[9px] bg-acid transition-transform duration-500 group-hover:rotate-[130deg]" />
                <span className="absolute inset-[7px] rounded-[3px] bg-onacid transition-transform duration-500 group-hover:scale-90" />
              </span>
              <span className="text-[15px] font-semibold tracking-tight">
                Flowstate
              </span>
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="group relative block px-4 py-2 text-[13.5px] text-bone/65 transition-colors hover:text-bone"
                  >
                    {l.label}
                    <span className="absolute inset-x-4 bottom-1.5 h-px origin-left scale-x-0 bg-acid transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <a
                href="#cta"
                className="hidden text-[13.5px] text-bone/65 transition-colors hover:text-bone sm:block"
              >
                Sign in
              </a>
              <a
                href="#cta"
                data-cursor="Start"
                className="group relative hidden overflow-hidden rounded-full bg-acid px-5 py-2.5 text-[13.5px] font-medium text-onacid sm:block"
              >
                <span className="absolute inset-0 translate-y-full bg-acidhover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                <span className="relative">Get started</span>
              </a>

              <button
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle menu"
                className="relative flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-edge/12 lg:hidden"
              >
                <motion.span
                  animate={open ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
                  className="block h-px w-4 bg-bone"
                />
                <motion.span
                  animate={open ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
                  className="block h-px w-4 bg-bone"
                />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[79] bg-ink-900 lg:hidden"
          >
            <div className="container-x flex h-full flex-col justify-center gap-2 pt-20">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.6 }}
                  className="border-b border-edge/[0.07] py-5 text-4xl font-medium tracking-tightest"
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.a
                href="#cta"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.6 }}
                className="mt-8 inline-flex w-fit rounded-full bg-acid px-7 py-3.5 font-medium text-onacid"
              >
                Get started free
              </motion.a>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.62, duration: 0.6 }}
                className="mt-8 flex items-center gap-4"
              >
                <ThemeToggle />
                <span className="text-[13px] text-bone/45">Appearance</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
