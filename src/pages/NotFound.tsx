import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100vh-68px)] items-center overflow-hidden bg-[#101D35] px-5 py-20 text-white sm:px-8">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="grid-overlay absolute inset-0" />
        <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-[#E31825] blur-[140px]" />
      </div>
      <div className="relative mx-auto w-full max-w-[1120px]">
        <p className="font-mono text-xs font-semibold tracking-[0.24em] text-[#E31825]">RGS · RENUKA GRINDING SOLUTIONS</p>
        <p className="mt-8 font-heading text-[clamp(7rem,24vw,17rem)] font-extrabold leading-[0.78] tracking-[-0.09em] text-white">404</p>
        <div className="mt-10 max-w-xl border-l-2 border-[#E31825] pl-5 sm:pl-7">
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">This page is off the path.</h1>
          <p className="mt-4 leading-relaxed text-white/65">
            The page may have moved or the address may be incorrect. Find your way back to RGS or browse our grinding solutions.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="inline-flex h-12 items-center gap-2 rounded-sm bg-[#E31825] px-5 text-sm font-bold text-white transition-colors hover:bg-[#c90f1a]">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <Link to="/products" className="inline-flex h-12 items-center gap-2 rounded-sm border border-white/30 px-5 text-sm font-bold text-white transition-colors hover:bg-white/10">
            Explore products <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
