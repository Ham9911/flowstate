import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      /**
       * Every colour is driven by a CSS variable defined in globals.css, so the
       * same utility classes resolve differently under `.light`. `<alpha-value>`
       * keeps opacity modifiers (`bg-edge/[0.07]`) working.
       *
       *   ink-*   surface ramp, 950 = page canvas → 500 = highest surface
       *   bone    primary foreground
       *   edge    neutral used for hairlines and glass fills
       *   acid    brand fill (buttons, dots, bars) — always light enough for dark text
       *   accent  brand *text* colour — darkens in light mode so it stays readable
       *   onacid  fixed near-black that sits on top of any acid fill
       */
      colors: {
        ink: {
          950: "rgb(var(--ink-950) / <alpha-value>)",
          900: "rgb(var(--ink-900) / <alpha-value>)",
          800: "rgb(var(--ink-800) / <alpha-value>)",
          700: "rgb(var(--ink-700) / <alpha-value>)",
          600: "rgb(var(--ink-600) / <alpha-value>)",
          500: "rgb(var(--ink-500) / <alpha-value>)",
        },
        bone: "rgb(var(--bone) / <alpha-value>)",
        edge: "rgb(var(--edge) / <alpha-value>)",
        acid: "rgb(var(--acid) / <alpha-value>)",
        acidhover: "rgb(var(--acid-hover) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        onacid: "rgb(var(--on-acid) / <alpha-value>)",
        violet: "rgb(var(--violet) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      letterSpacing: {
        tightest: "-0.055em",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        marqueeReverse: {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.75" },
        },
        scanline: {
          from: { transform: "translateY(-100%)" },
          to: { transform: "translateY(400%)" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 40s) linear infinite",
        "marquee-reverse":
          "marqueeReverse var(--marquee-duration, 40s) linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 5s ease-in-out infinite",
        scanline: "scanline 4s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
