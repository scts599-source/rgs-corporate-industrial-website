import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT, MACHINES } from "../data/rgsData";

export default function ContactBand({
  selected,
  requestDocuments,
  onClear,
}: {
  selected: string | null;
  requestDocuments: boolean;
  onClear: () => void;
}) {
  const selectedId = MACHINES.find((machine) => machine.enquiryLabel === selected)?.id ?? "";
  const [product, setProduct] = useState(selectedId);

  useEffect(() => {
    setProduct(selectedId);
  }, [selectedId]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const productName = MACHINES.find((machine) => machine.id === product)?.enquiryLabel ?? "General enquiry";
    const subject = requestDocuments ? "Request certificates and quality documents" : `Enquiry: ${productName}`;
    const body = [
      `Name: ${formData.get("firstName")} ${formData.get("lastName")}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone") || "Not provided"}`,
      `Product: ${productName}`,
      "",
      "Enquiry:",
      formData.get("message"),
    ].join("\n");

    window.open(
      `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section id="contact" className="relative min-h-[100svh] overflow-hidden bg-navy pb-8 pt-[126px] text-white lg:pb-10 lg:pt-[136px]">
      <div className="absolute inset-0 grid-overlay opacity-[0.06] pointer-events-none" />
      <div className="absolute -right-20 top-0 h-full w-1/2 bg-gradient-to-l from-signal/10 to-transparent pointer-events-none" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-8 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-10">
        <div>
          <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-red-300">CONTACT US</p>
          <h1 className="mt-3 font-heading text-4xl font-bold leading-tight sm:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
            We&apos;re here to support your manufacturing needs with precision and performance.
          </p>

          <div className="mt-7 space-y-3">
            <a
              href={CONTACT.phone1Href}
              className="group flex items-center justify-between gap-4 rounded-lg border border-white/15 bg-white/5 p-3.5 transition-colors hover:border-white/40"
            >
              <span className="flex items-center gap-3">
                <Phone size={18} strokeWidth={1.5} className="text-red-300" />
                <span>
                  <span className="block text-xs text-white/60">Call our team</span>
                  <span className="font-mono font-semibold text-white">{CONTACT.phone1}</span>
                </span>
              </span>
              <ArrowUpRight size={17} className="text-white/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="group flex items-center justify-between gap-4 rounded-lg border border-white/15 bg-white/5 p-3.5 transition-colors hover:border-white/40"
            >
              <span className="flex items-center gap-3 min-w-0">
                <Mail size={18} strokeWidth={1.5} className="shrink-0 text-red-300" />
                <span className="min-w-0">
                  <span className="block text-xs text-white/60">Email us</span>
                  <span className="block truncate font-mono font-semibold text-white">{CONTACT.email}</span>
                </span>
              </span>
              <ArrowUpRight size={17} className="text-white/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={CONTACT.whatsappBase + encodeURIComponent(CONTACT.whatsappDefault)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 pt-1 text-sm font-semibold text-white/85 transition-colors hover:text-white"
            >
              <MessageCircle size={17} strokeWidth={1.5} className="text-red-300" />
              Message us on WhatsApp
              <ArrowUpRight size={15} />
            </a>
            <div className="flex items-start gap-3 border-t border-white/15 pt-4 text-sm leading-relaxed text-white/70">
              <MapPin size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-red-300" />
              <span>{CONTACT.address}</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/20 bg-white p-5 text-navy shadow-2xl sm:p-7 lg:p-8">
          <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-tech">
            {requestDocuments ? "QUALITY DOCUMENT REQUEST" : "PRODUCT & SERVICE ENQUIRY"}
          </p>
          <h2 className="mt-1.5 font-heading text-2xl font-bold text-navy">
            {requestDocuments ? "Request certificates and quality documents" : "Send us an enquiry"}
          </h2>

          <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 sm:gap-x-4">
            <label className="block text-sm font-medium text-navy">
              First name <span className="text-signal">*</span>
              <input
                name="firstName"
                autoComplete="given-name"
                required
                className="mt-1 h-10 w-full rounded-md border border-line bg-white px-3 text-sm text-navy outline-none focus:border-tech"
              />
            </label>
            <label className="block text-sm font-medium text-navy">
              Last name <span className="text-signal">*</span>
              <input
                name="lastName"
                autoComplete="family-name"
                required
                className="mt-1 h-10 w-full rounded-md border border-line bg-white px-3 text-sm text-navy outline-none focus:border-tech"
              />
            </label>
            <label className="block text-sm font-medium text-navy">
              Email address <span className="text-signal">*</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-1 h-10 w-full rounded-md border border-line bg-white px-3 text-sm text-navy outline-none focus:border-tech"
              />
            </label>
            <label className="block text-sm font-medium text-navy">
              Phone <span className="text-signal">*</span>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                className="mt-1 h-10 w-full rounded-md border border-line bg-white px-3 text-sm text-navy outline-none focus:border-tech"
              />
            </label>
            <label className="col-span-2 block text-sm font-medium text-navy">
              Product or service
              <select
                name="product"
                value={product}
                onChange={(event) => setProduct(event.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-line bg-white px-3 text-sm text-navy outline-none focus:border-tech"
              >
                <option value="">Select a product or service (optional)</option>
                {MACHINES.map((machine) => (
                  <option key={machine.id} value={machine.id}>
                    {machine.enquiryLabel}
                  </option>
                ))}
              </select>
              {selected && product && (
                <button
                  type="button"
                  onClick={() => {
                    setProduct("");
                    onClear();
                  }}
                  className="mt-2 text-xs font-semibold text-slate-500 hover:text-signal"
                >
                  Clear selected product
                </button>
              )}
            </label>
            <label className="col-span-2 block text-sm font-medium text-navy">
              Message <span className="text-signal">*</span>
              <textarea
                name="message"
                required
                rows={2}
                defaultValue={
                  requestDocuments
                    ? "Please send me the available certificates, inspection reports and test-grind records."
                    : ""
                }
                placeholder="Share your component, machine or service requirements..."
                className="mt-1 w-full resize-y rounded-md border border-line bg-white px-3 py-2 text-sm text-navy outline-none placeholder:text-slate-400 focus:border-tech"
              />
            </label>
            <div className="col-span-2 flex flex-col gap-2 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] text-slate-500">Opens a new email to {CONTACT.email}.</p>
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-signal px-5 text-sm font-semibold text-white transition-colors hover:bg-[#c90f1a]"
              >
                {requestDocuments ? "Send document request" : "Send enquiry"}
                <ArrowUpRight size={17} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
