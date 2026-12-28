import { Fragment, useEffect, useRef, useState } from "react";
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
        description="Angular wheel head, internal and plain wheel head CNC grinders, Centerless & Double disc grinding solutions, retrofits and reconditioning."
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
            Download company brochure (PDF)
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

  const others = MACHINES.filter((m) => m.id !== machine.id && m.id !== "recon");
  const list = tab === "standard" ? machine.standard : machine.optional;
  const gallery = machine.gallery?.length ? machine.gallery : [machine.image];
  const selectedImage = gallery[activeImage] ?? gallery[0];

  return (
    <>
      <section className="bg-white pb-12 pt-[132px] lg:pb-16 lg:pt-[140px]">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-10 grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <div>
            <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-signal">{machine.tag}</p>
            <h1 className="mt-2 font-heading font-bold text-3xl lg:text-[42px] leading-tight text-navy">{machine.title}</h1>
            <div className="my-6 border-t border-line" />
            <h2 className="font-heading font-bold text-2xl text-navy">Product Description</h2>
            <p className="mt-3 text-slate-600 leading-relaxed">{machine.summary}</p>
            <ul className="mt-4 space-y-2.5">
              {machine.specs.slice(0, 4).map((spec) => (
                <Fragment key={spec.label}>
                  <li className="flex gap-2.5 text-sm leading-relaxed text-slate-600">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                    <div className="min-w-0">
                      <strong className="font-semibold text-navy">{spec.label}:</strong> {spec.value}
                    </div>
                  </li>
                  {spec.label === "Process" && machine.rangeProducts && (
                    <li className="flex gap-2.5 text-sm leading-relaxed text-slate-600">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                      <div className="min-w-0">
                        <strong className="font-semibold text-navy">Range of products</strong>
                        <ul className="mt-1 list-disc space-y-1 pl-5">
                          {machine.rangeProducts.map((product) => <li key={product}>{product}</li>)}
                        </ul>
                      </div>
                    </li>
                  )}
                </Fragment>
              ))}
            </ul>

            <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">
              <Link
                to={`/contact?machine=${machine.id}`}
                className="h-12 px-7 inline-flex items-center justify-center bg-signal hover:bg-[#c90f1a] text-white font-semibold text-sm rounded-sm transition-colors"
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
          </div>

          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative aspect-[4/3] min-w-0 flex-1 overflow-hidden rounded-xl bg-mist">
              <SmartImage
                image={selectedImage}
                alt={`${machine.title} product image ${activeImage + 1}`}
                loading="eager"
                className="h-full w-full object-contain p-5 sm:p-8"
              />
            </div>
            {gallery.length > 1 && (
              <div className="grid shrink-0 grid-cols-3 gap-3 lg:w-[76px] lg:grid-cols-1 lg:self-start">
                {gallery.map((image, index) => (
                  <button
                    key={`${machine.id}-image-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`View image ${index + 1} of ${gallery.length} for ${machine.title}`}
                    aria-pressed={activeImage === index}
                    className={`aspect-square overflow-hidden rounded-lg border bg-mist p-1 transition-colors ${
                      activeImage === index ? "border-signal" : "border-line hover:border-navy"
                    }`}
                  >
                    <SmartImage
                      image={image}
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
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
              Download PWH CNC Series brochure
            </a>
          )}
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <h2 className="font-heading font-bold text-2xl text-navy">Explore other products</h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {others.map((m) => (
              <Link
                key={m.id}
                to={productPath(m)}
                className="group border border-line hover:border-navy transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-mist">
                  <SmartImage image={m.image} alt={m.id === "centreless" ? "Centerless grinding machine" : m.title} className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500" />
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
