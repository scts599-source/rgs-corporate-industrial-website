import { useState } from "react";
import logoUrl from "../assets/rgs-logo.png";

// Direct image behind https://ibb.co/v4p7sqBX (used if the bundled copy ever fails).
const REMOTE_LOGO = "https://i.ibb.co/WvZbD53V/Futuristic-Red-RGS-Orbit-Logo.png";

interface Props {
  /** "light" = white text for dark backgrounds, "dark" = navy text for light backgrounds */
  tone?: "light" | "dark";
  className?: string;
}

/** Industrial monogram used only if no logo image can be loaded. */
function Monogram({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="RGS" className={className}>
      <rect width="48" height="48" fill="#DC2626" />
      <circle cx="24" cy="24" r="17" fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.35" />
      <circle cx="24" cy="24" r="10" fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.35" />
      <path d="M0 36 L12 48 L0 48 Z" fill="#0B1120" />
      <text
        x="24"
        y="30"
        textAnchor="middle"
        fontFamily="Manrope, sans-serif"
        fontWeight="800"
        fontSize="17"
        letterSpacing="-0.5"
        fill="#fff"
      >
        RGS
      </text>
    </svg>
  );
}

export default function Logo({ tone = "dark", className = "h-10" }: Props) {
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const text = tone === "light" ? "text-white" : "text-navy";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {stage < 2 ? (
        <img
          src={stage === 0 ? logoUrl : REMOTE_LOGO}
          alt="RGS logo"
          className="h-full w-auto object-contain"
          onError={() => setStage((s) => (s === 0 ? 1 : 2))}
        />
      ) : (
        <Monogram className="h-full w-auto aspect-square" />
      )}
      <span className="block w-[1.5px] h-[70%] bg-signal shrink-0" />
      <span className="flex flex-col justify-center leading-none font-heading uppercase">
        <span className="font-extrabold text-signal text-[10px] sm:text-[11px] tracking-[0.12em]">Renuka</span>
        <span className={`mt-1 font-bold text-[10px] sm:text-[11px] tracking-[0.12em] whitespace-nowrap ${text}`}>
          Grinding Solutions
        </span>
      </span>
    </span>
  );
}
