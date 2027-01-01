import { Note, Reveal, Section } from "./primitives";

const YIELD = [
  { crop: "Winter wheat", soil: "Mollisol", value: 14 },
  { crop: "Soybean", soil: "Alfisol", value: 22 },
  { crop: "Corn*", soil: "Entisol", value: 31 },
];

const KPIS = [
  { value: "+28%", label: "Nitrogen-use efficiency", note: "Reported for wheat [1]" },
  {
    value: "−25%",
    label: "Mineral fertilizer",
    note: "Reduced-input treatment without yield loss [1]",
  },
  {
    value: "−52%",
    label: "Nitrate leaching",
    note: "Sandy soil; phosphate loss −47% [1]",
  },
];

const SOILS = [
  ["Mollisol", "High-fertility wheat soil: nutrient-use efficiency and partial input substitution."],
  ["Alfisol", "Acidity-prone soybean soil: root function and nutrient availability."],
  ["Entisol", "Sandy, water-limited corn soil: moisture and nutrient retention."],
];

export default function Evidence() {
  const max = 40;
  return (
    <Section
      id="evidence"
      index="03"
      label="Published research"
      title="Field performance, with context."
      intro={
        <p>
          Published research on the underlying seven-strain nanocarrier formulation reports
          crop-specific responses across contrasting soils. The value lies in matching the technology
          to the limiting factor.
        </p>
      }
    >
      <Reveal>
        <figure className="-mx-5 sm:-mx-8 lg:-mx-0">
          <img
            src="/assets/field.webp"
            alt="Row-crop field in morning mist"
            className="aspect-[21/8] w-full object-cover"
            loading="lazy"
            width={2688}
            height={1152}
          />
          <figcaption className="label-mono mt-3 px-5 text-[0.6rem] text-muted-ink sm:px-8 lg:px-0">
            Editorial agriculture artwork; not a photograph of a trial site.
          </figcaption>
        </figure>
      </Reveal>

      <div className="mt-16 grid gap-14 lg:grid-cols-12">
        {/* Kansas chart */}
        <Reveal className="lg:col-span-7">
          <h3 className="label-mono text-steel">Kansas · 12-month integrated study · 2026 [1]</h3>
          <div className="mt-6 border-t hairline-strong pt-8">
            {YIELD.map(row => (
              <div key={row.crop} className="mb-7 last:mb-0">
                <div className="mb-2 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-ink">
                    <span className="font-medium">{row.crop}</span>
                    <span className="text-muted-ink"> · {row.soil}</span>
                  </span>
                  <span className="tabular font-serif text-2xl text-navy">+{row.value}%</span>
                </div>
                <div className="h-[10px] w-full bg-[#F1F3F3]">
                  <div
                    className="h-full bg-navy"
                    style={{ width: `${(row.value / max) * 100}%` }}
                    role="img"
                    aria-label={`${row.crop}: plus ${row.value} percent yield increase`}
                  />
                </div>
              </div>
            ))}
            <div className="mt-4 flex justify-between border-t hairline pt-2">
              {[0, 10, 20, 30, 40].map(t => (
                <span key={t} className="label-mono text-[0.6rem] text-muted-ink">
                  {t}%
                </span>
              ))}
            </div>
            <p className="label-mono mt-3 text-[0.6rem] text-muted-ink">
              Yield increase vs standard fertilizer control
            </p>
          </div>
          <p className="mt-6 text-[0.8125rem] leading-relaxed text-muted-ink">
            Author-reported yield gains: full fertilizer + 15 L/ha formulation (T3) vs standard
            fertilizer alone (T1). Randomized complete blocks, four replicates per site. *Corn received
            70% evapotranspiration replacement. [1]
          </p>

          <dl className="mt-8 grid gap-px border hairline bg-rule sm:grid-cols-3">
            {SOILS.map(([soil, desc]) => (
              <div key={soil} className="bg-white p-4">
                <dt className="label-mono text-steel">{soil}</dt>
                <dd className="mt-2 text-[0.78rem] leading-relaxed text-ink-soft">{desc}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="lg:col-span-5">
          {/* KPIs */}
          <Reveal>
            <dl className="border-t hairline-strong">
              {KPIS.map(k => (
                <div
                  key={k.label}
                  className="flex items-start justify-between gap-6 border-b hairline py-5"
                >
                  <div>
                    <dt className="text-sm font-medium text-ink">{k.label}</dt>
                    <dd className="mt-1 text-[0.8125rem] text-muted-ink">{k.note}</dd>
                  </div>
                  <span className="tabular font-serif text-3xl text-ink">{k.value}</span>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Laos benchmark */}
          <Reveal delay={0.05} className="mt-10">
            <h3 className="label-mono text-steel">Tropical benchmark · Laos · 2024 [2]</h3>
            <div className="mt-4 grid grid-cols-2 border-y hairline-strong">
              <div className="border-r hairline py-6 pr-6">
                <span className="tabular font-serif text-4xl text-navy">+33.3%</span>
                <p className="mt-2 text-sm text-ink">Banana crop response</p>
              </div>
              <div className="py-6 pl-6">
                <span className="tabular font-serif text-4xl text-navy">+42.5%</span>
                <p className="mt-2 text-sm text-ink">Cassava root yield</p>
              </div>
            </div>
            <p className="mt-4 text-[0.8125rem] leading-relaxed text-muted-ink">
              Author-reported responses for a similar seven-strain nano-chitosan formulation in Vang
              Vieng karst agroforestry, Laos. Beneficial microbial populations increased by up to 916%
              at one site; economic benefit ratios were reported at 1:2.8–1:3.2. [2]
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-14">
        <Note title="Evidence scope">
          Neither paper identifies a branded Septem Vitae BM7 commercial batch. These are
          formulation-research outcomes, not independently replicated BM7 product guarantees. The 2026
          study was ADL-funded; local and commercial-scale validation remains necessary. Results vary
          with crop, soil, climate and protocol.
        </Note>
      </div>
    </Section>
  );
}
