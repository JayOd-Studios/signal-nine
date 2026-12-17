# Signal Nine — Next.js sample product launch page

A sample launch site for a screenless desk clock: oversized type, an interactive
3D brass watch, a press row, a scrolling spec band, three design features, a real
spec table and a preorder form. It is a **portfolio template** — the hardware is
fictional and no order or email is processed.

- Sector: Product launch / hardware landing page
- Stack: Next.js 16 (App Router, static export) + React 19.3, Tailwind CSS 4 +
  shadcn/ui, Motion + Magic UI-style number ticker. No webfonts, no CDN; local
  WebP photography.
- Local dev: `npm install` then `npm run dev` at <http://localhost:3000/signal-nine/>
  (or the port you pass to `next dev`).
- Build: `npm run build` (runs `next build` with static export, writes `out/`,
  then publishes the exported files to this folder's root for GitHub Pages).
- Source: `app/` (App Router entry) and `app/src/` (components, data, styles,
  images).

## The brand, as written

| Item | Value |
| --- | --- |
| Name | Signal Nine |
| One-liner | Time, without a screen. |
| Product | A desk clock: two hands, machined brass, 72-hour battery, passive radio sync. |
| Audience | Design-literate desk workers, 25–45; first run of 500 pieces. |
| Tone | Short sentences, confident, a little severe. No "revolutionary". |
| Palette | Ink `#08090A`, off-white `#F2F3EE`, acid lime `#C8FF4D` |
| Type | Helvetica Neue / Arial Narrow in caps, huge and tight; serif italic for the accent line; monospace for labels |
| Shape | 6px plates, 999px pills, 1px hairlines |

### Screen inventory

1. **Fixed nav** — wordmark, section links, lime preorder pill, solid on scroll.
2. **Hero** — huge three-line headline, product explanation, two CTAs, three hero stats, and a full-bleed interactive brass watch set to the visitor's local timezone.
3. **Press row** — fictional publications, text only, no fake logos.
4. **Spec band** — scrolling marquee of four promises; pauses on hover and stops under reduced motion.
5. **The idea** — two-column rationale.
6. **Design** — three numbered features with photographic detail plates.
7. **In the wild** — three photographed desk scenes with captions.
8. **Specs** — dimensions, weight, body, battery, movement, sync, box, price.
9. **Preorder** — first-run story, terms, validated email form.
10. **Footer** — nav and sample disclosure.

### Sample copy worth reusing

- "A clock should tell the time, then get out of the way."
- "An hour hand, a minute hand, and a face you can read across the room. There is no screen to glow at night, no firmware to update."
- Specs: 92 × 92 × 38 mm, 380 g, solid brass, Swiss quartz ±10 s/month, $180, ships March 2027.

## Next.js structure

| File | Role |
| --- | --- |
| `app/layout.jsx` | Root layout, metadata, favicon, motion boot script and global CSS import. |
| `app/page.jsx` | Renders the Signal Nine app. |
| `app/icon.svg` | Favicon. |
| `next.config.mjs` | Static export, `/signal-nine` base path and unoptimized images. |
| `postcss.config.mjs` | Tailwind CSS 4 PostCSS plugin. |
| `components.json` | shadcn/ui configuration. |
| `components/ui/` | shadcn/ui Button and Input, plus the Motion-wrapped button. |
| `components/magicui/number-ticker.jsx` | Animated hero stat count-ups. |
| `lib/utils.js` | shadcn/ui `cn` helper. |
| `app/src/App.jsx` | Client page state: menu, nav state, active section, local gallery link. |
| `app/src/components/` | Nav, Hero, Watch, PressMarquee, Overview, Features, InTheWild, Specs, Order, Footer, ScrollRail, Reveal. |
| `app/src/content.js` | Feature, plate and spec data. |
| `app/src/motion.jsx` | Motion context and reduced-motion handling. |
| `app/src/styles.css` | All page styles, Tailwind theme tokens and motion states. |
| `app/src/assets/` | Source photographs. |

`next.config.mjs` sets `output: "export"` and the `/signal-nine` base path so the
static export works at the GitHub Pages project URL. `scripts/publish.mjs` copies
the exported files from `out/` into the repo root. Those root files are generated
— edit `app/` instead. Keep the exported root files committed so GitHub Pages
continues to serve the site directly from `main`.

## Motion

The motion layer is built for a product launch: a CSS 3D watch tilts toward the
pointer, turns on a tap, floats on a slow loop and shows the visitor's local time
with hour and minute hands; its caption names the detected timezone. Motion adds
scroll-driven scale, rotation and lift to the watch and hero copy, parallax on the
in-the-wild plates, and springy hover/tap feedback on the shadcn buttons. The
headline reveals line by line, the hero has a slow moving glow, the lime time rail
tracks scroll progress, the nav marks the section in view, and sections reveal as
they enter the viewport. The hero stats count up with a Magic UI-style number
ticker. Decorative motion is skipped under `prefers-reduced-motion`, while the
time keeps updating.

## What to show it for

Pitch this at hardware founders and product marketers: it demonstrates a scroll
story, product photography treated as part of the interface, a spec table that
is genuinely readable, motion with a reduced-motion off switch, and a form that
does not pretend to take money.

## Make it yours

- Brand: `.logo`, the lime token, the title in `app/layout.jsx` and the legal footer line.
- Product: restyle the CSS watch case, bezel and dial in `.watch-case`, `.watch-bezel` and `.watch-dial`; replace the dial lettering in `.watch-sign` and `.watch-quartz`.
- Specs: edit the `specs` array in `app/src/content.js`.
- Preorder: replace `handleSubmit` in `app/src/components/Order.jsx` with a real endpoint, then test validation and the success state.
- Deploy: run `npm run build`, then commit the source and the generated root export. GitHub Pages serves the root.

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
