import { Note, Reveal, Section } from "./primitives";

const RANGE = [
  {
    code: "BM7",
    name: "Global agriculture",
    crops: "Field crops, vegetables, fruit and perennials",
    emphasis: "Standard seven-member consortium with nano-chitosan carrier, Mo 2 ppm, Si 150 ppm",
    status: "Commercial reference formulation",
    featured: true,
  },
  {
    code: "BM8",
    name: "Oil palm",
    crops: "Oil-palm estates, acidic tropical soils",
    emphasis: "Higher P, K, Si 350 ppm, B 150 ppm, Zn 300 ppm, Cu 150 ppm, Mo 5 ppm",
    status: "Palm-specific development branch",
    featured: false,
  },
  {
    code: "BM6",
    name: "Grains & cereals",
    crops: "Wheat, rice, corn and other cereals",
    emphasis: "Cereal-system formulation; company-associated 2026 winter-wheat study",
    status: "Cereal programme",
    featured: false,
  },
];

const SPECS: [string, string][] = [
  ["Total viable count", "≥ 1 × 10⁹ CFU/mL (standard-product target)"],
  ["pH", "6.5 – 7.5"],
  ["Appearance", "Brown liquid concentrate"],
  ["Odour", "Fermentation"],
  ["Packaging", "UV-protective HDPE"],
  ["Stability", "12 months at 4–40 °C (published testing)"],
  ["Storage", "Keep sealed, protect from sunlight, avoid freezing"],
];

const QC = [
  "Plate counts and per-strain viability",
  "Particle sizing (DLS / PDI)",
  "Mineral analysis (ICP-OES / ICP-MS)",
  "Chromatography for growth regulators",
  "Batch release against specification",
];

const PROTOCOL = [
  {
    n: "01",
    title: "Mix",
    body: "Reference dilution: 100 mL in 5–10 L of clean water (≈1:50–1:100). Follow the commercial label and crop guidance. Check tank-mix compatibility before combining with other inputs.",
  },
  {
    n: "02",
    title: "Place",
    body: "Direct the diluted solution to the root zone (drench or drip) or use foliar application where specified. Apply early morning or late afternoon.",
  },
  {
    n: "03",
    title: "Measure",
    body: "Compare treated and untreated strips. Record nutrition inputs, crop vigour, root development, irrigation and harvest yield.",
  },
];

