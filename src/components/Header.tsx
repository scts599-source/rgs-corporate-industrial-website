import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { NAV_GROUPS } from "../data/rgsData";

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);

  useEffect(() => {
    setOpen(false);
    setDd(null);
    setMobileGroup(null);
  }, [pathname]);

  useEffect(() => {
    if (!dd) return;
    const close = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("[data-dd]")) setDd(null);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [dd]);

  const solid = true;
  const text = "text-navy";
  const isActive = (to: string, items: { to: string }[]) =>
    pathname === to || items.some((i) => pathname === i.to) || (to === "/products" && pathname.startsWith("/products"));

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div
        className={`transition-all duration-300 border-b ${
          solid ? "bg-white border-line" : "bg-navy/25 backdrop-blur-md border-white/10"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10 h-[68px] flex items-center justify-between gap-6">
          <Link to="/" aria-label="RGS – Renuka Grinding Solutions home" className="shrink-0">
            <Logo tone={solid ? "dark" : "light"} className="h-9 sm:h-10" />
          </Link>

          <nav className={`hidden lg:flex items-center gap-7 text-[13.5px] font-medium ${text}`}>
            {NAV_GROUPS.map((g) => (
              <div
                key={g.label}
                className="relative"
                data-dd
                onMouseEnter={() => setDd(g.label)}
                onMouseLeave={() => setDd(null)}
              >
                <button
                  onClick={() => setDd((v) => (v === g.label ? null : g.label))}
                  aria-expanded={dd === g.label}
                  className={`flex items-center gap-1 py-6 hover:text-signal transition-colors ${
                    isActive(g.to, g.items) ? "text-signal" : ""
                  }`}
                >
                  {g.label}
                  <ChevronDown
                    size={15}
                    strokeWidth={1.75}
                    className={`transition-transform ${dd === g.label ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {dd === g.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 -translate-x-1/2 top-full min-w-[260px] bg-white border border-line shadow-xl text-navy"
                    >
                      {g.items.map((it) => (
                        <Link
                          key={it.to + it.label}
                          to={it.to}
                          className="block px-5 py-3 border-b last:border-b-0 border-line hover:bg-mist group"
                        >
                          <span className="block font-heading font-bold text-[14px] leading-tight group-hover:text-signal transition-colors">
                            {it.label}
                          </span>
                          {it.sub && <span className="block font-mono text-[11px] text-slate-500 mt-0.5">{it.sub}</span>}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <Link
              to="/contact"
              className={`hover:text-signal transition-colors ${pathname === "/contact" ? "text-signal" : ""}`}
            >
              Contact Us
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center h-10 px-5 bg-signal hover:bg-[#c90f1a] text-white text-[13px] font-semibold rounded-sm transition-colors"
            >
              Enquire Now
            </Link>
            <button
              className={`lg:hidden w-10 h-10 flex items-center justify-center border rounded-sm ${
                solid ? "border-line text-navy" : "border-white/25 text-white"
              }`}
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>
      <div
        role="note"
        aria-label="SMT partnership announcement"
        className="flex min-h-10 items-center justify-center bg-navy px-4 py-2 text-center text-[11px] font-medium leading-4 text-white sm:text-xs"
      >
        <span>
          <span className="font-bold text-red-300">RGS is allied with SMT</span>
          {" "}(Solitaire Machine Tools Ltd.) for Centerless & Double disc grinding solutions.
        </span>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-white border-b border-line max-h-[calc(100vh-100px)] overflow-y-auto"
          >
            <div className="px-5 py-3 flex flex-col text-navy">
              {NAV_GROUPS.map((g) => (
                <div key={g.label} className="border-b border-line">
                  <button
                    onClick={() => setMobileGroup((v) => (v === g.label ? null : g.label))}
                    className="w-full flex items-center justify-between py-3.5 font-heading font-bold text-[17px]"
                  >
                    {g.label}
                    <ChevronDown
                      size={18}
                      strokeWidth={1.75}
                      className={`transition-transform ${mobileGroup === g.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  {mobileGroup === g.label && (
                    <div className="pb-3 pl-3 flex flex-col">
                      {g.items.map((it) => (
                        <Link key={it.to + it.label} to={it.to} className="py-2.5 text-[15px] text-slate-700">
                          {it.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link to="/contact" className="py-3.5 border-b border-line font-heading font-bold text-[17px]">
                Contact Us
              </Link>
              <Link
                to="/contact"
                className="my-4 h-12 flex items-center justify-center bg-signal text-white font-semibold text-sm rounded-sm"
              >
                Enquire Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
