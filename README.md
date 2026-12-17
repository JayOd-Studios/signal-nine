# Signal Nine — Next.js sample product launch page

A sample launch site for a screenless desk clock, built as a quiet, machined-brass
Swiss instrument: paper and ink, one brass accent, hairline rules, tabular mono
readouts and slow, deliberate motion. It is a **portfolio template** — the
hardware is fictional and no order or email is processed.

- Sector: Product launch / hardware landing page
- Stack: Next.js 16 (App Router, static export) + React 19, Tailwind CSS 4 +
  shadcn/ui, GSAP 3 with ScrollTrigger and `@gsap/react`, Motion, and installed
  Magic UI, Aceternity UI and React Bits components. No webfonts, no CDN; local
  WebP photography.
- Local dev: `npm install` then `npm run dev` at <http://localhost:3000/signal-nine/>
  (or the port you pass to `next dev`).
- Build: `npm run build` (runs `next build` with static export, writes `out/`,
  then publishes the exported files to this folder's root for GitHub Pages).
- Source: `app/` (App Router entry), `app/src/` (components, data, styles,
  images) and `components/` (installed registry components).

## The brand, as written

| Item | Value |
| --- | --- |
| Name | Signal Nine |
| One-liner | Time, without a screen. |
| Product | A desk clock: two hands, machined brass, 72-hour battery, passive radio sync. |
| Audience | Design-literate desk workers, 25–45; first run of 500 pieces. |
| Tone | Short sentences, confident, a little severe. No "revolutionary". |
| Palette | Paper `#F3F0E8`, paper shade `#EAE5D9`, ink `#1A1916`, ink soft `#625D52`, brass `#8A6428`, night `#0D0E0F`, night paper `#F2EFE6` |
| Type | Helvetica Neue / Arial in a restrained weight; monospace for labels, captions and every figure with `tabular-nums` |
| Shape | Square corners, 1px hairlines, rectangular instrument button; no pills, glows or decorative gradients |

Brass is the only accent colour and is used for hairlines, tick marks, the
minute hand and the Reserve button. Everything else is ink on paper, or paper
on near-black in the night state of the design section.

### Screen inventory

1. **Fixed nav** — wordmark with a brass tick mark, five section links with a
   brass underline on the active section, quiet ink-outline preorder button and
   a mobile menu panel. Solid paper on scroll, no blurred glass.
2. **Hero** — SplitText line headline, word-by-word subcopy, preorder CTA,
   tabular stats (72 hours, 380 g, Silent passive), a CSS machined-brass dial
   with a CircularText bezel inscription and a live local-time readout. The dial
   is interactive: drag, tap or use the arrow keys to move the minute hand; it
   snaps to whole minutes with a spring (stiffness 260, damping 24), the hour
   hand follows and the readout matches. Local time updates once per minute.
   A single tick-and-"Scroll" marker nudges down 6px and back over 2s.
3. **01 The idea** — brass hairline draws in with ScrollTrigger scrub; the
   headline scrubs in word by word with ScrollReveal; body paragraphs stay still.
4. **02 The design** — Aceternity Sticky Scroll Reveal with three decisions
   (Two hands, One piece of metal, Nothing at night), a sticky image that
   crossfades with a slow clip reveal, active copy at full opacity and inactive
   copy at 35%. GlareHover plays one slow low-opacity sweep on "One piece of
   metal" only. As "Nothing at night" becomes active, ScrollTrigger scrubs the
   section from paper to near-black, text from ink to paper and darkens the
   image; it reverses cleanly on scroll up.
5. **03 In the wild** — chronological plates: Studio, 7am → Workshop, midday →
   Shelf, evening. Desktop pins the gallery and scrolls horizontally with slight
   internal parallax, captions sliding in as images centre, clip-path reveals
   from the bottom, desaturation until centred and three brass dial-tick
   progress marks. Below 900px it becomes a vertical stack using AnimatedContent
   per image (direction vertical, distance 48, stagger 0.12s) with clip reveals.
   Reduced motion shows the vertical stack, unpinned.
6. **04 Specifications** — a measured table (Dimensions, Weight, Body, Battery,
   Movement, Sync, In the box, Price) whose rows enter with AnimatedContent
   (horizontal, distance 24, stagger 0.05s) and whose hairlines draw scaleX
   0→1. Magic UI NumberTicker counts only 92, 380, 72 and 180 once in view;
   text specs stay static. Rows shift one shade of paper, move the label 4px
   and keep the value still with a fast Motion spring. The Price row uses larger
   mono type, brass hairlines above and below, "$180, ships March 2027" and a
   Reserve link to the preorder form.
7. **05 Preorder** — SplitText by words headline, CountUp to 500 pieces on view,
   underline inputs with labels above in mono small caps and a brass underline
   that draws on focus, quantity stepper, live total at $180 each, plain-language
   error and success messages under the email field, and a rectangular Reserve
   button using Magnet (max 4px pull) with a brass fill sweep on hover. Shipping,
   cancellation and warranty points sit beside the form, revealed in sequence
   with Magic UI Blur Fade. There is no claimed-pieces counter.
8. **Footer** — nav and sample disclosure.

No press row is present: there is no real coverage or quote for this fictional
product, so none is shown.

### Installed components and where they are used

| Component | Library | Used in |
| --- | --- | --- |
| Text Animate (`blurInUp`, by word) | Magic UI | Hero kicker |
| Blur Fade | Magic UI | 05 Preorder — shipping, cancellation, warranty points |
| Number Ticker | Magic UI | 04 Specifications — 92 mm, 380 g, 72 hours, $180 |
| Text Generate Effect | Aceternity UI | Hero subcopy, word by word |
| Sticky Scroll Reveal | Aceternity UI | 02 The design — pinned image + three decisions |
| SplitText | React Bits | Hero headline (lines, 0.14s stagger, `power3.out`) and all section headings (words, shared timing) |
| ScrollReveal | React Bits | 01 The idea — scrubbed word unblur |
| AnimatedContent | React Bits | 03 In the wild mobile stack; 04 Specifications rows |
| CountUp | React Bits | Hero stats 72 / 380; 05 Preorder 500 pieces |
| CircularText | React Bits | Hero dial bezel inscription ("SIGNAL NINE, TIME WITHOUT A SCREEN,", 60s per revolution, pauses on hover) |
| Magnet | React Bits | 05 Preorder Reserve button |
| GlareHover | React Bits | 02 The design — "One piece of metal" image only |
| GSAP, ScrollTrigger, `@gsap/react` | GSAP | Rule draw in 01, night scrub in 02, pinned horizontal gallery in 03, spec hairlines in 04, active-decision tracking |
| Motion | Motion | Dial hand springs, spec row hover springs, decision crossfades, `MotionConfig reducedMotion="user"` |

The registry components live in `components/` (`SplitText.jsx`,
`ScrollReveal.jsx`, `AnimatedContent.jsx`, `CountUp.jsx`, `CircularText.jsx`,
`Magnet.jsx`, `GlareHover.jsx`, `ui/text-animate.jsx`, `ui/blur-fade.jsx`,
`ui/number-ticker.jsx`, `ui/text-generate-effect.jsx`,
`ui/sticky-scroll-reveal.jsx`). Sticky Scroll Reveal is adapted for page scroll,
paper/night theming and an active-index callback; Text Generate Effect accepts a
stagger value so the subcopy stays readable.

## Motion and resilience

- GSAP ScrollTrigger is registered once in `app/src/gsap.js` and used inside
  `useGSAP` with `gsap.matchMedia` scoped to `prefers-reduced-motion: no-preference`.
  Only transform, opacity, clip-path, filter and background/colour are animated;
  no width, height, top or left animation.
- `prefers-reduced-motion: reduce` removes pinning, horizontal scroll, scrubbing,
  rotation and the scroll tick loop; every counter and readout shows real final
  values, headings and rows are visible immediately, and the night decision
  still switches its static dark state. The dial stays usable but snaps without
  spring settling.
- A `.has-motion` class is set before paint by the boot script only when motion
  is allowed. Animated readouts live in `.m-live` and are hidden by default;
  static fallbacks live in `.m-static` and are hidden only with motion. If
  JavaScript fails or is off, the hero shows "72 hours", "380 g" and
  "Silent, passive", the specs show 92 mm / 380 g / 72 hours / $180, preorder
  shows 500 pieces, and the gallery falls back to the vertical stack. A
  `<noscript>` style reveals SplitText and AnimatedContent output.
- The preorder form validates email locally, updates quantity and total
  ($180 each), and shows plain-language error and success messages. It sends
  nothing and takes no payment.

## Next.js structure

| File | Role |
| --- | --- |
| `app/layout.jsx` | Root layout, metadata, theme colour, motion boot script, no-JS style fallback and global CSS import. |
| `app/page.jsx` | Renders the Signal Nine app. |
| `app/icon.svg` | Favicon. |
| `next.config.mjs` | Static export, `/signal-nine` base path and unoptimized images. |
| `postcss.config.mjs` | Tailwind CSS 4 PostCSS plugin. |
| `components.json` | shadcn/ui configuration. |
| `components/ui/` | Installed Magic UI, Aceternity and shadcn/ui primitives. |
| `components/*.jsx` | Installed React Bits components. |
| `lib/utils.js` | shadcn/ui `cn` helper. |
| `app/src/App.jsx` | Client page state: menu, nav state, active section, local gallery link. |
| `app/src/gsap.js` | Registers ScrollTrigger and exports `gsap`, `ScrollTrigger`, `useGSAP`. |
| `app/src/components/` | Nav, Hero, Watch, Overview, Features, InTheWild, Specs, Order, Footer, ScrollRail, SectionLabel, SectionHeading. |
| `app/src/content.js` | Feature, plate, spec and preorder data. |
| `app/src/motion.jsx` | Motion context and reduced-motion handling. |
| `app/src/styles.css` | All page styles, Tailwind theme tokens, responsive rules and reduced-motion rules. |
| `app/src/assets/` | Source photographs. |

`next.config.mjs` sets `output: "export"` and the `/signal-nine` base path so the
static export works at the GitHub Pages project URL. `scripts/publish.mjs` copies
the exported files from `out/` into the repo root. Those root files are generated
— edit `app/` instead. Keep the exported root files committed so GitHub Pages
continues to serve the site directly from `main`.

## What to show it for

Pitch this at hardware founders and product marketers: it demonstrates a
restrained product system, a watch dial that is genuinely settable by pointer,
touch or keyboard, scroll-driven sections that each do something specific rather
than fading in, a measured spec table, working form arithmetic and validation,
and a reduced-motion/no-JS story that still shows real numbers.

## Make it yours

- Brand: `.logo`, the brass/paper tokens in `app/src/styles.css`, the title in
  `app/layout.jsx` and the legal footer line.
- Product: restyle the CSS watch case, bezel and dial in `.watch-case`,
  `.watch-bezel` and `.watch-dial`; replace the dial lettering in `.watch-sign`
  and `.watch-quartz`.
- Dial ring: edit `SPIN_TEXT` and `spinDuration` in `app/src/components/Watch.jsx`.
- Specs and preorder: edit the `specs`, `orderNotes`, `firstRun` and
  `unitPrice` exports in `app/src/content.js`.
- Preorder: replace `handleSubmit` in `app/src/components/Order.jsx` with a real
  endpoint, then test validation and the success state.
- Deploy: run `npm run build`, then commit the source and the generated root
  export. GitHub Pages serves the root.

## Photography

The site uses six locally hosted Pexels photographs, all free under the Pexels
license. They supply the dial detail, metal, night, desk, shelf and workshop
images. Source pages, photographers and crops are listed in
[`ASSETS.md`](ASSETS.md). The watch itself is built in CSS; the product is
fictional.

## Limits

Fixed launch page with no routing, CMS or analytics, and no real checkout. The
product photography is reference imagery for a fictional device, not a real
Signal Nine product. Ship it after a client's product exists, not before.
