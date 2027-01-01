import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

const FIGURES = [
  { value: "07", label: "Microorganisms", note: "Defined, functionally complementary consortium" },
  { value: "≈150", unit: "nm", label: "Carrier diameter", note: "Published mean, chitosan–TPP matrix" },
  { value: "30–60", unit: "d", label: "Reported release", note: "In vitro; field release may differ" },
  { value: "≥10⁹", unit: "CFU/mL", label: "Viable count target", note: "Standard-product specification" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, ease: "easeOut" as const, delay },
        };

  return (
    <section id="top" className="relative bg-white">
      {/* Document meta bar */}
      <div className="border-b hairline">
        <div className="container flex h-9 items-center justify-between">
          <span className="label-mono text-[0.6rem] text-muted-ink">
            Product dossier · BM7 · Rev. 10.2026
          </span>
          <span className="label-mono hidden text-[0.6rem] text-muted-ink sm:inline">
            ADL USA · Nanogeios Laboratory USA · Wyoming, USA
          </span>
        </div>
      </div>

      <div className="container">
        <div className="grid items-center gap-12 pb-16 pt-14 md:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-20">
          <div className="lg:col-span-7 lg:pr-6">
            <motion.p {...rise(0)} className="label-mono flex items-center gap-3 text-steel">
              <span className="inline-block h-px w-8 bg-steel" />
              Plant biostimulant · Nano-delivery system
            </motion.p>

            <motion.h1
              {...rise(0.08)}
              className="display mt-6 text-[2.7rem] text-ink sm:text-[3.4rem] lg:text-[3.25rem] xl:text-[3.7rem]"
            >
              Engineered biology,
              <br />
              <span className="italic text-navy">delivered at the nanoscale.</span>
            </motion.h1>

            <motion.p {...rise(0.16)} className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-ink-soft">
              Septem Vitae BM7 pairs a defined seven-strain microbial consortium with a chitosan
              nanocarrier, developed by ADL USA with Nanogeios Laboratory USA to support nutrient-use
              efficiency, root-zone activity and crop resilience.
            </motion.p>

            <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#sample"
                className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-ink"
              >
                Request a sample
              </a>
              <a
                href="#platform"
                className="group inline-flex items-center gap-2 text-sm font-medium text-navy"
              >
                <span className="border-b border-navy/30 pb-0.5 transition-colors group-hover:border-navy">
                  Explore the platform
                </span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.98 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.9, ease: "easeOut" as const, delay: 0.1 },
                })}
            className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none"
          >
            <div className="relative aspect-square">
              <img
                src="/assets/hero-nano.webp"
                alt="Scientific visualization of a chitosan nanocarrier enclosing microbial cells"
                className="absolute left-0 top-[4%] h-[92%] w-[92%] object-contain [mask-image:radial-gradient(closest-side,black_72%,transparent_100%)]"
                width={1400}
                height={1400}
              />
              <img
                src="/assets/bottle.webp"
                alt="Septem Vitae BM7 concentrate bottle"
                className="absolute bottom-0 right-0 h-[74%] w-auto drop-shadow-[0_30px_40px_rgba(14,27,41,0.10)]"
                width={752}
                height={1909}
              />
            </div>
            <p className="label-mono mt-2 text-[0.6rem] text-muted-ink">
              Fig. 1 — Conceptual nanocarrier illustration; not microscopy or to scale.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Figure strip */}
      <div className="border-y hairline bg-paper">
        <div className="container grid grid-cols-2 lg:grid-cols-4">
          {FIGURES.map((f, i) => (
            <motion.div
              key={f.label}
              {...rise(0.3 + i * 0.06)}
              className={`py-8 pr-6 lg:px-8 ${i % 2 === 1 ? "pl-6" : ""} ${
                i > 1 ? "border-t hairline lg:border-t-0" : ""
              } ${i > 0 ? "lg:border-l hairline" : "lg:pl-0"} ${i === 1 ? "border-l hairline" : ""}`}
            >
              <div className="flex items-baseline gap-1.5">
                <span className="tabular font-serif text-4xl text-ink lg:text-[2.75rem]">{f.value}</span>
                {f.unit && <span className="label-mono text-steel">{f.unit}</span>}
              </div>
              <p className="mt-3 text-sm font-medium text-ink">{f.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-ink">{f.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
