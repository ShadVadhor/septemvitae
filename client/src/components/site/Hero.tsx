import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowDownRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const CHAPTERS = [
  { n: "01", label: "Platform", href: "#platform" },
  { n: "02", label: "Consortium", href: "#consortium" },
  { n: "03", label: "Evidence", href: "#evidence" },
  { n: "04", label: "Range", href: "#range" },
  { n: "05", label: "Quality", href: "#quality" },
  { n: "06", label: "Sample", href: "#sample" },
];

const FIGURES = [
  { value: "07", label: "Microorganisms" },
  { value: "≈150", unit: "nm", label: "Carrier diameter" },
  { value: "30–60", unit: "d", label: "Reported release" },
  { value: "≥10⁹", unit: "CFU/mL", label: "Viable count target" },
];

const GRAIN =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.5'/></svg>";

function useTimecode() {
  const [tc, setTc] = useState("00:00:00:00");
  useEffect(() => {
    let frames = 0;
    const id = window.setInterval(() => {
      frames += 6;
      const f = frames % 24;
      const s = Math.floor(frames / 24) % 60;
      const m = Math.floor(frames / (24 * 60)) % 60;
      const h = Math.floor(frames / (24 * 3600)) % 24;
      const p = (v: number) => String(v).padStart(2, "0");
      setTc(`${p(h)}:${p(m)}:${p(s)}:${p(f)}`);
    }, 250);
    return () => window.clearInterval(id);
  }, []);
  return tc;
}

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const timecode = useTimecode();

  // Reliable muted autoplay: set properties directly (some browsers ignore
  // React attributes), retry on readiness, visibility and first interaction.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.setAttribute("webkit-playsinline", "true");
    video.setAttribute("disablepictureinpicture", "true");

    let cancelled = false;
    const tryPlay = () => {
      if (cancelled) return;
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => undefined);
    };
    tryPlay();
    video.addEventListener("canplay", tryPlay);
    video.addEventListener("loadeddata", tryPlay);
    const onVisible = () => {
      if (document.visibilityState === "visible") tryPlay();
    };
    const onInteract = () => {
      tryPlay();
      if (!video.paused) {
        window.removeEventListener("pointerdown", onInteract);
        window.removeEventListener("touchstart", onInteract);
        window.removeEventListener("scroll", onInteract);
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pointerdown", onInteract);
    window.addEventListener("touchstart", onInteract, { passive: true });
    window.addEventListener("scroll", onInteract, { passive: true });
    return () => {
      cancelled = true;
      video.removeEventListener("canplay", tryPlay);
      video.removeEventListener("loadeddata", tryPlay);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("touchstart", onInteract);
      window.removeEventListener("scroll", onInteract);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const bottleY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  // Pointer parallax
  const [pt, setPt] = useState({ x: 0, y: 0 });
  const sx = useSpring(pt.x, { stiffness: 60, damping: 20 });
  const sy = useSpring(pt.y, { stiffness: 60, damping: 20 });
  const onPointer = (e: React.PointerEvent) => {
    if (reduce) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };
  const videoX = useTransform(sx, v => v * -14);
  const videoYp = useTransform(sy, v => v * -10);
  const bottleX = useTransform(sx, v => v * 22);
  const bottleYp = useTransform(sy, v => v * 14);

  const line = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { y: "110%" },
          animate: { y: "0%" },
          transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const, delay },
        };

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onPointer}
      className="relative isolate flex min-h-[calc(100svh-72px)] flex-col overflow-hidden bg-white"
    >
      {/* Cinematic background */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 -z-10">
        <motion.div style={{ x: videoX, y: videoYp }} className="absolute inset-0 scale-[1.06]">
          <img
            src="/assets/hero-poster.webp"
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover object-right"
          />
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover object-right transition-opacity duration-[1600ms] ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
            src="/assets/hero-cinematic.mp4"
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
            poster="/assets/hero-poster.webp"
            preload="auto"
            onLoadedData={() => setVideoReady(true)}
            onPlaying={() => setVideoReady(true)}
            aria-hidden
          />
        </motion.div>
        {/* Legibility gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-white from-30% via-white/80 via-60% to-white/0 md:via-white/70" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-white via-white/70 to-transparent" />
      </motion.div>

      {/* Film grain + frame lines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] mix-blend-multiply"
        style={{ backgroundImage: `url("${GRAIN}")` }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-6 top-[88px] -z-10 h-px bg-rule/70 md:inset-x-10" />

      {/* Top meta bar */}
      <div className="container relative z-10 flex h-9 items-center justify-between">
        <span className="label-mono flex items-center gap-2.5 text-[0.6rem] text-muted-ink">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-steel opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-steel" />
          </span>
          Scene 01 · The delivery system
        </span>
        <span className="tabular label-mono hidden text-[0.6rem] text-muted-ink sm:inline">
          TC {timecode} · 150 nm · ADL USA
        </span>
      </div>

      {/* Bottle foreground (desktop) */}
      <motion.img
        style={{ x: bottleX, y: bottleYp }}
        initial={reduce ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.5 }}
        src="/assets/bottle.webp"
        alt="Septem Vitae BM7 concentrate bottle"
        width={752}
        height={1909}
        className="pointer-events-none absolute bottom-[22%] right-[6%] z-[1] hidden h-[52vh] w-auto drop-shadow-[0_40px_50px_rgba(14,27,41,0.12)] md:block"
      />

      {/* Headline */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="container relative z-10 flex flex-1 flex-col justify-center py-16 md:py-20"
      >
        <div className="max-w-[640px]">
          <div className="overflow-hidden">
            <motion.p
              initial={reduce ? false : { y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="label-mono flex items-center gap-3 text-steel"
            >
              <span className="inline-block h-px w-8 bg-steel" />
              Plant biostimulant · Nano-delivery system
            </motion.p>
          </div>

          <h1 className="display mt-6 text-[2.8rem] text-ink sm:text-[3.4rem] lg:text-[3.5rem] xl:text-[4rem]">
            <span className="block overflow-hidden pb-1">
              <motion.span className="block" {...line(0.18)}>
                Engineered biology,
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span className="block italic text-navy" {...line(0.3)}>
                delivered at the nanoscale.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.75 }}
            className="mt-7 max-w-lg text-[1.0625rem] leading-relaxed text-ink-soft"
          >
            A defined seven-strain microbial consortium carried by a chitosan nanocarrier — developed by
            ADL USA with Nanogeios Laboratory USA to support nutrient-use efficiency, root-zone activity
            and crop resilience.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.9 }}
            className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <a
              href="#sample"
              className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-ink"
            >
              Request a sample
            </a>
            <a href="#platform" className="group inline-flex items-center gap-2 text-sm font-medium text-navy">
              <span className="border-b border-navy/30 pb-0.5 transition-colors group-hover:border-navy">
                Explore the platform
              </span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </motion.div>

          <motion.img
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.7 }}
            src="/assets/bottle.webp"
            alt="Septem Vitae BM7 concentrate bottle"
            width={752}
            height={1909}
            className="pointer-events-none ml-auto -mr-2 mt-10 h-[30vh] w-auto drop-shadow-[0_30px_40px_rgba(14,27,41,0.12)] md:hidden"
          />
        </div>
      </motion.div>

      {/* Chapter rail */}
      <div className="container relative z-10 hidden items-center justify-between gap-8 pb-6 lg:flex">
        <div className="flex items-center gap-3 text-muted-ink">
          <ArrowDown className="h-4 w-4 animate-bounce text-steel" />
          <span className="label-mono text-[0.6rem]">Scroll to explore</span>
        </div>
        <nav aria-label="Chapters" className="flex items-center gap-6">
          <span className="label-mono text-[0.6rem] text-muted-ink">Chapters</span>
          {CHAPTERS.map(c => (
            <a
              key={c.n}
              href={c.href}
              className="group flex items-baseline gap-1.5 text-[0.8125rem] text-ink-soft transition-colors hover:text-navy"
            >
              <span className="label-mono text-[0.6rem] text-steel">{c.n}</span>
              <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-navy">
                {c.label}
              </span>
            </a>
          ))}
        </nav>
      </div>

      {/* Figure strip */}
      <div className="relative z-10 border-t hairline bg-white/80 backdrop-blur-md">
        <div className="container grid grid-cols-2 lg:grid-cols-4">
          {FIGURES.map((f, i) => (
            <div
              key={f.label}
              className={`py-5 pr-4 lg:px-6 ${i % 2 === 1 ? "border-l hairline pl-4 lg:pl-6" : "lg:pl-0"} ${
                i > 1 ? "border-t hairline lg:border-t-0" : ""
              } ${i > 0 ? "lg:border-l hairline" : ""}`}
            >
              <div className="flex items-baseline gap-1.5">
                <span className="tabular font-serif text-2xl text-ink lg:text-3xl">{f.value}</span>
                {f.unit && <span className="label-mono text-[0.6rem] text-steel">{f.unit}</span>}
              </div>
              <p className="mt-1.5 text-[0.78rem] font-medium text-ink">{f.label}</p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
