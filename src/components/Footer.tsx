import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { ADDRESS_LINES, COMPANY } from "@/content/company";

const headingClass =
  "font-display text-[0.78rem] font-bold tracking-[0.14em] text-glacier uppercase";
const linkClass = "transition-colors hover:text-white";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-navy text-white/75">
      <div className="blueprint absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <span className="absolute inset-x-0 top-0 h-px bg-champagne/60" aria-hidden="true" />

      <div className="container-page py-10 lg:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:items-start">
          <div className="sm:col-span-2 lg:col-span-5">
            <Link href="/" aria-label="Desmi Equipments — home" className="inline-block">
              <Logo tone="light" />
            </Link>
            <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed">
              Metal fabrication, sheet metal manufacturing and welded assemblies for
              railway, energy, infrastructure and industrial engineering customers.
              Established in Thane West, Maharashtra in 1997.
            </p>
            <p className="mt-4 font-display text-[0.76rem] font-bold tracking-[0.14em] text-glacier uppercase">
              Certifications
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {["EN 15085-2", "ISO 9001:2015", "TÜV Rheinland"].map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-white/20 bg-white/5 px-3 py-1 font-display text-[0.75rem] font-semibold text-white"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:col-span-2 lg:col-span-4 lg:col-start-9">
            <h2 className={headingClass}>Contact</h2>
            <ul className="mt-3 space-y-3 text-[0.92rem]">
              <li>
                <a href={`tel:${COMPANY.phoneHref}`} className={`flex items-start gap-3 ${linkClass}`}>
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                  <span>{COMPANY.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className={`flex items-start gap-3 ${linkClass}`}>
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                  <span className="break-all">{COMPANY.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {ADDRESS_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
            </ul>
            <Link
              href="/contact#enquiry"
              className="mt-4 inline-flex items-center gap-1.5 border-b border-champagne/70 pb-1 font-display text-[0.88rem] font-bold text-white transition-colors hover:border-glacier hover:text-glacier"
            >
              Send an enquiry
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-[0.85rem] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {COMPANY.name} All rights reserved.
          </p>
          <p className="text-white/60">Thane West, Maharashtra, India · Established 1997</p>
        </div>
      </div>
    </footer>
  );
}
