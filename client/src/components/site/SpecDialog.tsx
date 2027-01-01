import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";

export type Spec = {
  key: string;
  label: string;
  value: string;
  tagline: string;
  short: string;
  status: string;
  source: string;
  definition: string;
  role: string;
  points: [string, string][];
  caveat: string;
  figure: string;
};

export const SPECS: Spec[] = [
  {
    key: "carrier",
    label: "Carrier diameter",
    value: "150 ± 20 nm",
    tagline: "A sub-micron chitosan shell around the consortium",
    short: "Published mean, DLS [1]",
    status: "Published mean · development target",
    source: "Serroune & Kessler 2026 [1]; BM7 dossier [3]",
    definition:
      "The hydrodynamic diameter of the chitosan–tripolyphosphate nanocarrier, measured by dynamic light scattering (DLS). DLS reports the average size of the particles as they move in suspension, so the figure describes the carrier assembly, not the individual microbial cells.",
    role:
      "A defined particle-size window keeps the suspension stable and well dispersed, so that carriers can be diluted in the spray tank, pass through nozzles and reach the root zone without settling or aggregating. The dossier describes a development space of roughly 50–300 nm, with a preferred mean near 150 nm, a polydispersity index (PDI) below 0.3 and a positive surface charge.",
    points: [
      ["What it is", "Mean hydrodynamic diameter of the chitosan–TPP carrier in suspension."],
      ["Design window", "≈ 50–300 nm space · PDI < 0.3 · zeta potential ≥ +20 mV (targets)."],
      ["Scale", "About one two-hundredth of the width of a soil bacterium."],
    ],
    caveat:
      "Whole microorganisms are not converted into nanoparticles. The cells are associated with the carrier, which is roughly two orders of magnitude smaller than a cell. Size is verified batch by batch by DLS.",
    figure: "/assets/stage-protect.webp",
  },
  {
    key: "release",
    label: "Release window",
    value: "30–60 days",
    tagline: "Gradual release into the rhizosphere",
    short: "Reported in vitro [1]",
    status: "Reported in vitro · field may differ",
    source: "Serroune & Kessler 2026 [1]; BM7 dossier [3]",
    definition:
      "The period over which associated actives are released from the carrier matrix, as reported in published in-vitro laboratory release work. Rather than delivering the full dose at application, the matrix moderates release over time.",
    role:
      "Free inoculants and foliar actives can be washed, volatilised or degraded within days of application. A moderated release window extends the presence of cells and supporting actives around the root during crop establishment and active growth, which is the period when early root contact matters most.",
    points: [
      ["Mechanism", "Diffusion and gradual breakdown of the biodegradable chitosan matrix."],
      ["Match to crop", "A window of weeks aligns with early root development."],
      ["Field drivers", "Soil moisture, temperature, pH and native microbial activity."],
    ],
    caveat:
      "The 30–60 day figure comes from in-vitro studies. Actual release in soil will vary with moisture, temperature and soil biology, and is not presented as a guaranteed behaviour.",
    figure: "/assets/rootzone.webp",
  },
  {
    key: "mo",
    label: "Molybdenum",
    value: "2 ppm",
    tagline: "The cofactor that makes nitrogen fixation possible",
    short: "Nitrogenase cofactor [3]",
    status: "General-formula starting point",
    source: "BM7 composition sheet [3]",
    definition:
      "Molybdenum (Mo) is a trace metal supplied in the formulation at about 2 ppm. It is an essential cofactor of nitrogenase, the enzyme that converts atmospheric nitrogen (N₂) into ammonia inside nitrogen-fixing bacteria.",
    role:
      "Several members of the BM7 consortium, including Azotobacter chroococcum, Azospirillum brasilense, Rhizobium and Pseudomonas, depend on molybdenum for nitrogen fixation. Mo-deficient soils can limit this activity even when the bacteria themselves are present and viable. Including Mo alongside the cells supports the nitrogen-fixing function they are selected for.",
    points: [
      ["Enzyme", "Nitrogenase (Fe–Mo cofactor)."],
      ["Supporting strains", "Azotobacter, Azospirillum, Rhizobium."],
      ["Field context", "Mo is commonly deficient in acidic and sandy soils."],
    ],
    caveat:
      "2 ppm is the general-formula starting point. The oil-palm (Palmae) development branch uses a higher 5 ppm target and is treated as a separate programme.",
    figure: "/assets/stage-support.webp",
  },
  {
    key: "si",
    label: "Silicon",
    value: "150 ppm",
    tagline: "Structural strength and stress-response support",
    short: "Structural & stress-response support [3]",
    status: "General-formula starting point",
    source: "BM7 composition sheet [3]",
    definition:
      "Silicon (Si) is supplied at about 150 ppm. Plants take up soluble silicon and deposit it in the walls of epidermal cells, root tissue and leaves as a mineral layer (phytoliths).",
    role:
      "This deposition stiffens tissues, improving lodging resistance and standing ability, and forms a physical barrier to pests and pathogens. Silicon is also associated with improved tolerance to drought, heat, salinity and mineral stress, and it complements the biological action of the consortium in the plant's defence response.",
    points: [
      ["Form", "Deposited as silica in cell walls and root surfaces."],
      ["Benefits studied", "Lodging resistance, pest and disease defence, abiotic stress tolerance."],
      ["Use in practice", "Well established in rice, sugarcane and many vegetable crops."],
    ],
    caveat:
      "150 ppm is the general-formula starting point. The oil-palm (Palmae) branch specifies 350 ppm and is kept separate. The exact chemical form of silicon is defined per study.",
    figure: "/assets/stage-support.webp",
  },
  {
    key: "hormones",
    label: "Growth signalling",
    value: "2:1:2",
    tagline: "A balanced plant-growth-regulator ratio",
    short: "IAA : zeatin : gibberellin [1, 3]",
    status: "Recurring ratio · provisional design point",
    source: "Serroune & Kessler 2026 [1]; BM7 dossier [3]",
    definition:
      "The ratio of three plant hormones in the formulation: indole-3-acetic acid (IAA), zeatin and gibberellic acid (GA). Each is supplied in a proportion of 2 : 1 : 2.",
    role:
      "The three hormone classes act on different parts of plant development. IAA is the main auxin and drives root initiation and elongation. Zeatin is a cytokinin that promotes cell division, shoot development and delays leaf senescence. Gibberellins drive cell expansion and stem elongation. Together, in a defined ratio, they provide early rooting and establishment support alongside the consortium's own signalling.",
    points: [
      ["IAA · auxin", "Root initiation and lateral root formation."],
      ["Zeatin · cytokinin", "Cell division, shoot vigour, delayed senescence."],
      ["GA · gibberellin", "Cell expansion and rapid early growth."],
    ],
    caveat:
      "2:1:2 is the recurring ratio in the dossier; the total hormone package is around 30 ppm. Exact chemical identities and tolerances are a provisional design point to be confirmed per batch by assay.",
    figure: "/assets/stage-protect.webp",
  },
  {
    key: "support",
    label: "Supporting ingredients",
    value: "Seaweed · amino acids",
    tagline: "Biostimulant ingredients that support rooting",
    short: "Formulation components [3]",
    status: "Supporting formulation components",
    source: "BM7 composition sheet [3]",
    definition:
      "Two supporting biostimulant ingredients accompany the carrier and consortium: a seaweed-derived extract and a preparation of amino acids.",
    role:
      "Seaweed extracts supply polysaccharides, betaines, oligosaccharides and trace minerals associated with root stimulation, chlorophyll and tolerance to stress. Amino acids serve as a readily available nitrogen source and as chelating agents for microelements, and are linked with improved root and shoot development. Both ingredients are long used in plant biostimulant practice and complement the microbial and nano-carrier system.",
    points: [
      ["Seaweed extract", "Polysaccharides, betaines, oligosaccharides, minerals."],
      ["Amino acids", "Readily available N source; chelation of microelements."],
      ["Role", "Supporting biostimulant ingredients, not a substitute for the consortium."],
    ],
    caveat:
      "Supporting ingredients are described as formulation components in the supplied dossier. Their exact dose and specification are defined in the batch specification.",
    figure: "/assets/stage-associate.webp",
  },
];

