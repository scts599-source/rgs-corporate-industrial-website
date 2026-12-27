import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PILLARS = [
  { k: "01", t: "MKL Heritage", d: "Founded by Mr. B. Ramappa, ex-Mysore Kirloskar Ltd., with specialists carrying 10–40 years of grinding experience." },
  { k: "02", t: "Dedicated After-Sales Support", d: "Our commitment goes beyond machine delivery, with responsive technical assistance, maintenance support, and reliable service to keep your operations running smoothly." },
  { k: "03", t: "Tier-1 Footprint", d: "Trusted by leading automotive and engineering industries, delivering precision-engineered CNC grinding machines." },
  { k: "04", t: "Centreless Grinding Partnership", d: "RGS is allied with SMT (Solitaire Machine Tools Ltd., Vadodara) for through-feed and in-feed centreless grinding solutions." },
];

export default function LegacySection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-signal">THE RGS LEGACY</p>
            <h2 className="mt-4 font-heading font-bold text-[32px] sm:text-4xl lg:text-[46px] leading-[1.06] text-navy">
              Built on Experience. Driven by Precision
            </h2>
            <p className="mt-6 text-[16px] leading-relaxed text-slate-600">
              RGS was founded by <strong className="text-navy font-semibold">Mr. B. Ramappa</strong>, formerly
              associated with Mysore Kirloskar Ltd. (MKL), bringing together a strong foundation in machine-building
              expertise and precision engineering.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-slate-600">
              The company is backed by a team of experienced grinding specialists with 10 to 40 years of hands-on
              experience in machine design, development and manufacturing.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-slate-600">
              Driven by a commitment to engineering excellence, RGS invested in dedicated research and development,
              benchmarking its machine designs and performance against established international standards and imported
              grinding technologies.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-slate-600">
              Over the years, RGS has evolved into a manufacturer of advanced grinding solutions, offering CNC Internal
              Grinding, CNC OD Grinding and PWH Grinding Machines, built to deliver precision, reliability and consistent
              performance.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-slate-600">
              Our engineering journey and technological capabilities have been showcased at leading industrial
              exhibitions, including IMTEX 2019, IMTEX 2023, IMTEX 2025 and ENGIMACH 2025.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-slate-600">
              At RGS, we combine decades of practical engineering knowledge with continuous innovation to develop
              grinding solutions that meet the evolving demands of modern manufacturing.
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
      </div>
    </section>
  );
}
