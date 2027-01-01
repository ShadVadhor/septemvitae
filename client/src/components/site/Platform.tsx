import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Note, Reveal, Section } from "./primitives";
import { SPECS, SpecDialog } from "./SpecDialog";

type Stage = {
  key: string;
  n: string;
  title: string;
  body: string;
  caption: string;
  img: string;
  alt: string;
  specs: [string, string][];
};

const STAGES: Stage[] = [
  {
    key: "protect",
    n: "01",
    title: "Protect",
    body: "The carrier matrix shields associated cells from ultraviolet light, desiccation and temperature shock during transport, dilution and the first hours in soil.",
    caption: "A translucent chitosan shell holds the microbial cells together before they ever reach the root.",
    img: "/assets/stage-protect.webp",
    alt: "Translucent chitosan nanocarrier enclosing bacterial cells",
    specs: [
      ["Carrier", "Chitosan–TPP"],
      ["Diameter", "150 ± 20 nm"],
    ],
  },
  {
    key: "associate",
    n: "02",
    title: "Associate",
    body: "Chitosan, a biodegradable cationic polysaccharide, is cross-linked with tripolyphosphate under controlled, low-shear ionic gelation at room temperature.",
    caption: "Ionic gelation is mild and aqueous — no high temperature, no organic solvents.",
    img: "/assets/stage-associate.webp",
    alt: "Chitosan polymer chains wrapping around bacterial cells",
    specs: [
      ["Process", "Ionic gelation"],
      ["Conditions", "≈ 25 ± 2 °C"],
    ],
  },
  {
    key: "release",
    n: "03",
    title: "Release",
    body: "The matrix moderates the release of associated actives into the root zone. Published in-vitro work reports a 30–60 day window; field release may differ.",
    caption: "Cells and actives are released gradually along the root surface in the rhizosphere.",
    img: "/assets/rootzone.webp",
    alt: "Macro view of a root tip with nanocarrier particles and released bacteria",
    specs: [
      ["Release", "30–60 days"],
      ["Basis", "Reported in vitro"],
    ],
  },
  {
    key: "support",
    n: "04",
    title: "Support",
    body: "Molybdenum, silicon and a defined growth-signalling ratio accompany the consortium to support nitrogen metabolism, structural strength and root development.",
    caption: "Molybdenum, silicon and plant-growth signalling reach the growing root tip.",
    img: "/assets/stage-support.webp",
    alt: "Plant root tip with root hairs and nutrient particles",
    specs: [
      ["Mo", "2 ppm"],
      ["Si", "150 ppm"],
      ["IAA : zeatin : GA", "2:1:2"],
    ],
  },
];



