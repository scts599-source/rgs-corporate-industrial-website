import { useSearchParams } from "react-router-dom";
import { MapPin } from "lucide-react";
import PageHero from "../components/PageHero";
import ContactBand from "../components/ContactBand";
import Reveal from "../components/Reveal";
import { CONTACT, MACHINES } from "../data/rgsData";

export default function Contact() {
  const [params, setParams] = useSearchParams();
  const id = params.get("machine");
  const selected = MACHINES.find((m) => m.id === id)?.enquiryLabel ?? null;

  return (
    <>
      <PageHero
        eyebrow="CONTACT US"
        title="Talk to RGS Engineering"
        description="Tell us about your component, production goals or machine requirement and our engineering team will be in touch."
        crumbs={[{ label: "Contact Us" }]}
      />
      <ContactBand selected={selected} onClear={() => setParams({})} />
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <Reveal>
            <div className="border border-line bg-mist p-7 sm:p-10 flex flex-col md:flex-row gap-6 md:items-start">
              <MapPin size={28} strokeWidth={1.5} className="text-signal shrink-0" />
              <div>
                <p className="font-mono font-semibold text-[11px] tracking-widest text-signal">REGISTERED WORKS</p>
                <h2 className="mt-2 font-heading font-bold text-2xl text-navy">
                  Renuka Grinding Solutions
                  <span className="block text-base font-sans font-normal text-slate-600 mt-0.5">(A Unit of Renuka Engineering Service)</span>
                </h2>
                <p className="mt-3 text-slate-600 leading-relaxed max-w-2xl">{CONTACT.address}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
