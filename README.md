# Flowstate — animated SaaS landing page

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion · Lenis

## Run it

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the build
```

## Structure

```
app/
  layout.tsx        fonts, metadata, global chrome (cursor, progress, nav, footer)
  page.tsx          section order
  globals.css       tokens, grid/noise/glass utilities, Lenis reset
components/
  ThemeProvider.tsx  light/dark state, localStorage, OS-preference following
  ThemeToggle.tsx    sliding sun/moon pill in the nav
  SmoothScroll.tsx  Lenis inertial scroll + anchor interception
  Cursor.tsx        blend-mode follower cursor with hover labels
  ScrollProgress.tsx spring-smoothed top progress bar
  Nav.tsx           hide-on-scroll header + clip-path mobile menu
  Footer.tsx        link columns + oversized outlined wordmark marquee
  ui/
    AnimatedHeading.tsx  masked per-word curtain-lift headings (*word* = serif accent)
    Reveal.tsx           fade/rise/de-blur on enter, plus a staggering group
    MagneticButton.tsx   pointer-magnetised button with label swap
    Marquee.tsx          seamless CSS marquee, either direction
  sections/
    Hero.tsx          parallax layers, pointer-reactive orbs, animated app mock
    Manifesto.tsx     scroll-linked word-by-word illumination + stat row
    Features.tsx      three pillars with pointer-tracked spotlight cards
    Showcase.tsx      sticky visual that swaps as the four steps scroll past
    Bento.tsx         orbiting integrations, uptime bars, latency meters
    Testimonials.tsx  auto-advancing quote carousel + awards marquee
    Pricing.tsx       monthly/yearly toggle with rolling price digits
    FAQ.tsx           accordion with sticky intro column
    CTA.tsx           parallax glow, email capture with success state
```

## Theming

Both themes come from one set of CSS variables in `app/globals.css`: `:root` holds
dark, `.light` overrides it. `tailwind.config.ts` maps every colour utility onto those
variables, so a single class like `bg-ink-900` resolves correctly in both modes and
opacity modifiers (`border-edge/[0.07]`) keep working.

| Token | Role |
|---|---|
| `ink-950 … ink-500` | surface ramp — `950` is the page canvas, higher numbers sit above it |
| `bone` | primary foreground |
| `edge` | neutral for hairlines and glass fills (white in dark, near-black in light) |
| `acid` | brand fill — buttons, dots, bars. Stays a light lime so dark text always sits on it |
| `acidhover` | the wipe colour behind acid buttons |
| `accent` | brand **text** colour — darkens in light mode so it stays readable |
| `onacid` | fixed near-black for text on top of any acid fill |

There are also per-theme effect strengths (`--grid`, `--noise`, `--spot`, `--glow-*`,
`--stroke`, `--float-shadow`) so the grid, film grain, spotlight and glows are tuned
separately for each mode rather than washing out.

Dark is the default. A tiny blocking script in `app/layout.tsx` applies the stored or
OS-preferred theme before first paint, so there is no flash. The site follows the OS
until the visitor touches the toggle, after which their choice is remembered.

## Changing the brand

- Colours, fonts and the marquee/float/glow keyframes live in `tailwind.config.ts` and
  `app/globals.css` (the palettes themselves are the two variable blocks at the top).
- Fonts are set in `app/layout.tsx` via `next/font/google` (Inter + Instrument Serif).
- In `AnimatedHeading`, wrapping a word in asterisks — `"One *outcome*."` — renders it
  in the display serif accent style.

Motion is disabled wholesale under `prefers-reduced-motion`, and Lenis is skipped for
those users so native scrolling stays intact.
