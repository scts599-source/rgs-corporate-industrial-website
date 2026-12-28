import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { SITE_ASSETS } from "../assets/website";

const SESSION_KEY = "rgs-imtex-2027-poster-shown";

export default function ImtexPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, "true");
      setOpen(true);
    }, 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="RGS at IMTEX 2027"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative flex max-h-[85vh] w-fit max-w-[90vw] items-center justify-center overflow-hidden rounded-sm bg-white shadow-2xl md:max-w-[70vw]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close popup"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy shadow-lg hover:bg-signal hover:text-white transition-colors"
            >
              <X size={22} strokeWidth={2} />
            </button>
            <img
              src={SITE_ASSETS.imtex2027Poster}
              alt="RGS at IMTEX 2027, January 21–27, Hall 5, Stall C-105"
              className="max-h-[85vh] max-w-[90vw] w-auto object-contain md:max-w-[70vw]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
