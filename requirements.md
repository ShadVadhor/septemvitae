# Septem Vitae BM7 — Requirements

## Goal
Replace the current site (https://www.septem-vitae.com) with a fully white, laboratory-grade marketing website for Septem Vitae BM7, the nano-encapsulated seven-strain plant biostimulant developed by ADL USA (Aiden Digital Labs USA LLC) with Nanogeios Laboratory USA. The site must feel professional and scientific — like a life-sciences laboratory company — rather than agricultural-startup.

## Audience
Growers, agronomists, distributors, universities and research partners in the USA, Southeast Asia and rest of world.

## Content source of truth
- Septem-Vitae_BM7_Product-Brochure.pdf (October 2026) — primary copy, figures, references.
- BiostimulantBiogenic.pdf — formulation, viable count, pH, nutrient profile, application.
- Compressed-Septem_Vitae_Expanded_Guide.pdf — formulation branches (general / Palmae BM8), species roles, cautions.
- SP-SV_P2c.pdf — Laos 2024 study (banana +33.3 %, cassava +42.5 %).
- Septem-Vitae_PtD.pdf — patent-description disclosure of the formulation architecture.

Evidence must stay labelled: results are author-reported formulation-research outcomes, not independently replicated BM7 commercial guarantees; patent is patent-described, not a verified grant; field release may differ from in-vitro 30–60 days.

## Functional requirements
1. Sticky top navigation with anchor links and "Request a sample" CTA.
2. Cinematic full-height hero (min 100svh minus header): looping 16 s background video of the chitosan nanocarrier (ping-pong loop, poster fallback), product bottle in the foreground with pointer + scroll parallax, staggered headline reveal, live timecode meta line, film grain, chapter rail linking to sections, and a figure strip (7 strains, ≈150 nm, 30–60 days, ≥10⁹ CFU/mL). CTAs to sample form and platform. Reduced-motion users see static poster and no animation.
3. Innovation section: how the chitosan (chitosan–TPP ionic gelation) nanocarrier works (protect → deliver → release → root-zone activity), carrier data (150 ± 20 nm; 30–60 days reported in vitro), supporting cofactors (Mo 2 ppm, Si 150 ppm, IAA:zeatin:GA 2:1:2, seaweed extract, amino acids).
4. Consortium: table of the seven microorganisms with function and development rationale.
5. Performance: Kansas 2026 chart (+14 % wheat, +22 % soybean, +31 % corn), KPIs (+28 % NUE, −25 % mineral fertilizer, −52 % nitrate leaching, phosphate −47 %), Laos 2024 tropical benchmark (+33.3 % banana, +42.5 % cassava), evidence scope note.
6. Range: BM7 Global, BM8 Oil palm, BM6 Grains — comparison table.
7. Quality & specifications: ≥10⁹ CFU/mL, pH 6.5–7.5, brown liquid, fermentation odour, storage, handling, QC (plate counts, particle sizing, mineral analysis, chromatography), and Mix / Place / Measure application protocol with research reference rates.
8. Sample request form: name, organisation, email, phone (optional), country, crop, farm area, message; stored in the database via tRPC; success confirmation. Honeypot anti-spam.
9. Research references with DOIs; developer & laboratory information; contact (contact@aiden.ventures, septemvitae.apac@gmail.com); footer.

## Non-functional
- Pure white background throughout; no dark sections; restrained steel-blue accent.
- Responsive (mobile → desktop), accessible contrast, keyboard focus states.
- Lightweight: supplied images converted to WebP.

## Out of scope
Online payments, user accounts, admin dashboard (requests are stored in DB and can be viewed there).
