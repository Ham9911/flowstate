"use client";

import { useRef, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: "solid" | "ghost";
  className?: string;
  strength?: number;
};

/**
 * Button that leans toward the pointer while hovered, with a wipe fill on the
 * solid variant and a dual-label vertical swap on hover.
 */
export default function MagneticButton({
  children,
  href = "#",
  variant = "solid",
  className = "",
  strength = 0.35,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium tracking-tight transition-colors duration-300";
  const skin =
    variant === "solid"
      ? "bg-acid text-onacid"
      : "border border-edge/15 text-bone hover:border-edge/35";

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={`${base} ${skin} ${className}`}
    >
      {variant === "ghost" && (
        <span className="absolute inset-0 -z-10 translate-y-full bg-bone transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
      )}
      <span className="relative block overflow-hidden">
        <span
          className={`block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full ${
            variant === "ghost" ? "group-hover:text-ink-950" : ""
          }`}
        >
          {children}
        </span>
        <span
          className={`absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 ${
            variant === "ghost" ? "text-ink-950" : ""
          }`}
        >
          {children}
        </span>
      </span>
    </motion.a>
  );
}
