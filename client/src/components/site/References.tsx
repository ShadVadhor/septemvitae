import { Section } from "./primitives";
import { Wordmark } from "./SiteHeader";

const REFS = [
  {
    id: "1",
    text: "Serroune & Kessler (2026). International Journal of Biological Studies 6(1), 48–69. Published 8 September 2026. Kansas 12-month integrated field study of the seven-strain nanocarrier formulation.",
    href: "https://doi.org/10.47941/ijbs.3964",
    doi: "doi:10.47941/ijbs.3964",
  },
  {
    id: "2",
    text: "Serroune & Inthasak (2024). Impact of nano-enabled multi-strain biofertilizer on crop productivity and soil health in karst agroforestry systems of Vang Vieng, Laos PDR. International Journal of Science and Research Archive 13(2), 4026–4083.",
    href: "https://doi.org/10.30574/ijsra.2024.13.2.2651",
    doi: "doi:10.30574/ijsra.2024.13.2.2651",
  },
  {
    id: "3",
    text: "Supplied BM7 composition sheet, Septem Vitae corporate presentation and formulation / patent documentation. Specifications are supplier-stated, not independently certified. Brochure: October 2026.",
    href: null,
    doi: null,
  },
];

const ORGS = [
  {
    name: "AIDEN Digital Labs USA LLC",
    role: "Product owner",
    detail: "Corporate, IP-holding and funding entity. 5830 E 2nd St, Suite 8, Casper, WY 82609, United States.",
  },
  {
    name: "Nanogeios Laboratory USA LLC",
    role: "Formulation & nanocarrier engineering",
    detail: "Wyoming, United States. Carrier chemistry, lab and greenhouse science, analytical characterisation.",
  },
  {
    name: "Innovarch Sdn Bhd",
    role: "ASEAN production & operations",
    detail: "Kuala Lumpur, Malaysia. Production and distribution for the tropical soils the product was designed for.",
  },
];

export function References() {
  return (
    <Section
      id="references"
      index="07"
      label="Research & developers"
      title="References and programme team."
    >
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="label-mono text-steel">Scientific references</h3>
          <ol className="mt-4 border-t hairline-strong">
            {REFS.map(r => (
              <li key={r.id} className="grid grid-cols-[2.5rem_1fr] gap-2 border-b hairline py-5">
                <span className="label-mono pt-0.5 text-steel">[{r.id}]</span>
                <div>
                  <p className="text-[0.9rem] leading-relaxed text-ink-soft">{r.text}</p>
                  {r.href && (
                    <a
                      href={r.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block font-mono text-[0.75rem] text-navy underline-offset-4 hover:underline"
                    >
                      {r.doi}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[0.8125rem] leading-relaxed text-muted-ink">
            Research partners include UGM, IPB, Universitas Hasanuddin, Universitas Brawijaya and BRIN
            (Indonesia), and the LACP cooperation (Laos).
          </p>
        </div>

        <div className="lg:col-span-5">
          <h3 className="label-mono text-steel">Programme team</h3>
          <dl className="mt-4 border-t hairline-strong">
            {ORGS.map(o => (
              <div key={o.name} className="border-b hairline py-5">
                <dt className="text-[0.95rem] font-semibold text-ink">{o.name}</dt>
                <dd className="label-mono mt-1.5 text-[0.6rem] text-steel">{o.role}</dd>
                <dd className="mt-2 text-[0.8125rem] leading-relaxed text-muted-ink">{o.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t hairline bg-white">
      <div className="container py-14">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark />
            <p className="mt-6 max-w-sm text-[0.8125rem] leading-relaxed text-muted-ink">
              Septem Vitae — Latin for "seven lives": the seven microorganisms at the core of a
              nano-engineered approach to biological crop nutrition.
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="label-mono text-muted-ink">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a className="text-ink hover:text-navy" href="mailto:contact@aiden.ventures">
                  contact@aiden.ventures
                </a>
              </li>
              <li>
                <a className="text-ink hover:text-navy" href="mailto:septemvitae.apac@gmail.com">
                  septemvitae.apac@gmail.com
                </a>
              </li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="label-mono text-muted-ink">Sections</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {[
                ["#platform", "Platform"],
                ["#consortium", "Consortium"],
                ["#evidence", "Evidence"],
                ["#range", "Range"],
                ["#quality", "Quality"],
                ["#sample", "Sample request"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a className="text-ink hover:text-navy" href={href}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t hairline pt-6 text-[0.75rem] text-muted-ink sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AIDEN Digital Labs USA LLC, Wyoming, United States. All rights reserved.</p>
          <p className="label-mono text-[0.6rem]">BM7 · Plant biostimulant · Technical dossier 10.2026</p>
        </div>
      </div>
    </footer>
  );
}
