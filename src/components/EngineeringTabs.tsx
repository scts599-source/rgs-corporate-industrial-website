import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { ENG_TABS } from "../data/rgsData";
import SmartImage from "./SmartImage";

export default function EngineeringTabs() {
  const [active, setActive] = useState(0);
  const tab = ENG_TABS[active];

  return (
    <section id="engineering" className="relative bg-navy text-white py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-[0.04] pointer-events-none" />
      <div className="relative mx-auto max-w-[1440px] px-5 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-signal">ENGINEERING DNA · UNDER THE HOOD</p>
          <h2 className="mt-4 font-heading font-bold text-[32px] sm:text-4xl lg:text-[46px] leading-[1.06]">
            Rigidity you can measure. Accuracy that stays.
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/12" role="tablist">
          {ENG_TABS.map((t, i) => (
            <button
              key={t.no}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={`relative text-left py-5 pr-4 sm:pr-6 sm:pl-0 transition-colors ${
                active === i ? "text-white" : "text-white/50 hover:text-white/80"
              }`}
            >
              <span className="font-mono font-semibold text-xs text-signal">{t.no}.</span>
              <span className="block mt-1 font-heading font-bold text-[15px] sm:text-base leading-snug">{t.short}</span>
              {active === i && (
                <motion.span
                  layoutId="activeEngTab"
                  className="absolute -top-px left-0 right-0 h-[2px] bg-signal"
                  transition={{ type: "spring", stiffness: 400, damping: 40 }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="mt-8 border border-white/12 bg-steel">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.no}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-2"
            >
              <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden">
                <SmartImage image={tab.image} alt={tab.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-navy/10" />
                <div className="absolute bottom-5 left-5 bg-navy/85 backdrop-blur-sm border border-white/15 px-4 py-3 rounded-sm">
                  <p className="font-mono font-semibold text-2xl text-white">{tab.metric}</p>
                  <p className="font-mono text-[11px] tracking-widest text-white/55 mt-0.5 uppercase">{tab.metricLabel}</p>
                </div>
              </div>
              <div className="p-6 sm:p-10 lg:p-14 flex flex-col justify-center">
                <span className="font-mono font-semibold text-xs text-signal">{tab.no} / 04</span>
                <h3 className="mt-3 font-heading font-bold text-2xl sm:text-3xl leading-tight">{tab.title}</h3>
                <p className="mt-5 text-white/70 leading-relaxed">{tab.body}</p>
                <ul className="mt-7 space-y-3">
                  {tab.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[15px] text-white/90">
                      <Check size={18} strokeWidth={2} className="text-signal mt-0.5 shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
