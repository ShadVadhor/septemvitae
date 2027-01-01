import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

type SectionProps = {
  id: string;
  index: string;
  label: string;
  title?: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Editorial section: numbered index in the left gutter, content offset right. */
export function Section({ id, index, label, title, intro, children, className }: SectionProps) {
  return (
    <section id={id} className={`border-t hairline ${className ?? ""}`}>
      <div className="container py-20 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-3">
            <div className="flex items-baseline gap-3 lg:sticky lg:top-28">
              <span className="label-mono text-steel">{index}</span>
              <span className="label-mono text-muted-ink">/ {label}</span>
            </div>
          </aside>
          <div className="lg:col-span-9">
            {title && (
              <Reveal>
                <h2 className="display text-[2.1rem] text-ink sm:text-5xl">{title}</h2>
              </Reveal>
            )}
            {intro && (
              <Reveal delay={0.05}>
                <div className="mt-6 max-w-3xl text-[1.0625rem] leading-relaxed text-ink-soft">
                  {intro}
                </div>
              </Reveal>
            )}
            <div className={title || intro ? "mt-12" : ""}>{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Small scientific footnote / evidence-scope box. */
export function Note({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <div className="border-l-2 border-steel/40 bg-paper px-5 py-4 text-[0.8125rem] leading-relaxed text-muted-ink">
      {title && <p className="label-mono mb-1.5 text-steel">{title}</p>}
      {children}
    </div>
  );
}

export function DataFigure({
  value,
  unit,
  label,
  note,
}: {
  value: string;
  unit?: string;
  label: string;
  note?: string;
}) {
  return (
    <div className="border-t hairline pt-4">
      <div className="flex items-baseline gap-1.5">
        <span className="tabular font-serif text-[2.4rem] leading-none text-ink">{value}</span>
        {unit && <span className="label-mono text-steel">{unit}</span>}
      </div>
      <p className="mt-3 text-sm font-medium text-ink">{label}</p>
      {note && <p className="mt-1 text-xs leading-relaxed text-muted-ink">{note}</p>}
    </div>
  );
}
