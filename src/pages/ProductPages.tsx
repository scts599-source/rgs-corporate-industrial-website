import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, MessageCircle, Phone, Plus } from "lucide-react";
import PageHero from "../components/PageHero";
import ProductListing from "../components/ProductListing";
import SmartImage from "../components/SmartImage";
import CtaBand from "../components/CtaBand";
import Reveal from "../components/Reveal";
import { CONTACT, MACHINES, productPath } from "../data/rgsData";

export function ProductsIndex() {
  return (
    <>
      <PageHero
        eyebrow="PRODUCTS"
        title="Precision CNC Grinding Machines & Services"
        description="Angular wheel head, internal and universal CNC grinders, centreless solutions through our SMT alliance, plus retrofit and AMC support."
        crumbs={[{ label: "Products" }]}
      />
      <ProductListing showHeading={false} />
      <CtaBand />
    </>
  );
}

type TabKey = "specs" | "standard" | "optional";
const TABS: { key: TabKey; label: string }[] = [
  { key: "specs", label: "Technical Specifications" },
  { key: "standard", label: "Standard Accessories" },
  { key: "optional", label: "Optional Accessories" },
];

export function ProductDetail() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const [tab, setTab] = useState<TabKey>("specs");
  const specsRef = useRef<HTMLDivElement>(null);
  const machine = MACHINES.find((m) => m.id === id);

  useEffect(() => {
    setTab("specs");
  }, [id]);

  useEffect(() => {
    if (params.get("view") === "specs") {
      const t = setTimeout(() => specsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
      return () => clearTimeout(t);
    }
  }, [params, id]);

  if (!machine) return <Navigate to="/products" replace />;
  if (machine.id === "recon") return <Navigate to={productPath(machine)} replace />;

  const others = MACHINES.filter((m) => m.id !== machine.id);
  const list = tab === "standard" ? machine.standard : machine.optional;

  return (
    <>
      <PageHero
        eyebrow={machine.tag}
        title={machine.title}
        crumbs={[{ label: "Products", to: "/products" }, { label: machine.title }]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden bg-navy">
              <SmartImage image={machine.image} alt={machine.title} loading="eager" className="w-full h-full object-cover" />
              <span className="absolute top-0 left-0 h-12 w-12 border-t-2 border-l-2 border-signal" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-tech">{machine.models}</p>
            <h2 className="mt-3 font-heading font-bold text-3xl lg:text-4xl leading-tight text-navy">{machine.title}</h2>
            <p className="mt-5 text-slate-600 leading-relaxed text-[16px]">{machine.summary}</p>

            <div className="mt-7 grid grid-cols-2 gap-px bg-line border border-line">
              {machine.specs.slice(0, 4).map((s) => (
                <div key={s.label} className="bg-mist p-4">
                  <p className="text-[11.5px] text-slate-500 font-medium">{s.label}</p>
                  <p className="mt-1 font-mono font-semibold text-[13px] text-navy break-words">{s.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to={`/contact?machine=${machine.id}`}
                className="h-12 px-7 inline-flex items-center justify-center bg-signal hover:bg-red-700 text-white font-semibold text-sm rounded-sm transition-colors"
              >
                Enquire about this product →
              </Link>
              <a
                href={CONTACT.whatsappBase + encodeURIComponent(`Hello RGS Team, I would like to enquire about the ${machine.enquiryLabel}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-6 inline-flex items-center justify-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white font-semibold text-sm rounded-sm transition-colors"
              >
                <MessageCircle size={17} strokeWidth={1.5} /> WhatsApp
              </a>
              <a
                href={CONTACT.phone1Href}
                className="h-12 px-6 inline-flex items-center justify-center gap-2 border border-line text-navy hover:border-navy font-semibold text-sm rounded-sm transition-colors"
              >
                <Phone size={17} strokeWidth={1.5} /> Call
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section ref={specsRef} className="bg-mist py-14 lg:py-20 scroll-mt-28">
        <div className="mx-auto max-w-[1100px] px-5 lg:px-10">
          <Reveal>
            <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-signal">MACHINE SPECIFICATION</p>
            <h2 className="mt-3 font-heading font-bold text-3xl text-navy">{machine.title}</h2>
          </Reveal>
          <div className="mt-8 flex border-b border-line overflow-x-auto">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`relative whitespace-nowrap px-4 sm:px-6 py-3.5 text-sm font-semibold transition-colors ${
                  tab === t.key ? "text-navy" : "text-slate-500 hover:text-navy"
                }`}
              >
                {t.label}
                {tab === t.key && <motion.span layoutId="productTab" className="absolute inset-x-0 -bottom-px h-[2px] bg-signal" />}
              </button>
            ))}
          </div>
          <div className="mt-6 bg-white border border-line">
            {tab === "specs" ? (
              <table className="w-full text-left">
                <tbody>
                  {machine.specs.map((r, i) => (
                    <tr key={r.label} className={i % 2 ? "bg-mist/60" : ""}>
                      <th className="align-top w-[40%] px-4 sm:px-6 py-3.5 text-[13px] font-medium text-slate-500 border-b border-line">
                        {r.label}
                      </th>
                      <td className="px-4 sm:px-6 py-3.5 font-mono font-medium text-[13px] text-navy border-b border-line break-words">
                        {r.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <ul className="divide-y divide-line">
                {list.map((a) => (
                  <li key={a} className="flex items-start gap-3 px-5 sm:px-6 py-4 text-[15px] text-navy">
                    {tab === "standard" ? (
                      <Check size={18} strokeWidth={2} className="text-signal mt-0.5 shrink-0" />
                    ) : (
                      <Plus size={18} strokeWidth={2} className="text-tech mt-0.5 shrink-0" />
                    )}
                    {a}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Specifications are indicative and may be tailored to your component. Confirm the exact configuration with RGS
            engineering at quotation stage.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <h2 className="font-heading font-bold text-2xl text-navy">Explore other products</h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {others.map((m) => (
              <Link
                key={m.id}
                to={productPath(m)}
                className="group border border-line hover:border-navy transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-navy">
                  <SmartImage image={m.image} alt={m.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <p className="p-3.5 font-heading font-bold text-sm text-navy group-hover:text-signal transition-colors">
                  {m.title.replace(" (RGS × SMT Alliance)", "")}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
