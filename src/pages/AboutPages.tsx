import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Award, Factory, Handshake, Users } from "lucide-react";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Reveal, { SectionHead } from "../components/Reveal";
import ClientMarquee from "../components/ClientMarquee";
import { StatStrip } from "../components/LegacySection";
import { MILESTONES } from "../data/rgsData";
import { SITE_ASSETS } from "../assets/website";

const ABOUT = "About Us";

export function CompanyProfile() {
  const facts = [
    ["Company", "Renuka Grinding Solutions (A Unit of Renuka Engineering Service)"],
    ["Founder", "Mr. B. Ramappa, ex-Mysore Kirloskar Ltd. (MKL)"],
    ["TEAM EXPERIENCE", "Four Decades of Expertise in Precision CNC Grinding Machine Building."],
    ["R&D", "5 years of dedicated R&D referencing imported machines"],
    ["Registered works", "Bommasandra Industrial Area, Bengaluru – 560099"],
    ["Exhibitions", "IMTEX 2019 · 2023 · 2025 and ENGIMACH 2025"],
  ];
  return (
    <>
      <PageHero
        eyebrow="ABOUT US"
        title="Company Profile"
        description="A Bengaluru machine-tool manufacturer carrying Mysore Kirloskar grinding heritage into modern CNC production."
        crumbs={[{ label: ABOUT }, { label: "Company Profile" }]}
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <SectionHead eyebrow="WHO WE ARE" title="Built Around Precision Manufacturing" />
            <Reveal delay={0.1}>
              <p className="mt-6 text-slate-600 leading-relaxed">
                RGS was founded by Mr. B. Ramappa, formerly of Mysore Kirloskar Ltd. (MKL), with a core team of grinding
                specialists carrying 10 to 40 years of experience. Five years of dedicated R&amp;D, referencing imported
                machines, shaped a range of rigid, repeatable CNC grinders designed for continuous production.
              </p>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Today RGS builds Angular Wheel Head, Internal and Plain Wheel Head CNC grinders, reconditions and retrofits
                machines from Studer to HMT, supports plants through AMC and spares, and offers centreless solutions
                through its strategic alliance with SMT.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <dl className="border border-line divide-y divide-line">
              {facts.map(([k, v]) => (
                <div key={k} className="grid sm:grid-cols-[170px_1fr] gap-1 sm:gap-4 px-5 py-4">
                  <dt className="font-mono font-semibold text-[11px] tracking-widest text-signal uppercase pt-0.5">{k}</dt>
                  <dd className="text-[15px] text-navy">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10 mt-14">
          <StatStrip />
        </div>
        <div className="mx-auto mt-10 max-w-[1440px] px-5 lg:px-10">
          <a href={SITE_ASSETS.companyBrochure} download className="inline-flex h-11 items-center border border-navy px-5 text-sm font-semibold text-navy hover:bg-navy hover:text-white transition-colors">
            Download company brochure
          </a>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function Leadership() {
  const leaders = [
    { name: "Devaraj", role: "Chief Operations Officer", image: SITE_ASSETS.devaraj },
    { name: "Sridhar Hegde", role: "Design Head", image: SITE_ASSETS.sridhar },
    { name: "Subramanya Jade", role: "Technical Head", image: SITE_ASSETS.jade },
  ];
  return (
    <>
      <PageHero
        eyebrow="ABOUT US"
        title="Leadership"
        description="Grinding specialists leading from the shop floor."
        crumbs={[{ label: ABOUT }, { label: "Leadership" }]}
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] bg-navy overflow-hidden flex items-end">
              <img src={SITE_ASSETS.ramappa} alt="B. Ramappa, Managing Director" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
              <div className="relative p-6">
                <p className="font-mono font-semibold text-[11px] tracking-widest text-signal">MANAGING DIRECTOR</p>
                <p className="mt-1 font-heading font-bold text-2xl text-white">Mr. B. Ramappa</p>
                <p className="text-sm text-white/70">Ex-Mysore Kirloskar Ltd. (MKL)</p>
              </div>
              <span className="absolute top-0 left-0 h-12 w-12 border-t-2 border-l-2 border-signal" />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <SectionHead eyebrow="FOUNDER'S VISION" title="Indian grinding machines, built to imported standards" />
            <Reveal delay={0.1}>
              <p className="mt-6 text-slate-600 leading-relaxed">
                Mr. B. Ramappa brings decades of grinding-machine experience from Mysore Kirloskar Ltd. (MKL). He founded
                RGS to prove that rigid, accurate and serviceable CNC grinders can be engineered and built in India —
                and committed five years of R&amp;D, referencing imported machines, before bringing the machines to
                market.
              </p>
              <p className="mt-4 text-slate-600 leading-relaxed">
                He leads a team of specialists with 10 to 40 years of experience in design, assembly, hand-scraping,
                controls and service.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="bg-mist py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <SectionHead eyebrow="LEADERSHIP TEAM" title="Meet the people leading RGS engineering and operations" />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {leaders.map((leader, i) => (
              <Reveal key={leader.name} delay={i * 0.08}>
                <article className="h-full overflow-hidden border border-line bg-white">
                  <img src={leader.image} alt={`${leader.name}, ${leader.role}`} className="aspect-[4/3] w-full object-cover object-top" loading="lazy" />
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-xl text-navy">{leader.name}</h3>
                    <p className="mt-1 font-mono text-xs font-semibold tracking-wide text-signal">{leader.role}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Talk to the engineers who build your machine" cta="Contact Us" />
    </>
  );
}

export function Timeline() {
  const events = [
    { when: "ORIGINS", t: "MKL grinding heritage", d: "Founder Mr. B. Ramappa and RGS specialists build deep grinding-machine expertise at Mysore Kirloskar Ltd." },
    { when: "R&D", t: "Five years of dedicated development", d: "Imported machines used as reference to engineer rigidity, spindle accuracy and CNC control integration." },
    { when: "PRODUCTION", t: "AWH, IG and PWH CNC series", d: "Angular Wheel Head, Internal and Plain Wheel Head grinders enter production at the Bommasandra works." },
    { when: "FIELD PROOF", t: "26+ Tier-1 plant retrofits", d: "Retrofits and reconditioning delivered for leading automotive and engineering plants." },
    { when: "2019", t: "IMTEX 2019", d: "RGS exhibits at IMTEX, India's metal-cutting machine tool show." },
    { when: "2023", t: "IMTEX 2023", d: "Returns to IMTEX with an expanded CNC grinding range." },
    { when: "2025", t: "IMTEX 2025 & ENGIMACH 2025", d: "Exhibits at both IMTEX and ENGIMACH in 2025." },
    { when: "ALLIANCE", t: "Allied with SMT for centreless grinding", d: "RGS is allied with Solitaire Machine Tools Ltd. (SMT), Vadodara, for through-feed and in-feed centreless grinding solutions." },
  ];
  return (
    <>
      <PageHero
        eyebrow="ABOUT US"
        title="Timeline"
        description="From MKL grinding heritage to a full grinding ecosystem."
        crumbs={[{ label: ABOUT }, { label: "Timeline" }]}
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 lg:px-10">
          <ol className="relative border-l border-line ml-3 sm:ml-0">
            {events.map((e, i) => (
              <motion.li
                key={e.t}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className="relative pl-8 sm:pl-12 pb-12 last:pb-0"
              >
                <span className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 bg-signal border-[3px] border-white ring-1 ring-signal" />
                <p className="font-mono font-semibold text-xs tracking-widest text-signal">
                  {String(i + 1).padStart(2, "0")} · {e.when}
                </p>
                <h3 className="mt-2 font-heading font-bold text-xl sm:text-2xl text-navy">{e.t}</h3>
                <p className="mt-2 text-slate-600 leading-relaxed">{e.d}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function Testimonials() {
  const visits = [
    { name: "Bosch", image: SITE_ASSETS.customerBosch },
    { name: "Genau Extrusions", image: SITE_ASSETS.customerGenau },
    { name: "SKF", image: SITE_ASSETS.customerSkf },
    { name: "Toyota Kirloskar Auto Parts", image: SITE_ASSETS.customerToyota },
    { name: "Wipro", image: SITE_ASSETS.customerWipro },
  ];
  const proof = [
    { icon: Factory, k: "30–32 sec", t: "Bearing cup grinding cycle time", d: "A proven benchmark achieved on RGS grinders in production." },
    { icon: Handshake, k: "26+", t: "Tier-1 plant retrofits", d: "Repeat retrofit and AMC relationships with leading manufacturers." },
    { icon: Users, k: "22+ yrs", t: "Grinding expertise", d: "Heritage that customers rely on to keep lines running." },
  ];
  return (
    <>
      <PageHero
        eyebrow="ABOUT US"
        title="Testimonials"
        description="The strongest endorsement is production uptime. Here is the proof behind the RGS name."
        crumbs={[{ label: ABOUT }, { label: "Testimonials" }]}
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <SectionHead eyebrow="PROOF IN PRODUCTION" title="Numbers customers hold us to" />
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {proof.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.08}>
                <div className="h-full border border-line bg-mist p-7">
                  <p.icon size={24} strokeWidth={1.5} className="text-signal" />
                  <p className="mt-5 font-mono font-semibold text-3xl text-navy">{p.k}</p>
                  <h3 className="mt-2 font-heading font-bold text-lg text-navy">{p.t}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <div className="border border-navy bg-navy text-white p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <Award size={26} strokeWidth={1.5} className="text-signal" />
                <h3 className="mt-4 font-heading font-bold text-2xl">Speak to a customer, not a brochure</h3>
                <p className="mt-2 text-white/70 leading-relaxed">
                  Written testimonials and reference calls with plants running RGS machines are available on request.
                </p>
              </div>
              <Link
                to="/contact"
                className="shrink-0 h-12 px-7 inline-flex items-center justify-center bg-signal hover:bg-red-700 text-white font-semibold text-sm rounded-sm transition-colors"
              >
                Request references →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
      <ClientMarquee />
      <section className="bg-mist py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <SectionHead eyebrow="CUSTOMER VISITS" title="On-site with customers" body="Photos from the customer visits supplied with the RGS website materials." />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visits.map((visit, i) => (
              <Reveal key={visit.name} delay={i * 0.06}>
                <figure className="overflow-hidden border border-line bg-white">
                  <img src={visit.image} alt={`RGS customer visit at ${visit.name}`} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                  <figcaption className="p-4 font-heading font-bold text-navy">{visit.name}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line">
          {MILESTONES.map((m) => (
            <div key={m.label} className="bg-white p-6">
              <p className="font-mono font-semibold text-lg text-navy">{m.label}</p>
              <p className="text-sm text-slate-500 mt-1">Exhibitor · {m.sub}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
