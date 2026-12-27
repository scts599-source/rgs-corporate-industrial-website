import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MACHINES, productPath } from "../data/rgsData";
import SmartImage from "./SmartImage";

export default function ProductListing({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {showHeading && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
          >
            <div className="max-w-2xl">
              <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-signal">PRODUCTS &amp; SERVICES</p>
              <h2 className="mt-4 font-heading font-bold text-[32px] sm:text-4xl lg:text-[46px] leading-[1.06] text-navy">
                CNC grinders, retrofits and lifetime support
              </h2>
            </div>
            <p className="max-w-md text-slate-600 leading-relaxed">
              Select a product to open its full page with technical specifications, standard and optional accessories.
            </p>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {MACHINES.filter((m) => ["awh", "ig", "pwh", "centreless"].includes(m.id)).map((m, i) => (
            <motion.article
              key={m.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col bg-white border border-line hover:border-navy transition-colors"
            >
              <Link to={productPath(m)} className="relative block aspect-[4/3] overflow-hidden bg-mist" aria-label={m.title}>
                <SmartImage
                  image={m.image}
                  alt={m.id === "centreless" ? "RGS at IMTEX 2025" : m.title}
                  className="w-full h-full object-contain p-5 transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 font-mono font-semibold text-[10.5px] tracking-wider bg-navy/90 text-white px-2.5 py-1 rounded-sm max-w-[calc(100%-1.5rem)] truncate">
                  {m.tag}
                </span>
              </Link>
              <div className="flex-1 flex flex-col p-6">
                <h3 className="font-heading font-bold text-[20px] leading-snug text-navy">
                  <Link to={productPath(m)} className="hover:text-signal transition-colors">
                    {m.title}
                  </Link>
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600 line-clamp-3">{m.summary}</p>
                <div className="mt-auto pt-6 grid grid-cols-2 gap-3">
                  <Link
                    to={`${productPath(m)}?view=specs`}
                    className="h-11 flex items-center justify-center border border-navy text-navy hover:bg-navy hover:text-white text-[13px] font-semibold rounded-sm transition-colors"
                  >
                    Technical Specs
                  </Link>
                  <Link
                    to={`/contact?machine=${m.id}`}
                    className="h-11 flex items-center justify-center bg-signal hover:bg-[#c90f1a] text-white text-[13px] font-semibold rounded-sm transition-colors"
                  >
                    Enquire →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