function StageMedia({
  index,
  className = "",
  onJump,
}: {
  index: number;
  className?: string;
  onJump?: (i: number) => void;
}) {
  const reduce = useReducedMotion();
  const stage = STAGES[index];
  return (
    <div className={`relative overflow-hidden bg-paper ${className}`}>
      {STAGES.map((s, i) => (
        <motion.img
          key={s.key}
          src={s.img}
          alt={i === index ? s.alt : ""}
          aria-hidden={i !== index}
          className="absolute inset-0 h-full w-full object-cover"
          initial={false}
          animate={{
            opacity: i === index ? 1 : 0,
            scale: i === index ? (reduce ? 1 : 1) : 1.06,
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          loading={i === 0 ? "eager" : "lazy"}
          width={1600}
          height={2000}
        />
      ))}
      {/* HUD */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1b29]/80 via-[#0e1b29]/25 to-transparent" />
      <div className="absolute left-5 top-5 flex items-center gap-3">
        <span className="flex h-8 items-center gap-2 bg-white/90 px-3 backdrop-blur">
          <span className="label-mono text-[0.55rem] text-steel">Stage</span>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={stage.n}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="tabular font-serif text-lg text-navy"
            >
              {stage.n}
            </motion.span>
          </AnimatePresence>
          <span className="label-mono text-[0.55rem] text-muted-ink">/ 04</span>
        </span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={stage.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <p className="label-mono text-[0.6rem] text-white/90">{stage.title}</p>
            <p className="mt-2 max-w-md font-serif text-xl leading-snug text-white [text-shadow:0_1px_12px_rgba(14,27,41,0.45)] sm:text-2xl">
              {stage.caption}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {stage.specs.map(([k, v]) => (
                <span
                  key={k}
                  className="inline-flex items-center gap-2 border border-white/30 bg-[#0e1b29]/40 px-2.5 py-1.5 text-[0.72rem] text-white backdrop-blur"
                >
                  <span className="label-mono text-[0.52rem] text-white/70">{k}</span>
                  <span className="tabular font-mono">{v}</span>
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      {/* Progress ticks */}
      <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-2 lg:flex">
        {STAGES.map((s, i) => (
          <button
            key={s.key}
            type="button"
            aria-label={`Go to stage ${s.n} ${s.title}`}
            onClick={() => onJump?.(i)}
            className="flex h-8 w-6 items-center justify-end"
          >
            <span
              className={`h-8 w-[3px] transition-colors duration-500 ${i <= index ? "bg-white" : "bg-white/30"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function Platform() {
  const [active, setActive] = useState(0);
  const [openSpec, setOpenSpec] = useState<number | null>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const jumpTo = (i: number) =>
    stepRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const i = Number((entry.target as HTMLElement).dataset.index);
            setActive(i);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    stepRefs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <Section
      id="platform"
      index="01"
      label="The delivery platform"
      title={
        <>
          A nanocarrier built to keep
          <br className="hidden md:block" /> living cells alive in the field.
        </>
      }
      intro={
        <p>
          Free microbial inoculants are exposed to ultraviolet light, desiccation, heat and soil
          predation long before they can colonise a root. In BM7, the consortium is associated with a
          chitosan–tripolyphosphate carrier formed by ionic gelation — a mild, aqueous process — that
          shields the cells, holds selected actives and moderates their release in the rhizosphere.
        </p>
      }
    >
      {/* Scroll-driven delivery sequence */}
      <div className="grid gap-0 lg:grid-cols-12 lg:gap-12">
        <div className="hidden lg:col-span-7 lg:block">
          <div className="sticky top-24">
            <StageMedia
              index={active}
              className="aspect-[4/5] max-h-[calc(100vh-140px)]"
              onJump={jumpTo}
            />
            <p className="label-mono mt-3 text-[0.6rem] leading-relaxed text-muted-ink">
              Fig. 2 — Delivery sequence, stages 01–04. Illustrative visualization; not microscopy or to
              scale.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ol className="border-t hairline-strong">
            {STAGES.map((s, i) => (
              <li
                key={s.key}
                ref={el => {
                  stepRefs.current[i] = el as HTMLDivElement | null;
                }}
                data-index={i}
                className="border-b hairline"
              >
                <div
                  className={`transition-opacity duration-500 lg:min-h-[62vh] lg:py-16 ${
                    active === i ? "opacity-100" : "opacity-100 lg:opacity-40"
                  }`}
                >
                  {/* Mobile media */}
                  <StageMedia index={i} className="aspect-[4/3] lg:hidden" />

                  <div className="px-1 pt-6 sm:px-0 lg:pt-0">
                    <div className="flex items-center gap-3">
                      <span
                        className={`label-mono transition-colors ${
                          active === i ? "text-steel" : "text-muted-ink"
                        }`}
                      >
                        Stage {s.n}
                      </span>
                      <span
                        className={`h-px flex-1 transition-colors duration-500 ${
                          active === i ? "bg-steel/60" : "bg-rule"
                        }`}
                      />
                    </div>
                    <h3 className="mt-4 font-serif text-4xl text-ink lg:text-5xl">{s.title}</h3>
                    <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-ink-soft lg:text-base">
                      {s.body}
                    </p>
                    <dl className="mt-6 hidden max-w-md grid-cols-2 gap-px border hairline bg-rule lg:grid">
                      {s.specs.map(([k, v], si) => (
                        <div
                          key={k}
                          className={`bg-white px-4 py-3 ${
                            si === s.specs.length - 1 && s.specs.length % 2 === 1 ? "col-span-2" : ""
                          }`}
                        >
                          <dt className="label-mono text-[0.55rem] text-muted-ink">{k}</dt>
                          <dd className="tabular mt-1 font-mono text-[0.8125rem] text-navy">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Delivery data grid */}
      <Reveal className="mt-20">
        <div className="flex flex-col justify-between gap-2 border-b hairline-strong pb-3 sm:flex-row sm:items-end">
          <h3 className="label-mono text-steel">Carrier & supporting combination</h3>
          <span className="label-mono text-[0.6rem] text-muted-ink">
            Standard BM7 formulation · select a card for details
          </span>
        </div>
        <div className="grid grid-cols-1 gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3">
          {SPECS.map((sp, i) => (
            <button
              key={sp.key}
              type="button"
              onClick={() => setOpenSpec(i)}
              aria-haspopup="dialog"
              className="group relative flex flex-col bg-white p-6 text-left transition-colors duration-300 hover:bg-paper focus-visible:bg-paper focus-visible:outline-none"
            >
              <div className="flex items-center justify-between">
                <span className="label-mono text-[0.58rem] text-muted-ink">{sp.label}</span>
                <span className="label-mono text-[0.55rem] text-steel">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="tabular mt-4 font-serif text-[1.75rem] leading-tight text-navy">{sp.value}</p>
              <div className="mt-auto flex items-end justify-between gap-4 pt-4">
                <p className="text-[0.78rem] text-muted-ink">{sp.short}</p>
                <span className="flex shrink-0 items-center gap-1.5 text-[0.7rem] text-steel">
                  <span className="label-mono text-[0.55rem]">Details</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-steel/40 transition-all duration-300 group-hover:border-steel group-hover:bg-steel group-hover:text-white">
                    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden>
                      <path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                  </span>
                </span>
              </div>
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-steel transition-all duration-500 group-hover:w-full" />
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-10">
        <Note title="Patent-described formulation architecture">
          The invention described in the supplied documentation integrates the consortium, carrier,
          cofactors and signalling components. The 2026 paper discloses patent filings; a granted patent
          number has not been verified. Whole microorganisms are not converted into nanoparticles.
        </Note>
      </div>

      <SpecDialog
        index={openSpec}
        onClose={() => setOpenSpec(null)}
        onNavigate={setOpenSpec}
      />
    </Section>
  );
}
