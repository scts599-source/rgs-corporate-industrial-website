import { CONTACT } from "../data/rgsData";
import Logo from "./Logo";
import { Link } from "react-router-dom";

const link = "text-sm text-white/65 hover:text-white transition-colors text-left";

const MACH = [
  ["AWH CNC Series", "/products/awh"],
  ["IG 1260 / 1260XL", "/products/ig"],
  ["Universal 380x900", "/products/universal"],
  ["SMT Centreless Grinders", "/products/centreless"],
];
const SERV = [
  ["Machine Reconditioning", "/services/remanufacturing-retrofitting"],
  ["CNC Retrofitting", "/services/remanufacturing-retrofitting"],
  ["Automation", "/services/remanufacturing-retrofitting#automation"],
  ["Job Production", "/services/job-production"],
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white border-t border-white/12">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10 py-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo tone="light" className="h-11 w-auto" />
          <p className="mt-5 font-heading font-bold text-[15px] leading-snug">
            Renuka Grinding Solutions
            <span className="block font-sans font-normal text-white/60 text-sm mt-0.5">(A Unit of Renuka Engineering Service)</span>
          </p>
          <p className="mt-4 font-mono font-semibold text-[10.5px] tracking-widest text-signal">REGISTERED WORKS</p>
          <p className="mt-1.5 text-sm text-white/65 leading-relaxed">{CONTACT.address}</p>
        </div>

        <div>
          <h4 className="font-heading font-bold text-sm tracking-wide mb-5">Grinding Machines</h4>
          <ul className="space-y-3">
            {MACH.map(([l, to]) => (
              <li key={l}>
                <Link to={to} className={link}>
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-sm tracking-wide mb-5">Services &amp; Support</h4>
          <ul className="space-y-3">
            {SERV.map(([l, to]) => (
              <li key={l}>
                <Link to={to} className={link}>
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-sm tracking-wide mb-5">Contact &amp; Exhibitions</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={CONTACT.phone1Href} className="font-mono font-medium text-white/80 hover:text-white">
                {CONTACT.phone1}
              </a>
            </li>
            <li>
              <a href={CONTACT.phone2Href} className="font-mono font-medium text-white/80 hover:text-white">
                {CONTACT.phone2}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="font-mono font-medium text-white/80 hover:text-white break-all">
                {CONTACT.email}
              </a>
            </li>
            <li className="text-white/65 pt-1">IMTEX &amp; ENGIMACH Exhibitor</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/12">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10 py-5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/45">
          <p>© {new Date().getFullYear()} Renuka Grinding Solutions. All rights reserved.</p>
          <p className="font-mono">Bengaluru · India</p>
        </div>
      </div>
    </footer>
  );
}
