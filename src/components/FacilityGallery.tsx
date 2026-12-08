"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "@/components/SmartImage";
import { Play, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { EQUIPMENT, FACILITY_GALLERY } from "@/content/company";

type FacilityGalleryProps = {
  /** Resolved on the server; the Plant Tour button only exists when this file does. */
  plantTourSrc: string | null;
};

export function FacilityGallery({ plantTourSrc }: FacilityGalleryProps) {
  const [tourOpen, setTourOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setTourOpen(false);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  }, []);

  useEffect(() => {
    if (!tourOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), video[controls], a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!dialogRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [tourOpen, close]);

  return (
    <div>
      <ul className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-5">
        {FACILITY_GALLERY.map((item, index) => (
          <Reveal as="li" key={item.src} delay={index * 0.08} className={item.className}>
            <figure className="group relative h-full overflow-hidden rounded-lg border border-white/15">
              <div className={`relative w-full ${item.ratio}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="glass-dark absolute inset-x-3 bottom-3 rounded-md px-4 py-3">
                <span className="block font-display text-[0.95rem] font-bold text-white">
                  {item.title}
                </span>
                <span className="block text-[0.82rem] text-white/80">{item.caption}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>

      <div className="mt-8 grid gap-4 lg:grid-cols-12">
        <Reveal className="glass-dark rounded-lg p-6 lg:col-span-8">
          <p className="eyebrow-light">Equipment on the shop floor</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {EQUIPMENT.map((item) => (
              <li
                key={item}
                className="border-l-2 border-champagne/70 pl-3 font-display text-[1.02rem] font-semibold text-white"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="glass-dark flex flex-col justify-center rounded-lg p-6 lg:col-span-4" delay={0.08}>
          <p className="font-display text-[2.2rem] leading-none font-extrabold text-white">
            23,000 <span className="text-[1.1rem] font-bold text-glacier">sq. ft.</span>
          </p>
          <p className="mt-2 text-[0.92rem]">Manufacturing facility, Thane West</p>
          {plantTourSrc ? (
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setTourOpen(true)}
              className="btn-primary mt-5 self-start"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Watch Plant Tour
            </button>
          ) : null}
        </Reveal>
      </div>

      {tourOpen && plantTourSrc ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Desmi plant tour video"
          className="anim-fade-in fixed inset-0 z-[80] flex items-center justify-center bg-navy-900/90 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="relative w-full max-w-5xl overflow-hidden rounded-lg bg-black shadow-2xl">
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close plant tour"
              className="absolute top-3 right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-md bg-white/90 text-navy hover:bg-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <video
              ref={videoRef}
              src={plantTourSrc}
              poster="/images/factory-interior.webp"
              controls
              autoPlay
              playsInline
              preload="none"
              className="aspect-video w-full"
            >
              Your browser does not support embedded video.
            </video>
          </div>
        </div>
      ) : null}
    </div>
  );
}
