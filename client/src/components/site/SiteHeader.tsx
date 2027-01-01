import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV = [
  { href: "#platform", label: "Platform" },
  { href: "#consortium", label: "Consortium" },
  { href: "#evidence", label: "Evidence" },
  { href: "#range", label: "Range" },
  { href: "#quality", label: "Quality" },
  { href: "#references", label: "Research" },
];

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`flex items-center gap-3 ${className}`} aria-label="Septem Vitae home">
      <img src="/assets/logo-mark.png" alt="" className="h-9 w-auto" width={18} height={36} />
      <span className="flex flex-col leading-none">
        <span className="text-[0.95rem] font-semibold tracking-[0.28em] text-navy">SEPTEM VITAE</span>
        <span className="label-mono mt-1.5 text-[0.58rem] tracking-[0.22em] text-muted-ink">
          Nano-engineered biostimulants
        </span>
      </span>
    </a>
  );
}

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${
        scrolled ? "border-b hairline" : "border-b border-transparent"
      }`}
    >
      <div className="container flex h-[72px] items-center justify-between gap-6">
        <Wordmark />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV.map(item => (
            <a
              key={item.href}
              href={item.href}
              className="text-[0.8125rem] font-medium text-ink-soft transition-colors hover:text-navy"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#sample"
            className="hidden items-center gap-2 bg-navy px-5 py-2.5 text-[0.8125rem] font-medium text-white transition-colors hover:bg-ink sm:inline-flex"
          >
            Request a sample
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center text-navy lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(v => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t hairline bg-white lg:hidden">
          <nav className="container flex flex-col py-4" aria-label="Mobile">
            {NAV.map(item => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b hairline py-3.5 text-sm font-medium text-ink"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#sample"
              onClick={() => setOpen(false)}
              className="mt-4 bg-navy px-5 py-3 text-center text-sm font-medium text-white"
            >
              Request a sample
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
