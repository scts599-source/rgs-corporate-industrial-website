import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Reveal, { SectionHead } from "../components/Reveal";
import SmartImage from "../components/SmartImage";
import { IMAGES, MACHINES } from "../data/rgsData";
import { SITE_ASSETS } from "../assets/website";

const SERVICES = "Services";

export function ReconditioningRetrofitting() {
  const recon = MACHINES.find((m) => m.id === "recon")!;
  const steps = [
    ["01", "Audit", "On-site health check, geometry and alignment inspection."],
    ["02", "Strip & Inspect", "Complete teardown with wear measurement of slideways, spindles and screws."],
    ["03", "Rebuild", "Hand-scraping, Turcite re-lining, bearing and ball-screw reconditioning."],
    ["04", "CNC Retrofit", "New drives, motors and Siemens 802D / Fanuc control with electrical upgrade."],
    ["05", "Test & Handover", "Test grinding on your component and operator training."],
  ];
  const machines = ["Studer S45 / S70", "MKL Landis Grinders", "PMT Grinders", "HMT Lathes & Grinders", "Daewoo VMCs"];
  return (
    <>
      <PageHero
        eyebrow="SERVICES"
        title="Reconditioning & Retrofitting"
        description="Complete mechanical, electrical and electronic rebuilding and CNC retrofitting that returns your machines to OEM-grade accuracy."
        crumbs={[{ label: SERVICES }, { label: "Reconditioning & Retrofitting" }]}
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="relative aspect-[4/3] bg-navy overflow-hidden">
              <SmartImage image={IMAGES.recon} alt="Machine reconditioning" className="w-full h-full object-cover" />
              <span className="absolute top-0 left-0 h-12 w-12 border-t-2 border-l-2 border-signal" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="WHAT WE REBUILD" title="One partner for mechanics, electrics and CNC" />
            <Reveal delay={0.1}>
              <p className="mt-5 text-slate-600 leading-relaxed">{recon.summary}</p>
              <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                {machines.map((m) => (
                  <li key={m} className="flex items-center gap-3 text-[15px] text-navy border border-line px-4 py-3">
                    <Check size={17} strokeWidth={2} className="text-signal shrink-0" />
                    {m}
                  </li>
                ))}
                <li className="flex items-center gap-3 text-[15px] text-navy border border-line px-4 py-3 sm:col-span-2">
                  <Check size={17} strokeWidth={2} className="text-signal shrink-0" />
                  Ball-screw reconditioning of any length
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="bg-mist py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <SectionHead eyebrow="RETROFIT PROJECTS" title="Selected machine rebuilds" body="Before-and-after photographs from the supplied retrofit project files." />
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              { title: "Focus CNC turning centre", before: SITE_ASSETS.retrofitFocusBefore, after: SITE_ASSETS.retrofitFocus },
              { title: "MKL HMC 500", before: SITE_ASSETS.retrofitMklBefore, after: SITE_ASSETS.retrofitMkl },
              { title: "Studer internal grinder", before: SITE_ASSETS.retrofitStuderBefore, after: SITE_ASSETS.retrofitStuder },
            ].map((project) => (
              <article key={project.title} className="overflow-hidden border border-line bg-white">
                <h3 className="px-5 py-4 font-heading font-bold text-lg text-navy">{project.title}</h3>
                <div className="grid grid-cols-2 gap-1">
                  <figure>
                    <img src={project.before} alt={`${project.title} before retrofit`} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                    <figcaption className="p-3 font-mono text-[11px] font-semibold text-slate-500">BEFORE</figcaption>
                  </figure>
                  <figure>
                    <img src={project.after} alt={`${project.title} after retrofit`} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                    <figcaption className="p-3 font-mono text-[11px] font-semibold text-signal">AFTER</figcaption>
                  </figure>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-mist py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <SectionHead eyebrow="OUR PROCESS" title="From audit to production in five stages" />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-line border border-line">
            {steps.map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 0.06} className="bg-white">
                <div className="p-6 h-full">
                  <span className="font-mono font-semibold text-xs text-signal">{n}</span>
                  <h3 className="mt-2 font-heading font-bold text-lg text-navy">{t}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact?machine=recon" className="h-12 px-7 inline-flex items-center bg-signal hover:bg-[#c90f1a] text-white font-semibold text-sm rounded-sm transition-colors">
              Enquire about retrofitting →
            </Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function Automation() {
  return (
    <>
      <PageHero
        eyebrow="SERVICES"
        title="Automation"
        description="Grinding machine automation engineered around your process, from component loading to in-process gauging."
        crumbs={[{ label: SERVICES }, { label: "Automation" }]}
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHead
              eyebrow="GRINDING AUTOMATION"
              title="Automation engineered around your grinding process"
              body="Integrate loading and unloading, in-process gauging and material handling to support consistent, productive grinding cycles."
            />
            <Reveal delay={0.1}>
              <ul className="mt-6 space-y-3 text-[15px] text-slate-600">
                {["Loader and unloader integration", "Auto gauging and size control", "Conveyor and automation integration"].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Check size={17} strokeWidth={2} className="text-signal shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="mt-7 h-12 px-7 inline-flex items-center bg-signal hover:bg-[#c90f1a] text-white font-semibold text-sm rounded-sm transition-colors">
                Discuss automation →
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] bg-navy overflow-hidden">
              <SmartImage image={IMAGES.awh} alt="CNC grinding machine for automation integration" className="w-full h-full object-cover" />
              <span className="absolute top-0 left-0 h-12 w-12 border-t-2 border-l-2 border-signal" />
            </div>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function JobProduction() {
  const caps = [
    ["IG - Internal Grinding CNC Grinder", "Internal grinding for 6–120 mm ID components and depths up to 150 mm."],
    ["AWH - Angular Wheel Head CNC Grinder", "External and angular grinding for 150–350 mm components with 0.001 mm minimum feed."],
    ["PWH - Plain Wheel Head CNC Grinder", "Plain wheel head grinding with 380 mm grinding length and up to 180 mm grinding diameter."],
    ["Centerless & Double disc grinding solutions", "Through-feed, in-feed centerless grinding and double disc grinding for a range of components."],
  ];
  return (
    <>
      <PageHero
        eyebrow="SERVICES"
        title="Job Production"
        description="Contract precision grinding on RGS CNC machines, from process study to repeatable production."
        crumbs={[{ label: SERVICES }, { label: "Job Production" }]}
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHead
              eyebrow="PRODUCTION GRINDING"
              title="Micron-level components, proven cycle times"
              body="Send us your drawing. Our engineers prove the process on RGS machines, benchmarking against results like 30–32 sec bearing cup grinding cycle times, before you invest in a machine or outsource volume."
            />
            <Reveal delay={0.1}>
              <Link to="/contact" className="mt-7 h-12 px-7 inline-flex items-center bg-signal hover:bg-[#c90f1a] text-white font-semibold text-sm rounded-sm transition-colors">
                Send a drawing →
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              <SmartImage image={{ src: SITE_ASSETS.awhComponent, fallback: SITE_ASSETS.igComponent }} alt="Precision-ground components" className="aspect-[3/4] w-full rounded-sm bg-mist object-contain" />
              <SmartImage image={{ src: SITE_ASSETS.igComponent, fallback: SITE_ASSETS.awhComponent }} alt="Precision-ground shafts and components" className="aspect-[3/4] w-full rounded-sm bg-mist object-contain" />
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-mist py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <SectionHead eyebrow="CAPABILITIES" title="What we can grind for you" />
          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            {caps.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.06}>
                <div className="h-full bg-white border border-line hover:border-navy transition-colors p-7">
                  <span className="font-mono font-semibold text-xs text-signal">0{i + 1}</span>
                  <h3 className="mt-2 font-heading font-bold text-xl text-navy">{t}</h3>
                  <p className="mt-2 text-slate-600 leading-relaxed">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Send Your Component Drawing for a Cycle-Time & Process Study" />
    </>
  );
}