function Chevron({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 16 16" className={`h-4 w-4 ${dir === "prev" ? "rotate-180" : ""}`} aria-hidden>
      <path d="M5 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function SpecDialog({
  index,
  onClose,
  onNavigate,
}: {
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const open = index !== null;
  const spec = open ? SPECS[index] : null;

  const go = useCallback(
    (d: number) => {
      if (index === null) return;
      onNavigate((index + d + SPECS.length) % SPECS.length);
    },
    [index, onNavigate],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose, go]);

  return (
    <AnimatePresence>
      {open && spec && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="absolute inset-0 bg-[#0e1b29]/45 backdrop-blur-[3px]"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            key={spec.key}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="spec-dialog-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.99 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border hairline bg-white shadow-[0_40px_120px_-30px_rgba(14,27,41,0.45)] outline-none"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b hairline px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="label-mono text-steel">
                  {String(index! + 1).padStart(2, "0")}
                </span>
                <span className="label-mono text-muted-ink">/ 06 · BM7 formulation</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close details"
                className="flex h-9 w-9 items-center justify-center border hairline text-ink transition-colors hover:border-navy hover:bg-navy hover:text-white"
              >
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
            </div>

            <div className="grid flex-1 overflow-y-auto lg:grid-cols-[1fr_1.35fr]">
              {/* Figure side */}
              <div className="relative hidden h-[min(72vh,640px)] bg-paper lg:sticky lg:top-0 lg:block">
                <motion.img
                  key={spec.figure}
                  src={spec.figure}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e1b29]/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <p className="label-mono text-[0.6rem] text-white/80">Figure · illustrative</p>
                  <p className="mt-2 font-serif text-[1.6rem] leading-snug text-white [text-shadow:0_1px_12px_rgba(14,27,41,0.45)]">{spec.tagline}</p>
                </div>
              </div>

              {/* Content side */}
              <div className="p-6 sm:p-9">
                <motion.div
                  key={spec.key + "-c"}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="label-mono text-muted-ink">{spec.label}</p>
                  <h3 id="spec-dialog-title" className="tabular mt-2 font-serif text-4xl text-navy sm:text-5xl">
                    {spec.value}
                  </h3>
                  <p className="mt-2 text-sm text-muted-ink lg:hidden">{spec.tagline}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 border border-steel/30 bg-steel/5 px-2.5 py-1 text-[0.7rem] text-steel">
                      <span className="h-1.5 w-1.5 rounded-full bg-steel" />
                      {spec.status}
                    </span>
                    <span className="label-mono inline-flex items-center px-1 text-[0.55rem] text-muted-ink">
                      {spec.source}
                    </span>
                  </div>

                  <p className="mt-6 text-[0.9375rem] leading-relaxed text-ink-soft">{spec.definition}</p>

                  <div className="mt-7">
                    <p className="label-mono text-steel">Why it is in BM7</p>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{spec.role}</p>
                  </div>

                  <dl className="mt-7 border-t hairline-strong">
                    {spec.points.map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b hairline py-3">
                        <dt className="label-mono pt-0.5 text-[0.55rem] text-muted-ink">{k}</dt>
                        <dd className="text-[0.8125rem] leading-relaxed text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 border-l-2 border-steel/40 bg-paper px-4 py-3 text-[0.8125rem] leading-relaxed text-muted-ink">
                    <span className="label-mono mr-2 text-[0.55rem] text-steel">Note</span>
                    {spec.caveat}
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Footer navigation */}
            <div className="flex items-center justify-between border-t hairline px-6 py-3 sm:px-8">
              <button
                type="button"
                onClick={() => go(-1)}
                className="inline-flex items-center gap-2 text-[0.8rem] text-ink-soft transition-colors hover:text-navy"
              >
                <Chevron dir="prev" />
                {SPECS[(index! - 1 + SPECS.length) % SPECS.length].label}
              </button>
              <div className="hidden items-center gap-1.5 sm:flex">
                {SPECS.map((s, i) => (
                  <button
                    key={s.key}
                    type="button"
                    aria-label={s.label}
                    onClick={() => onNavigate(i)}
                    className={`h-[3px] transition-all duration-300 ${
                      i === index ? "w-6 bg-navy" : "w-3 bg-rule hover:bg-steel/50"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                className="inline-flex items-center gap-2 text-[0.8rem] text-ink-soft transition-colors hover:text-navy"
              >
                {SPECS[(index! + 1) % SPECS.length].label}
                <Chevron dir="next" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
