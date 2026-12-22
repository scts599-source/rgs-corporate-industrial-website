import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

interface Crumb {
  label: string;
  to?: string;
}

export default function PageHero({
  title,
  eyebrow,
  description,
  crumbs,
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  crumbs: Crumb[];
}) {
  return (
    <section className="relative bg-navy text-white pt-[204px] pb-14 lg:pt-[188px] lg:pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-[0.05] pointer-events-none" />
      <div className="absolute -right-24 top-0 bottom-0 w-1/3 bg-gradient-to-l from-signal/15 to-transparent pointer-events-none" />
      <div className="relative mx-auto max-w-[1440px] px-5 lg:px-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] tracking-wider text-white/55">
          <Link to="/" className="hover:text-white transition-colors">
            HOME
          </Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1.5">
              <ChevronRight size={12} strokeWidth={1.5} />
              {c.to ? (
                <Link to={c.to} className="hover:text-white transition-colors uppercase">
                  {c.label}
                </Link>
              ) : (
                <span className="text-white/90 uppercase">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow && <p className="mt-8 font-mono font-semibold text-[11px] tracking-[0.18em] text-signal">{eyebrow}</p>}
          <h1 className={`${eyebrow ? "mt-3" : "mt-8"} font-heading font-bold text-[34px] sm:text-5xl lg:text-[60px] leading-[1.04] max-w-4xl`}>
            {title}
          </h1>
          {description && <p className="mt-5 max-w-2xl text-white/70 text-base sm:text-lg leading-relaxed">{description}</p>}
        </motion.div>
      </div>
    </section>
  );
}
