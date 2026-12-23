import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { CONTACT, MACHINES } from "../data/rgsData";

export default function ContactBand({
  selected,
  onClear,
}: {
  selected: string | null;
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
    const subject = `Enquiry: ${productName}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Company: ${formData.get("company") || "Not provided"}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone") || "Not provided"}`,
      `Product: ${productName}`,
      "",
      "Enquiry:",
      formData.get("message"),
    ].join("\n");

    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="bg-mist py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5"
        >
          <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-signal">CONTACT RGS ENGINEERING</p>
          <h2 className="mt-3 font-heading font-bold text-3xl sm:text-4xl leading-tight text-navy">
            Let&apos;s discuss your grinding requirements
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Tell us about your component, production goals or machine requirement. Our team will get back to you to
            discuss the next steps.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href={CONTACT.phone1Href}
              className="group flex items-center justify-between gap-4 border border-line bg-white p-4 hover:border-navy transition-colors"
            >
              <span className="flex items-center gap-3">
                <Phone size={19} strokeWidth={1.5} className="text-signal" />
                <span>
                  <span className="block text-xs text-slate-500">Call our team</span>
                  <span className="font-mono font-semibold text-navy">{CONTACT.phone1}</span>
                </span>
              </span>
              <ArrowUpRight size={17} className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="group flex items-center justify-between gap-4 border border-line bg-white p-4 hover:border-navy transition-colors"
            >
              <span className="flex items-center gap-3 min-w-0">
                <Mail size={19} strokeWidth={1.5} className="text-signal shrink-0" />
                <span className="min-w-0">
                  <span className="block text-xs text-slate-500">Email us</span>
                  <span className="block font-mono font-semibold text-navy truncate">{CONTACT.email}</span>
                </span>
              </span>
              <ArrowUpRight size={17} className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={CONTACT.whatsappBase + encodeURIComponent(CONTACT.whatsappDefault)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-navy hover:text-signal transition-colors"
            >
              <MessageCircle size={17} strokeWidth={1.5} />
              Message us on WhatsApp
              <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lg:col-span-7 border border-line bg-white p-5 sm:p-8 lg:p-10"
        >
          <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-tech">PRODUCT &amp; SERVICE ENQUIRY</p>
          <h3 className="mt-2 font-heading font-bold text-2xl text-navy">How can we help?</h3>

          <form onSubmit={handleSubmit} className="mt-6 grid sm:grid-cols-2 gap-x-5 gap-y-4">
            <label className="block text-sm font-medium text-navy">
              Your name <span className="text-signal">*</span>
              <input
                name="name"
                autoComplete="name"
                required
                className="mt-1.5 h-11 w-full border border-line bg-white px-3 text-sm text-navy outline-none focus:border-tech"
              />
            </label>
            <label className="block text-sm font-medium text-navy">
              Company
              <input
                name="company"
                autoComplete="organization"
                className="mt-1.5 h-11 w-full border border-line bg-white px-3 text-sm text-navy outline-none focus:border-tech"
              />
            </label>
            <label className="block text-sm font-medium text-navy">
              Email address <span className="text-signal">*</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-1.5 h-11 w-full border border-line bg-white px-3 text-sm text-navy outline-none focus:border-tech"
              />
            </label>
            <label className="block text-sm font-medium text-navy">
              Phone
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                className="mt-1.5 h-11 w-full border border-line bg-white px-3 text-sm text-navy outline-none focus:border-tech"
              />
            </label>
            <label className="block sm:col-span-2 text-sm font-medium text-navy">
              Product or service
              <select
                name="product"
                value={product}
                onChange={(event) => setProduct(event.target.value)}
                className="mt-1.5 h-11 w-full border border-line bg-white px-3 text-sm text-navy outline-none focus:border-tech"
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
            <label className="block sm:col-span-2 text-sm font-medium text-navy">
              How can we help? <span className="text-signal">*</span>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Share your component, machine or service requirements..."
                className="mt-1.5 w-full resize-y border border-line bg-white px-3 py-2.5 text-sm text-navy outline-none placeholder:text-slate-400 focus:border-tech"
              />
            </label>
            <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
              <p className="text-xs text-slate-500">This form opens a new email addressed to {CONTACT.email}.</p>
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 bg-signal px-6 text-sm font-semibold text-white transition-colors hover:bg-red-700"
              >
                Prepare enquiry email
                <ArrowUpRight size={17} />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
