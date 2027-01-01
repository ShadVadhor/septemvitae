# Architecture

## Stack
- React 19 + Vite + Tailwind 4 (client/), wouter routing (single page, anchor sections).
- Express + tRPC (server/), Drizzle ORM on managed MySQL.
- `sample_requests` table in `drizzle/schema.ts`; `server/db.ts#createSampleRequest`; `server/routers.ts#samples.submit` (publicProcedure, zod validation).
- Assets in `client/public/assets/` (supplied brochure images + generated visuals).

## Page structure (single page, `/`)
Nav → Hero → Trust bar (ADL USA · Nanogeios Laboratory USA · peer-reviewed research) → Innovation (carrier) → Consortium table → Performance & evidence → Range → Quality & application → Sample form → References & developers → Footer.

## Hero media

`client/public/assets/hero-cinematic.mp4` — 8 s generated push-in on the nanocarrier (white lab space), mirrored to a 16 s seamless loop (≈1.3 MB, 720p). Poster `hero-poster.webp` (16:9 keyframe). Parallax via framer-motion useScroll + pointer springs; grain via inline SVG turbulence.

## Design
Styles considered:
- (a) Swiss scientific journal — white, hairline rules, numbered sections, mono data labels — 0.07
- (b) Nordic biotech minimal — soft greys, large product photography — 0.05
- (c) Pharma-corporate editorial — navy serif headlines, structured data panels — 0.04

Chosen: **(a) Swiss scientific journal / laboratory dossier** (fits "like a laboratory").

- **Design Movement**: Swiss International Style applied to a life-sciences lab dossier (think ETH / Max Planck institute publications).
- **Core Principles**: evidence over decoration; typographic precision; whitespace as structure; data is the hero.
- **Color Philosophy**: Pure white (#FFFFFF) and paper white (#FAFAF8) fields; ink navy (#0E1B29) text; steel blue (#3E6A8C → #24425F, taken from the bottle label) as the only accent — calm, clinical, trustworthy; a hairline rule colour (#E6E6E2).
- **Layout Paradigm**: 12-column editorial grid with an asymmetric left "index" gutter — each section begins with a numbered label (01 / THE SCIENCE) on the left and content offset to the right, like a lab report. Data panels break the grid with full-bleed hairline rules.
- **Signature Elements**: (1) numbered section index with thin rule; (2) mono-spaced data labels and units (IBM Plex Mono); (3) the blue septem-vitae leaf mark used as a quiet watermark / bullet motif.
- **Interaction Philosophy**: quiet and precise — hover reveals underlines and row tints, never bounces.
- **Animation**: subtle fade/translate (12 px) on scroll reveal, 400 ms ease-out, one per element; nav gains hairline on scroll. Respect prefers-reduced-motion.
- **Typography System**: Headlines "Instrument Serif"? No — use **Source Serif 4** for headlines (editorial, scholarly) and **Inter** for body/UI, **IBM Plex Mono** for data labels, figure numbers and units. H1 clamp(2.6rem, 5vw, 4.4rem), tight leading; body 16–18 px, 1.65 leading; labels 11–12 px uppercase with 0.12em tracking.
- **Brand Essence**: A nano-engineered microbial biostimulant for growers and agronomists who want measurable, soil-first crop nutrition. Personality: precise, candid, quietly innovative.
- **Brand Voice**: measured scientific confidence with explicit limits. e.g. "Seven microorganisms. One nano-engineered delivery system." / "Read the evidence before you trust the claim."
- **Wordmark & Logo**: "SEPTEM VITAE" in tracked uppercase Inter with the supplied leaf/tulip emblem (navy) and a small ® mark.
- **Signature Brand Color**: Septem Steel Blue #3E6A8C (deep variant #24425F).

## Section 01 Delivery Platform (Jan 2027)
Scroll-driven four-stage sequence (Protect, Associate, Release, Support) in client/src/components/site/Platform.tsx with sticky media panel, crossfades, clickable progress ticks, spec cells and a delivery-data grid. Images: stage-protect/associate/support.webp, rootzone.webp.
Carrier & supporting combination cards open a detail dialog (client/src/components/site/SpecDialog.tsx): explanation, role, key points, status note, figure, prev/next and arrow-key navigation, Escape/backdrop close, body scroll lock.
