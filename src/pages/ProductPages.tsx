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
import { SITE_ASSETS } from "../assets/website";

export function ProductsIndex() {
  return (
    <>
      <PageHero
        eyebrow="PRODUCTS"
        title="Precision CNC Grinding Machines & Services"
        description="Angular wheel head, internal and plain wheel head CNC grinders, centreless grinding, retrofits and AMC support."
        crumbs={[{ label: "Products" }]}
      />
      <ProductListing showHeading={false} />
      <section className="bg-mist py-12">
        <div className="mx-auto max-w-[1100px] px-5 lg:px-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-signal">PRODUCT CATALOGUE</p>
            <h2 className="mt-2 font-heading font-bold text-2xl text-navy">Download the Renuka Grinding Solutions brochure</h2>
          </div>
          <a href={SITE_ASSETS.companyBrochure} download className="inline-flex h-12 items-center justify-center bg-navy px-6 text-sm font-semibold text-white hover:bg-signal transition-colors">
            Download company brochure (76 MB PDF)
          </a>
        </div>
      </section>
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
  const [activeImage, setActiveImage] = useState(0);
  const specsRef = useRef<HTMLDivElement>(null);
  const machine = MACHINES.find((m) => m.id === id);

  useEffect(() => {
    setTab("specs");
    setActiveImage(0);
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
  const gallery = machine.gallery?.length ? machine.gallery : [machine.image];
  const selectedImage = gallery[activeImage] ?? gallery[0];

  return (
    <>
      <PageHero
        eyebrow={machine.tag}
        title={machine.title}
        crumbs={[{ label: "Products", to: "/products" }, { label: machine.title }]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <Reveal delay={0.1}>
            <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-tech">{machine.models}</p>
            <h2 className="mt-3 font-heading font-bold text-3xl lg:text-4xl leading-tight text-navy">{machine.title}</h2>
            <p className="mt-5 text-slate-600 leading-relaxed text-[16px]">{machine.summary}</p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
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

          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden border border-line bg-mist">
              <SmartImage
                image={selectedImage}
                alt={`${machine.title} product image ${activeImage + 1}`}
                loading="eager"
                className="w-full h-full object-contain"
              />
              <span className="absolute top-0 left-0 h-12 w-12 border-t-2 border-l-2 border-signal" />
            </div>
            {gallery.length > 1 && (
              <div className="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-3">
                {gallery.map((image, index) => (
                  <button
                    key={`${machine.id}-image-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`View image ${index + 1} of ${gallery.length} for ${machine.title}`}
                    aria-pressed={activeImage === index}
                    className={`aspect-[4/3] overflow-hidden border bg-mist transition-colors ${
                      activeImage === index ? "border-signal" : "border-line hover:border-navy"
                    }`}
                  >
                    <SmartImage
                      image={image}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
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
            {TABS.filter((t) => t.key === "specs" || (t.key === "standard" ? machine.standard.length > 0 : machine.optional.length > 0)).map((t) => (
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
          {machine.id === "pwh" && (
            <a href={SITE_ASSETS.pwhBrochure} download className="mt-6 inline-flex h-11 items-center border border-navy px-5 text-sm font-semibold text-navy hover:bg-navy hover:text-white transition-colors">
              Download PWH 200x400 brochure
            </a>
          )}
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
                  <SmartImage image={m.image} alt={m.id === "centreless" ? "RGS at IMTEX 2025" : m.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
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
