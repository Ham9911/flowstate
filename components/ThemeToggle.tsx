"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

/**
 * Pill toggle: the acid knob slides between a sun and a moon, and the icons
 * cross-fade + rotate as it passes.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const light = theme === "light";

  return (
    <button
      onClick={toggle}
      role="switch"
      aria-checked={light}
      aria-label={`Switch to ${light ? "dark" : "light"} mode`}
      data-cursor={light ? "Dark" : "Light"}
      className={`relative flex h-10 w-[68px] shrink-0 items-center rounded-full border border-edge/12 bg-edge/[0.04] p-1 transition-colors duration-500 hover:border-edge/25 ${className}`}
    >
      {/* knob */}
      <motion.span
        animate={{ x: light ? 28 : 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
        className="absolute h-8 w-8 rounded-full bg-acid"
      />

      {/* icons */}
      <span className="relative z-10 flex w-full items-center justify-between px-[7px]">
        <Icon active={!light} kind="moon" />
        <Icon active={light} kind="sun" />
      </span>
    </button>
  );
}

function Icon({ active, kind }: { active: boolean; kind: "sun" | "moon" }) {
  return (
    <motion.span
      animate={{
        opacity: active ? 1 : 0.4,
        rotate: active ? 0 : kind === "sun" ? 45 : -45,
        scale: active ? 1 : 0.82,
      }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={active ? "text-onacid" : "text-bone/60"}
    >
      {kind === "sun" ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="4.4" fill="currentColor" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <rect
              key={a}
              x="11.2"
              y="0.6"
              width="1.6"
              height="3.6"
              rx="0.8"
              fill="currentColor"
              transform={`rotate(${a} 12 12)`}
            />
          ))}
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M20.5 14.4A8.8 8.8 0 0 1 9.6 3.5a8.8 8.8 0 1 0 10.9 10.9Z"
            fill="currentColor"
          />
        </svg>
      )}
    </motion.span>
  );
}
