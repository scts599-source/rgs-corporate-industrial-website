import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { IMAGES, STATS } from "../data/rgsData";
import SmartImage from "./SmartImage";

export function Counter({ value, decimals, suffix }: { value: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;

  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = fmt(v);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, decimals, suffix]);

  return <span ref={ref}>{fmt(0)}</span>;
}

export function StatStrip() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 border border-line">
      {STATS.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: i * 0.08 }}
          className={`p-6 lg:p-8 bg-mist border-line ${i % 2 === 0 ? "border-r" : ""} ${
            i < 2 ? "border-b lg:border-b-0" : ""
          } ${i < 3 ? "lg:border-r" : "lg:border-r-0"}`}
        >
          <div className="font-mono font-semibold text-[26px] sm:text-3xl lg:text-4xl text-navy tracking-tight break-words">
            <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
          </div>
          <div className="mt-2 h-[2px] w-8 bg-signal" />
          <p className="mt-3 text-[12.5px] sm:text-sm text-slate-600 font-medium">{s.label}</p>
        </motion.div>
      ))}
    </div>
  );
}

const PILLARS = [
  { k: "01", t: "MKL Heritage", d: "Founded by Mr. B. Ramappa, ex-Mysore Kirloskar Ltd., with specialists carrying 10–40 years of grinding experience." },
  { k: "02", t: "5 Years of R&D", d: "Every RGS platform was benchmarked against imported machines before it reached a customer's shop floor." },
  { k: "03", t: "Tier-1 Footprint", d: "Trusted by leading automotive and engineering plants, with 26+ Tier-1 plant retrofits delivered." },
  { k: "04", t: "SMT Alliance", d: "Strategic tie-up with Solitaire Machine Tools Ltd., Vadodara (58 years) for centreless grinding." },
];

export default function LegacySection() {
  const wrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            ref={wrap}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/3] overflow-hidden bg-navy"
          >
            <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
              <SmartImage
                image={IMAGES.intro}
                alt="CNC grinding operation with sparks on the shop floor"
                className="w-full h-full object-cover contrast-110"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-tr from-navy/50 to-transparent" />
            <div className="absolute bottom-4 left-4 bg-navy/85 backdrop-blur-sm border border-white/15 px-4 py-3 rounded-sm">
              <p className="font-mono font-semibold text-[11px] tracking-widest text-white/60">BOMMASANDRA, BENGALURU</p>
              <p className="font-heading font-bold text-white text-sm mt-0.5">Assembly &amp; Test Works</p>
            </div>
            <span className="absolute top-0 left-0 h-12 w-12 border-t-2 border-l-2 border-signal" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-signal">THE RGS LEGACY</p>
            <h2 className="mt-4 font-heading font-bold text-[32px] sm:text-4xl lg:text-[46px] leading-[1.06] text-navy">
              Built Around Precision Manufacturing
            </h2>
            <p className="mt-6 text-[16px] leading-relaxed text-slate-600">
              RGS was founded by <strong className="text-navy font-semibold">Mr. B. Ramappa</strong>, formerly of
              Mysore Kirloskar Ltd. (MKL), together with grinding specialists carrying 10 to 40 years of hands-on
              machine-building experience.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-slate-600">
              After five years of dedicated R&amp;D benchmarked against imported machines, RGS grew into a complete
              grinding ecosystem — CNC machines, retrofits, reconditioning, job production and lifetime support —
              exhibited at IMTEX 2019, 2023, 2025 and ENGIMACH 2025.
            </p>
            <Link
              to="/about/company-profile"
              className="group mt-8 inline-flex items-center gap-2 font-semibold text-sm text-navy border-b-2 border-signal pb-1 hover:text-signal transition-colors"
            >
              Know More
              <ArrowRight size={16} strokeWidth={1.75} className="transition-transform group-hover:translate-x-[3px]" />
            </Link>
          </motion.div>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.k}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-white p-6"
            >
              <span className="font-mono font-semibold text-xs text-signal">{p.k}</span>
              <h3 className="mt-2 font-heading font-bold text-lg text-navy">{p.t}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.d}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <StatStrip />
        </div>
      </div>
    </section>
  );
}
