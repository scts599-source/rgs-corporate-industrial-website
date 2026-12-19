import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle, Phone, X } from "lucide-react";
import { CONTACT } from "../data/rgsData";

export default function ContactBand({
  selected,
  onClear,
}: {
  selected: string | null;
  onClear: () => void;
}) {
  const waText = selected
    ? `Hello RGS Team, I would like to enquire about the ${selected}.`
    : CONTACT.whatsappDefault;
  const waHref = CONTACT.whatsappBase + encodeURIComponent(waText);
  const mailHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    selected ? `Enquiry: ${selected}` : "CNC Grinding Machine Enquiry"
  )}`;

  const btn =
    "group flex items-center justify-between gap-4 p-5 border border-white/15 bg-white/[0.04] hover:bg-white/10 hover:border-white/40 transition-colors rounded-sm";
  const arrow =
    "shrink-0 transition-transform group-hover:translate-x-[3px] group-hover:-translate-y-[3px]";

  return (
    <section id="contact" className="grid lg:grid-cols-2">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="relative bg-signal text-white px-5 sm:px-10 lg:px-16 py-16 lg:py-24 flex flex-col justify-center overflow-hidden"
      >
        <div className="absolute inset-0 grid-overlay opacity-[0.07] pointer-events-none" />
        <div className="relative max-w-xl lg:ml-auto">
          <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-white/80">START A PROCESS STUDY</p>
          <h2 className="mt-4 font-heading font-bold text-[30px] sm:text-4xl lg:text-[44px] leading-[1.06]">
            Send Your Component Drawing for a Cycle-Time &amp; Process Study
          </h2>
          <p className="mt-6 text-white/90 leading-relaxed">
            Share your drawing and tolerance targets. Our engineers benchmark the process against proven results such
            as
            <span className="font-mono font-semibold"> 30–32 sec </span>
            bearing cup grinding cycle times, and revert with a recommended machine, tooling and cycle estimate.
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="bg-navy text-white px-5 sm:px-10 lg:px-16 py-16 lg:py-24"
      >
        <div className="max-w-xl">
          {selected && (
            <div className="mb-5 flex items-center justify-between gap-3 border border-signal/60 bg-signal/10 px-4 py-3 rounded-sm">
              <p className="text-sm">
                <span className="font-mono font-semibold text-[11px] tracking-widest text-signal block mb-0.5">
                  SELECTED PRODUCT
                </span>
                {selected}
              </p>
              <button onClick={onClear} aria-label="Clear selection" className="shrink-0 text-white/60 hover:text-white">
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>
          )}

          <div className="space-y-3">
            <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-white/50">CALL ENGINEERING</p>
            {[
              [CONTACT.phone1Href, CONTACT.phone1],
              [CONTACT.phone2Href, CONTACT.phone2],
            ].map(([href, label]) => (
              <a key={href} href={href} className={btn}>
                <span className="flex items-center gap-4">
                  <Phone size={20} strokeWidth={1.5} className="text-signal" />
                  <span className="font-mono font-semibold text-lg">{label}</span>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.5} className={arrow} />
              </a>
            ))}

            <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-white/50 pt-4">WHATSAPP DRAWING / QUOTE</p>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className={btn}>
              <span className="flex items-center gap-4">
                <MessageCircle size={20} strokeWidth={1.5} className="text-signal" />
                <span className="font-semibold">Chat on WhatsApp</span>
              </span>
              <ArrowUpRight size={18} strokeWidth={1.5} className={arrow} />
            </a>

            <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-white/50 pt-4">EMAIL SPECIFICATION</p>
            <a href={mailHref} className={btn}>
              <span className="flex items-center gap-4 min-w-0">
                <Mail size={20} strokeWidth={1.5} className="text-signal shrink-0" />
                <span className="font-mono font-semibold text-[15px] sm:text-lg truncate">{CONTACT.email}</span>
              </span>
              <ArrowUpRight size={18} strokeWidth={1.5} className={arrow} />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
