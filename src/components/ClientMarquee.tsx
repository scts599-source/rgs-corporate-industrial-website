import { CLIENTS } from "../data/rgsData";

/** Pause-on-hover rolling band of client wordmark tiles. */
export default function ClientMarquee({ dark = false }: { dark?: boolean }) {
  const loop = [...CLIENTS, ...CLIENTS];
  return (
    <section className={`${dark ? "bg-navy text-white" : "bg-mist"} border-y ${dark ? "border-white/12" : "border-line"} py-12 lg:py-14`}>
      <p
        className={`text-center font-mono font-semibold text-[11px] tracking-[0.2em] mb-8 px-5 ${
          dark ? "text-white/55" : "text-slate-500"
        }`}
      >
        TRUSTED BY TIER-1 MANUFACTURERS ACROSS INDIA
      </p>
      <div
        className="marquee overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="marquee-track flex items-center">
          {loop.map((c, i) => (
            <div
              key={i}
              className={`shrink-0 mr-4 flex items-center gap-3 h-16 px-6 border rounded-sm ${
                dark ? "bg-white/[0.04] border-white/12" : "bg-white border-line"
              }`}
            >
              <img
                src={typeof c === "string" ? "" : c.logo}
                alt={typeof c === "string" ? c : c.name}
                className="h-10 max-w-[150px] w-auto object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
