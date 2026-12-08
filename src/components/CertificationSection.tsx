"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "@/components/SmartImage";
import Link from "next/link";
import { Expand, ShieldCheck, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  CERTIFICATE_SCANS,
  CERTIFICATIONS,
  COMPANY,
} from "@/content/company";

type CertificationSectionProps = {
  heading?: boolean;
  /** Show the scanned certificate documents from the company profile */
  scans?: boolean;
};

export function CertificationSection({ heading = true, scans = true }: CertificationSectionProps) {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setActive(null);
    const trigger = triggerRef.current;
    if (trigger) window.setTimeout(() => trigger.focus(), 0);
  }, []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [active, close]);

  const scan = active !== null ? CERTIFICATE_SCANS[active] : null;

  return (
    <div>
      {heading ? (
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-xl text-[1rem] leading-relaxed text-ink">
            Certification governs how we weld, inspect and release every batch. Verified
            copies of certificates are shared during vendor registration.
          </p>
          <Link href="/contact" className="link-arrow">
            Request certificate copies
          </Link>
        </div>
      ) : null}

      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {CERTIFICATIONS.map((certification, index) => (
          <Reveal as="li" key={certification.code} delay={index * 0.06}>
            <article className="glass-card glass-card-hover flex h-full flex-col border-t-2 border-t-champagne p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-mist text-sky-deep">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="eyebrow mt-5">{certification.code}</p>
              <h3 className="mt-2 text-[1.2rem] leading-snug">{certification.title}</h3>
              <p className="mt-3 flex-1 text-[0.97rem] leading-relaxed text-ink">
                {certification.body}
              </p>
            </article>
          </Reveal>
        ))}
      </ul>

      {scans ? (
        <div className="mt-14">
          <p className="eyebrow-muted">Certificates on file</p>
          <ul className="mt-5 grid gap-5 sm:grid-cols-3">
            {CERTIFICATE_SCANS.map((item, index) => (
              <Reveal as="li" key={item.src} delay={index * 0.06}>
                <button
                  type="button"
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    setActive(index);
                  }}
                  className="glass-card glass-card-hover group block w-full overflow-hidden text-left"
                  aria-label={`Enlarge ${item.title}`}
                >
                  <span className="relative block aspect-[4/3] w-full overflow-hidden bg-mist">
                    <Image
                      src={item.src}
                      alt={`${item.title}: ${item.note}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-contain object-top bg-white transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="glass-chip absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-display text-[0.75rem] font-bold">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      Enlarge
                    </span>
                  </span>
                  <span className="block p-4">
                    <span className="block font-display text-[1rem] font-bold text-navy">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[0.85rem] leading-snug text-steel">
                      {item.note}
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="mt-6 text-[0.85rem] leading-relaxed text-steel">
        Certificate scope and validity are confirmed on the original documents. Contact{" "}
        {COMPANY.email} for verified copies.
      </p>

      {scan ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={scan.title}
          className="anim-fade-in fixed inset-0 z-[80] flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="relative flex max-h-full w-full max-w-xl flex-col overflow-hidden rounded-lg bg-pearl shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-silver/70 px-5 py-3">
              <div>
                <p className="font-display text-[1.05rem] font-bold text-navy">{scan.title}</p>
                <p className="text-[0.82rem] text-steel">{scan.note}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close certificate"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-silver bg-white text-navy hover:border-sky"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative h-[70vh] min-h-[320px] w-full bg-mist">
              <Image
                src={scan.src}
                alt={`${scan.title}: ${scan.note}`}
                fill
                sizes="(max-width: 640px) 100vw, 576px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