export function Range() {
  return (
    <Section
      id="range"
      index="04"
      label="Product range"
      title="One platform. Crop-specific versions."
      intro={
        <p>
          The seven-member consortium and chitosan carrier are the common architecture. Formulation
          branches adjust mineral emphasis to the soil chemistry a crop system actually faces.
        </p>
      }
    >
      <Reveal className="min-w-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-y hairline-strong">
                <th className="label-mono w-40 py-3 pr-6 font-normal text-muted-ink">Version</th>
                <th className="label-mono py-3 pr-6 font-normal text-muted-ink">Target crops</th>
                <th className="label-mono py-3 pr-6 font-normal text-muted-ink">Formulation emphasis</th>
                <th className="label-mono py-3 font-normal text-muted-ink">Status</th>
              </tr>
            </thead>
            <tbody>
              {RANGE.map(r => (
                <tr
                  key={r.code}
                  className={`border-b hairline align-top ${r.featured ? "bg-paper" : ""}`}
                >
                  <td className="py-6 pr-6">
                    <span className="font-serif text-3xl text-navy">{r.code}</span>
                    <span className="mt-1 block text-[0.8125rem] font-medium text-ink">{r.name}</span>
                    {r.featured && (
                      <span className="label-mono mt-2 inline-block border border-steel/40 px-2 py-0.5 text-[0.55rem] text-steel">
                        Featured
                      </span>
                    )}
                  </td>
                  <td className="py-6 pr-6 text-sm text-ink-soft">{r.crops}</td>
                  <td className="py-6 pr-6 text-[0.8125rem] leading-relaxed text-ink-soft">
                    {r.emphasis}
                  </td>
                  <td className="py-6 text-[0.8125rem] leading-relaxed text-muted-ink">{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
            <p className="label-mono mt-2 text-[0.55rem] text-muted-ink md:hidden">Scroll to view full table →</p>
          
      </Reveal>
      <p className="mt-5 text-[0.8125rem] leading-relaxed text-muted-ink">
        Each formulation branch is developed as a separate programme: compatibility, phytotoxicity,
        nutrient balance and stability must be verified independently before a version is released.
      </p>
    </Section>
  );
}

export function Quality() {
  return (
    <Section
      id="quality"
      index="05"
      label="Quality & application"
      title="Specification before promise."
      intro={
        <p>
          BM7 is supplied as a brown liquid concentrate. Every batch is released against a defined
          specification; a successful programme pairs correct handling with a crop-specific plan and a
          clear baseline for measuring response.
        </p>
      }
    >
      <Reveal>
        <figure className="-mx-5 sm:-mx-8 lg:-mx-0">
          <img
            src="/assets/lab.webp"
            alt="Quality-control laboratory with sample bottles, pipettes, HPLC instrument and plate counts"
            className="aspect-[21/9] w-full object-cover"
            loading="lazy"
            width={1800}
            height={1013}
          />
          <figcaption className="label-mono mt-3 px-5 text-[0.6rem] text-muted-ink sm:px-8 lg:px-0">
            Formulation and analytical work: Nanogeios Laboratory USA.
          </figcaption>
        </figure>
      </Reveal>

      <div className="mt-16 grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <h3 className="label-mono text-steel">Standard-product specification</h3>
          <dl className="mt-4 border-t hairline-strong">
            {SPECS.map(([k, v]) => (
              <div
                key={k}
                className="grid grid-cols-[9rem_1fr] gap-4 border-b hairline py-4 sm:grid-cols-[12rem_1fr]"
              >
                <dt className="text-sm font-medium text-ink">{k}</dt>
                <dd className="font-mono text-[0.8125rem] leading-relaxed text-navy">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[0.8125rem] leading-relaxed text-muted-ink">
            Specifications are supplier-stated. Ask for the batch certificate of analysis, strain
            identification and the current commercial specification. Published stability testing does
            not establish a 24-month commercial shelf life.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={0.05}>
          <h3 className="label-mono text-steel">Analytical controls</h3>
          <ul className="mt-4 border-t hairline-strong">
            {QC.map((q, i) => (
              <li key={q} className="flex gap-4 border-b hairline py-4 text-sm text-ink">
                <span className="label-mono text-steel">{String(i + 1).padStart(2, "0")}</span>
                {q}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Note title="Handle a living formulation">
              Keep sealed, protect from direct sunlight and avoid freezing. Follow the label's storage
              temperature and expiry date. Confirm tank-mix compatibility before mixing with other inputs.
            </Note>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-16">
        <div className="flex items-end justify-between gap-4">
          <h3 className="label-mono text-steel">Application protocol</h3>
          <span className="label-mono text-[0.6rem] text-muted-ink">Reference programme</span>
        </div>
        <div className="mt-4 grid gap-px border hairline bg-rule md:grid-cols-3">
          {PROTOCOL.map(p => (
            <div key={p.n} className="bg-white p-7">
              <span className="label-mono text-steel">{p.n}</span>
              <h4 className="mt-3 font-serif text-2xl text-ink">{p.title}</h4>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-10">
        <div className="grid gap-6 border hairline p-6 md:grid-cols-2 md:p-8">
          <div>
            <p className="label-mono text-steel">Research reference rates</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Annual crops: <span className="font-mono text-navy">8–15 L/ha</span> every 10–15 days.
              Perennial crops: <span className="font-mono text-navy">20–25 L/ha</span> at approximately
              four-week intervals.
            </p>
          </div>
          <p className="self-end text-[0.8125rem] leading-relaxed text-muted-ink">
            These are published programme rates, not a commercial label. Confirm the approved
            per-application rate and seasonal total with the supplier. [1]
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
