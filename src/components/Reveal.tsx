import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <Reveal className="max-w-3xl">
      <p className="font-mono font-semibold text-[11px] tracking-[0.18em] text-signal">{eyebrow}</p>
      <h2 className="mt-4 font-heading font-bold text-[30px] sm:text-4xl lg:text-[42px] leading-[1.08] text-navy">{title}</h2>
      {body && <p className="mt-4 text-slate-600 leading-relaxed text-[16px]">{body}</p>}
    </Reveal>
  );
}
