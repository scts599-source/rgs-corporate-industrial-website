import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { CATEGORIES, MACHINES, productPath } from "../data/rgsData";
import SmartImage from "./SmartImage";

const HEROES = [
  { title: "AWH CNC", accent: "SERIES", copy: "Advanced CNC Grinding Solutions for Unmatched Precision, Performance and Productivity.", link: "/products/awh", video: "https://files.catbox.moe/5omnnx.mp4" },
  { title: "IG CNC", accent: "SERIES", copy: "Advanced CNC Grinding Solutions for Unmatched Precision, Performance and Productivity.", link: "/products/ig", video: "https://files.catbox.moe/wvudjn.mp4" },
  { title: "UNIVERSAL", accent: "CNC", copy: "Advanced CNC Grinding Solutions for Unmatched Precision, Performance and Productivity.", link: "/products/universal", video: "https://files.catbox.moe/xzcmhi.mp4" },
];

export default function HeroVideoPlaylist() {
  const [index, setIndex] = useState(0);
  const hero = HEROES[index];
  const next = () => setIndex((index + 1) % HEROES.length);
  const prev = () => setIndex((index - 1 + HEROES.length) % HEROES.length);
  const nextVideo = HEROES[(index + 1) % HEROES.length].video;

  return (
    <section className="relative h-[100svh] min-h-[540px] max-h-[760px] w-full overflow-hidden bg-white text-navy pt-[68px]">
      <div className="absolute inset-x-0 bottom-0 top-[68px] overflow-hidden bg-[#101D35] lg:left-[58%]">
        <AnimatePresence mode="sync">
          <motion.div key={hero.video} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <video
              key={hero.video}
              autoPlay
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover object-center"
              aria-hidden="true"
              onEnded={next}
              onError={next}
            >
              <source src={hero.video} type="video/mp4" />
            </video>
          </motion.div>
        </AnimatePresence>
        <video
          key={nextVideo}
          src={nextVideo}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          className="hidden"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101D35]/15 via-[#101D35]/10 to-[#101D35]/45" />
        <div className="absolute inset-0 lg:hidden" style={{ background: "linear-gradient(90deg, #fff 0%, rgba(255,255,255,.97) 48%, rgba(255,255,255,.82) 76%, rgba(255,255,255,.18) 100%)" }} />
      </div>

      <div className="absolute top-[68px] bottom-0 left-0 w-[62%] hidden lg:block" style={{ clipPath: "polygon(0 0, 86% 0, 100% 100%, 0 100%)", background: "linear-gradient(135deg, #fff 0%, #fff 72%, #eef3f8 72%, #eef3f8 100%)" }} />

      <div className="relative z-10 mx-auto max-w-[1440px] h-full px-5 sm:px-8 lg:px-12 flex items-center pb-36 sm:pb-40">
        <AnimatePresence mode="wait">
          <motion.div key={index} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45 }} className="w-full lg:w-[56%]">
            <div className="flex items-center gap-3 mb-5">
              <span className="block h-[4px] w-14 bg-[#E31825]" />
              <span className="font-mono font-bold text-[10px] sm:text-xs tracking-[0.28em] text-[#8293A8]">PRECISION · PERFORMANCE · INNOVATION</span>
            </div>
            <h1 className="font-heading font-black uppercase text-[48px] sm:text-[68px] lg:text-[82px] leading-[0.91] tracking-[-0.055em]">
              <span className="block text-[#101D35]">{hero.title}</span>
              <span className="block mt-2 text-[#E31825]">{hero.accent}</span>
            </h1>
            <p className="mt-6 max-w-[520px] text-[16px] sm:text-[18px] leading-relaxed text-[#8293A8] font-medium">{hero.copy}</p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link to={hero.link} className="h-12 px-7 inline-flex items-center gap-3 bg-[#E31825] hover:bg-[#c90f1a] text-white text-sm font-bold rounded-md shadow-sm transition-colors">
                Explore {hero.title.replace(" CNC", "")} Series <ArrowRight size={17} />
              </Link>
              <button type="button" className="h-12 flex items-center gap-3 text-[#101D35] font-bold text-sm">
                <span className="w-11 h-11 rounded-full border-2 border-[#8293A8] flex items-center justify-center"><Play size={16} fill="#101D35" /></span>
                Watch Video
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute z-20 right-5 sm:right-8 top-[48%] flex flex-col gap-2">
        <button onClick={prev} aria-label="Previous slide" className="w-11 h-11 rounded-full bg-[#101D35] text-white flex items-center justify-center"><ArrowLeft size={18} /></button>
        <button onClick={next} aria-label="Next slide" className="w-11 h-11 rounded-full bg-[#8293A8]/80 text-white flex items-center justify-center"><ArrowRight size={18} /></button>
      </div>

      <div className="hero-products absolute z-30 bottom-4 sm:bottom-6 left-4 right-4 sm:left-6 sm:right-6 lg:left-10 lg:right-10 mx-auto max-w-[1360px] overflow-hidden rounded-2xl border border-white/60 bg-white/70 shadow-[0_12px_42px_rgba(16,29,53,0.2)] backdrop-blur-xl">
        <div className="hero-products-track flex w-max">
          {[...CATEGORIES, ...CATEGORIES].map((category, i) => {
            const machine = MACHINES[i % CATEGORIES.length];
            return (
              <Link
                key={`${category.title}-${i}`}
                to={productPath(machine)}
                aria-hidden={i >= CATEGORIES.length ? true : undefined}
                tabIndex={i >= CATEGORIES.length ? -1 : undefined}
                className="flex w-[250px] sm:w-[290px] lg:w-[330px] shrink-0 items-center gap-3 border-r border-navy/10 px-4 py-3 sm:gap-4 sm:px-5 sm:py-4 transition-colors hover:bg-white/60"
              >
                <span className="font-mono text-[10px] font-semibold tracking-widest text-navy/65">{category.no}</span>
                <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg border border-navy/10 bg-white/80 sm:h-16 sm:w-[76px]">
                  <SmartImage image={category.image} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-heading text-[13px] font-extrabold leading-tight text-navy sm:text-[15px]">{category.title}</h3>
                  <p className="mt-1 truncate font-mono text-[9px] text-slate-600 sm:text-[10px]">{category.models}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
