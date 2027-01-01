import { STRAINS } from "@/content/strains";
import { lazy, Suspense } from "react";
import { Note, Reveal, Section } from "./primitives";

const CarrierViewer = lazy(() => import("./CarrierViewer"));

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

      <Reveal className="mt-14">
        <Suspense
          fallback={
            <div className="flex h-[420px] items-center justify-center border hairline bg-paper">
              <span className="label-mono animate-pulse text-[0.6rem] text-muted-ink">
                Loading 3D model…
              </span>
            </div>
          }
        >
          <CarrierViewer />
        </Suspense>
        <p className="mt-6 max-w-3xl font-serif text-xl leading-snug text-ink">
          A consortium of bacteria, a yeast, a phototroph and two diazotrophs differs in growth kinetics,
          oxygen requirements and counting methods.
        </p>
        <p className="mt-3 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-soft">
          Quality release therefore reports the identity and recoverable viability of each member, not a
          single pooled number. Each strain is cultured separately and associated with the chitosan
          carrier, which is designed to protect the cells and moderate the release of actives into the
          rhizosphere.
        </p>
      </Reveal>
    </Section>
  );
}
