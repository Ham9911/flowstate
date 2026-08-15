"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

/**
 * Blend-mode follower cursor. Grows and shows a label when hovering anything
 * marked with `data-cursor="<label>"`. Hidden on touch / coarse pointers.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 45, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 900, damping: 45, mass: 0.35 });
  const rx = useSpring(x, { stiffness: 130, damping: 20, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 130, damping: 20, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);

      const el = (e.target as HTMLElement)?.closest?.(
        "[data-cursor], a, button"
      ) as HTMLElement | null;

      if (el) {
        setHovering(true);
        setLabel(el.dataset.cursor ?? null);
      } else {
        setHovering(false);
        setLabel(null);
      }
    };

    const onDown = () => setDown(true);
    const onUp = () => setDown(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      {/* trailing ring */}
      <motion.div
        style={{ x: rx, y: ry }}
        className="absolute left-0 top-0 -ml-5 -mt-5"
      >
        <motion.div
          animate={{
            scale: hovering ? 1.9 : 1,
            opacity: hovering ? 0.35 : 0.75,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="h-10 w-10 rounded-full border border-accent/70"
        />
      </motion.div>

      {/* core dot + label */}
      <motion.div
        style={{ x: sx, y: sy }}
        className="absolute left-0 top-0 mix-blend-difference"
      >
        <motion.div
          animate={{
            width: label ? 92 : hovering ? 18 : 10,
            height: label ? 92 : hovering ? 18 : 10,
            scale: down ? 0.82 : 1,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          /* fixed white + fixed dark label: `mix-blend-difference` needs a
             constant source colour to invert against either theme */
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#f4f2ee]"
        >
          <AnimatePresence>
            {label && (
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#090909]"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
