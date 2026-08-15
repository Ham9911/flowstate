"use client";

import { ReactNode } from "react";

/**
 * Pure-CSS infinite marquee. Children are duplicated once and the track
 * translates -50%, so the loop is seamless at any width.
 */
export default function Marquee({
  children,
  duration = 40,
  reverse = false,
  pauseOnHover = true,
  className = "",
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
}) {
  return (
    <div className={`group relative flex overflow-hidden ${className}`}>
      <div
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
        className={`flex w-max shrink-0 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } ${pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""}`}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
