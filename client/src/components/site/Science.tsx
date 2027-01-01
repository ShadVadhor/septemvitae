import { Note, Reveal, Section } from "./primitives";

const STEPS = [
  {
    n: "i",
    title: "Protect",
    body: "The carrier matrix shields associated cells from UV exposure, desiccation and temperature shock during transport, dilution and the early period in soil.",
  },
  {
    n: "ii",
    title: "Associate",
    body: "Chitosan, a biodegradable cationic polysaccharide, is cross-linked with tripolyphosphate under controlled, low-shear ionic gelation at room temperature.",
  },
  {
    n: "iii",
    title: "Release",
    body: "The matrix moderates the release of associated actives into the root zone. Published in-vitro work reports a 30–60 day window; field release may differ.",
  },
  {
    n: "iv",
    title: "Support",
    body: "Molybdenum, silicon and a defined growth-signalling ratio accompany the consortium to support nitrogen metabolism, structural strength and root development.",
  },
];

const SPECS: [string, string, string][] = [
  ["Carrier diameter", "150 ± 20 nm", "Published mean, DLS [1]"],
  ["Release window", "30–60 days", "Reported in vitro [1]"],
  ["Molybdenum", "2 ppm", "Nitrogenase cofactor [3]"],
  ["Silicon", "150 ppm", "Structural & stress-response support [3]"],
  ["Growth signalling", "IAA : zeatin : gibberellin · 2:1:2", "Specified ratio [1, 3]"],
  ["Supporting ingredients", "Seaweed-derived components · amino acids", "Formulation [3]"],
];

