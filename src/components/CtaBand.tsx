import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function CtaBand({
  title = "Send Your Component Drawing for a Cycle-Time & Process Study",
  cta = "Contact Engineering",
}: {
  title?: string;
  cta?: string;
}) {
  return (
    <section className="bg-signal text-white">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10 py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-[34px] leading-tight max-w-3xl">{title}</h2>
        <Link
          to="/contact"
          className="group shrink-0 inline-flex items-center justify-center gap-2 h-12 px-7 bg-white text-navy font-semibold text-sm rounded-sm hover:bg-navy hover:text-white transition-colors"
        >
          {cta}
          <ArrowRight size={16} strokeWidth={1.75} className="transition-transform group-hover:translate-x-[3px]" />
        </Link>
      </div>
    </section>
  );
}
