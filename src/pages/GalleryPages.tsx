import { ClipboardCheck, Ruler, ShieldCheck } from "lucide-react";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Reveal, { SectionHead } from "../components/Reveal";
import SmartImage from "../components/SmartImage";
import type { ImgSrc } from "../data/rgsData";
import { SITE_ASSETS } from "../assets/website";
import { Link } from "react-router-dom";

const GALLERY = "Gallery";

function Tile({ image, title, sub, i }: { image: ImgSrc; title: string; sub?: string; i: number }) {
  return (
    <Reveal delay={(i % 3) * 0.07}>
      <figure className="group relative aspect-[4/3] overflow-hidden bg-navy">
        <SmartImage image={image} alt={title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
        <figcaption className="absolute bottom-0 inset-x-0 p-5">
          <p className="font-heading font-bold text-lg text-white">{title}</p>
          {sub && <p className="font-mono text-[11px] text-white/65 mt-1">{sub}</p>}
        </figcaption>
        <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-signal transition-all duration-500 group-hover:w-full" />
      </figure>
    </Reveal>
  );
}

export function Exhibition() {
  const shows = [
    { t: "IMTEX 2019", s: "Bengaluru · Exhibition photo", img: { src: SITE_ASSETS.imtex2019, fallback: SITE_ASSETS.imtex2019Detail } },
    { t: "IMTEX 2019 · RGS team", s: "Bengaluru · Exhibition photo", img: { src: SITE_ASSETS.imtex2019Detail, fallback: SITE_ASSETS.imtex2019 } },
    { t: "IMTEX 2023", s: "Bengaluru · Exhibition photo", img: { src: SITE_ASSETS.imtex2023, fallback: SITE_ASSETS.imtex2023Detail } },
    { t: "IMTEX 2023 · RGS team", s: "Bengaluru · Exhibition photo", img: { src: SITE_ASSETS.imtex2023Detail, fallback: SITE_ASSETS.imtex2023 } },
    { t: "IMTEX 2025", s: "Bengaluru · Exhibition photo", img: { src: SITE_ASSETS.imtex2025, fallback: SITE_ASSETS.imtex2023 } },
  ];
  return (
    <>
      <PageHero
        eyebrow="GALLERY"
        title="Exhibition"
        description="RGS on the show floor at India's leading machine-tool exhibitions."
        crumbs={[{ label: GALLERY }, { label: "Exhibition" }]}
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <SectionHead eyebrow="MILESTONES" title="RGS at IMTEX" body="Exhibition photos from 2019, 2023 and 2025." />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {shows.map((s, i) => (
              <Tile key={s.t} image={s.img} title={s.t} sub={s.s} i={i} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Meet the RGS team at the next show — or at our Bengaluru works" cta="Plan a visit" />
    </>
  );
}

export function Certifications() {
  const items = [
    { icon: Ruler, t: "Geometry & alignment checks", d: "Every machine is inspected against geometric accuracy parameters before dispatch." },
    { icon: ClipboardCheck, t: "Test-grind acceptance", d: "Machines are proven on customer components with recorded cycle time and finish." },
    { icon: ShieldCheck, t: "Hand-scraped, stress-relieved build", d: "Stress-relieved cast iron beds and hand-scraped Turcite slideways for long-term stability." },
  ];
  return (
    <>
      <PageHero
        eyebrow="GALLERY"
        title="Certifications & Quality"
        description="How RGS verifies precision before a machine leaves Bengaluru."
        crumbs={[{ label: GALLERY }, { label: "Certifications" }]}
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <SectionHead eyebrow="QUALITY ASSURANCE" title="Precision that is measured, recorded and repeatable" />
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {items.map((it, i) => (
              <Reveal key={it.t} delay={i * 0.08}>
                <div className="h-full border border-line bg-mist p-7">
                  <it.icon size={26} strokeWidth={1.5} className="text-signal" />
                  <h3 className="mt-5 font-heading font-bold text-xl text-navy">{it.t}</h3>
                  <p className="mt-2 text-slate-600 leading-relaxed text-[15px]">{it.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <div className="border border-line bg-mist p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-heading font-bold text-2xl text-navy">ISO 9001 Certificate</h2>
                  <p className="mt-2 text-sm text-slate-600">View or download the RGS quality management certificate.</p>
                </div>
                <a href={SITE_ASSETS.isoCertificate} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center bg-navy px-5 text-sm font-semibold text-white hover:bg-signal transition-colors">
                  Open certificate
                </a>
              </div>
              <img
                src={SITE_ASSETS.isoCertificate}
                alt="RGS ISO 9001 certificate"
                className="mx-auto mt-6 block h-[70vh] max-h-[800px] w-full border border-line bg-white object-contain"
              />
            </div>
          </Reveal>
          <Reveal className="mt-10">
            <div className="border border-line p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <p className="text-slate-600 max-w-2xl">
                Certificates, inspection reports and test-grind records are shared on request with your quotation.
              </p>
              <Link to="/contact?request=documents" className="shrink-0 h-12 px-7 inline-flex items-center justify-center bg-signal hover:bg-[#c90f1a] text-white font-semibold text-sm rounded-sm transition-colors">
                Request documents →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function ComponentManufacturing() {
  const parts = [
    { t: "Internal-ground components", img: { src: SITE_ASSETS.awhComponent, fallback: SITE_ASSETS.igComponent } },
    { t: "External-ground components", img: { src: SITE_ASSETS.igComponent, fallback: SITE_ASSETS.awhComponent } },
  ];
  return (
    <>
      <PageHero
        eyebrow="GALLERY"
        title="Component Manufacturing"
        description="The kinds of precision parts our machines and job-production lines grind every day."
        crumbs={[{ label: GALLERY }, { label: "Component Manufacturing" }]}
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <SectionHead eyebrow="GROUND TO TOLERANCE" title="Components built on RGS grinders" />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {parts.map((p, i) => (
              <Tile key={p.t} image={p.img} title={p.t} sub={p.s} i={i} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