export function Platform() {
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
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <figure>
            <div className="overflow-hidden bg-paper">
              <img
                src="/assets/rootzone.webp"
                alt="Macro view of a plant root tip with nanocarrier particles and released bacteria"
                className="aspect-[4/5] w-full object-cover lg:aspect-auto lg:h-[560px]"
                loading="lazy"
                width={1600}
                height={2000}
              />
            </div>
            <figcaption className="label-mono mt-3 text-[0.6rem] leading-relaxed text-muted-ink">
              Fig. 2 — Root-zone delivery concept. Illustrative visualization; not microscopy or to scale.
            </figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-7">
          <ol className="border-t hairline-strong">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <li className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b hairline py-6">
                  <span className="label-mono pt-2.5 text-steel">{s.n}</span>
                  <div>
                    <h3 className="font-serif text-2xl text-ink">{s.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{s.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>

      {/* Carrier specification table */}
      <Reveal className="mt-16">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h3 className="label-mono text-steel">Carrier & supporting combination</h3>
          <span className="label-mono text-[0.6rem] text-muted-ink">Standard BM7 formulation</span>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="border-y hairline-strong">
                <th className="label-mono py-3 pr-6 font-normal text-muted-ink">Parameter</th>
                <th className="label-mono py-3 pr-6 font-normal text-muted-ink">Specification</th>
                <th className="label-mono py-3 font-normal text-muted-ink">Basis</th>
              </tr>
            </thead>
            <tbody>
              {SPECS.map(([p, s, b]) => (
                <tr key={p} className="border-b hairline transition-colors hover:bg-paper">
                  <td className="py-4 pr-6 text-sm font-medium text-ink">{p}</td>
                  <td className="tabular py-4 pr-6 font-mono text-[0.8125rem] text-navy">{s}</td>
                  <td className="py-4 text-[0.8125rem] text-muted-ink">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
            <p className="label-mono mt-2 text-[0.55rem] text-muted-ink md:hidden">Scroll to view full table →</p>
          
      </Reveal>

      <div className="mt-8">
        <Note title="Patent-described formulation architecture">
          The invention described in the supplied documentation integrates the consortium, carrier,
          cofactors and signalling components. The 2026 paper discloses patent filings; a granted patent
          number has not been verified. Whole microorganisms are not converted into nanoparticles.
        </Note>
      </div>
    </Section>
  );
}

const STRAINS: { name: string; role: string; rationale: string; category: string }[] = [
  {
    name: "Lactobacillus plantarum",
    role: "Organic-acid metabolism and nutrient mobilisation",
    rationale: "Lowers local pH in the rhizosphere and conditions the soil matrix.",
    category: "Lactic-acid bacterium",
  },
  {
    name: "Saccharomyces cerevisiae",
    role: "Organic-matter metabolism and bioactive compounds",
    rationale: "Contributes vitamins and growth factors; improves organic-matter turnover.",
    category: "Yeast",
  },
  {
    name: "Rhodopseudomonas palustris",
    role: "Versatile metabolism and nitrogen-fixing potential",
    rationale: "Dual metabolic pathways; degrades complex carbon compounds.",
    category: "Phototrophic bacterium",
  },
  {
    name: "Pseudomonas putida",
    role: "Phosphorus mobilisation and root-associated activity",
    rationale: "Solubilises phosphate and produces siderophores that improve iron access.",
    category: "Root-associated bacterium",
  },
  {
    name: "Bacillus subtilis",
    role: "Enzyme activity and rhizosphere support",
    rationale: "Secretes enzymes and lipopeptides; stress-tolerant, spore-forming.",
    category: "Endospore-forming bacterium",
  },
  {
    name: "Azotobacter chroococcum",
    role: "Free-living biological nitrogen fixation",
    rationale: "Fixes atmospheric nitrogen independently of root association.",
    category: "Free-living diazotroph",
  },
  {
    name: "Azospirillum brasilense",
    role: "Root-associated nitrogen fixation and auxin signalling",
    rationale: "Associative N-fixation and auxin production stimulate root growth.",
    category: "Associative diazotroph",
  },
];

export function Consortium() {
  return (
    <Section
      id="consortium"
      index="02"
      label="The consortium"
      title={
        <>
          Seven microorganisms.
          <br className="hidden md:block" /> One coordinated formula.
        </>
      }
      intro={
        <p>
          The standard BM7 formulation combines a defined microbial consortium with nano-chitosan,
          targeted cofactors and supporting bioactive components. Each strain is cultivated separately
          under its own growth conditions and assembled at low shear. Activity in the field depends on
          strain identity, viability and soil conditions.
        </p>
      }
    >
      <div className="min-w-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] table-fixed border-collapse text-left">
            <thead>
              <tr className="border-y hairline-strong">
                <th className="label-mono w-12 py-3 font-normal text-muted-ink">No.</th>
                <th className="label-mono w-[32%] py-3 pr-5 font-normal text-muted-ink">Microorganism</th>
                <th className="label-mono w-[32%] py-3 pr-5 font-normal text-muted-ink">Functional role</th>
                <th className="label-mono py-3 font-normal text-muted-ink">Development rationale</th>
              </tr>
            </thead>
            <tbody>
              {STRAINS.map((s, i) => (
                <tr key={s.name} className="border-b hairline align-top transition-colors hover:bg-paper">
                  <td className="label-mono py-5 text-steel">{String(i + 1).padStart(2, "0")}</td>
                  <td className="py-5 pr-5">
                    <span className="font-serif text-[1.05rem] italic text-ink">{s.name}</span>
                    <span className="mt-1 block text-[0.7rem] text-muted-ink">{s.category}</span>
                  </td>
                  <td className="py-5 pr-5 text-sm leading-relaxed text-ink">{s.role}</td>
                  <td className="py-5 text-[0.8125rem] leading-relaxed text-muted-ink">{s.rationale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="label-mono mt-2 text-[0.55rem] text-muted-ink md:hidden">Scroll to view full table →</p>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <figure>
            <div className="overflow-hidden bg-paper">
              <img
                src="/assets/nanocarrier.webp"
                alt="Conceptual illustration of the chitosan nanocarrier associating with microbial cells"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
                width={800}
                height={500}
              />
            </div>
            <figcaption className="label-mono mt-3 text-[0.6rem] leading-relaxed text-muted-ink">
              Fig. 3 — Conceptual carrier artwork; not microscopy or to scale.
            </figcaption>
          </figure>
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.05}>
          <p className="font-serif text-2xl leading-snug text-ink">
            A consortium of bacteria, a yeast, a phototroph and two diazotrophs differs in growth
            kinetics, oxygen requirements and counting methods.
          </p>
          <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-ink-soft">
            Quality release therefore reports the identity and recoverable viability of each member,
            not a single pooled number. The nanocarrier is designed to protect associated cells and
            moderate the release of actives into the rhizosphere.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
