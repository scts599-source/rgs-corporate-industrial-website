import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PILLARS = [
  { k: "01", t: "MKL Heritage", d: "Founded by Mr. B. Ramappa, ex-Mysore Kirloskar Ltd., with specialists carrying 10–40 years of grinding experience." },
  { k: "02", t: "Dedicated After-Sales Support", d: "Our commitment goes beyond machine delivery, with responsive technical assistance, maintenance support, and reliable service to keep your operations running smoothly." },
  { k: "03", t: "Tier-1 Footprint", d: "Trusted by leading automotive and engineering plants, with 26+ Tier-1 plant retrofits delivered." },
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
      </div>
    </section>
  );
}
