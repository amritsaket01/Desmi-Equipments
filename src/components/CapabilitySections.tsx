"use client";

import { useState } from "react";
import Image from "@/components/SmartImage";
import { Check, Image as ImageIcon, Play } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { Capability } from "@/content/company";

type CapabilitySectionsProps = {
  items: Capability[];
};

function CapabilityMedia({ capability }: { capability: Capability }) {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <figure>
      <div className={`relative aspect-[16/10] w-full overflow-hidden rounded-lg ring-1 ring-silver/60 ${capability.fit === "contain" ? "bg-gradient-to-b from-white to-mist" : "bg-mist"}`}>
        {showVideo && capability.video ? (
          <video
            src={capability.video}
            poster={capability.image}
            autoPlay
            muted
            loop
            playsInline
            controls
            aria-label={`${capability.title} process video`}
            className="h-full w-full object-cover"
          />
        ) : (
          <Image
            src={capability.image}
            alt={capability.alt}
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 58vw"
            className={capability.fit === "contain" ? "object-contain p-8" : "object-cover"}
          />
        )}

        {capability.video ? (
          <button
            type="button"
            onClick={() => setShowVideo((current) => !current)}
            className={`glass-chip absolute right-3 z-10 inline-flex min-h-[2.75rem] items-center gap-2 rounded-md px-4 py-2 font-display text-[0.82rem] font-bold text-navy transition-colors hover:bg-white hover:text-sky-deep ${
              showVideo ? "top-3" : "bottom-3"
            }`}
          >
            {showVideo ? (
              <>
                <ImageIcon className="h-3.5 w-3.5 text-sky" aria-hidden="true" />
                View Photograph
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-sky" aria-hidden="true" />
                Watch Process Video
              </>
            )}
          </button>
        ) : null}
      </div>
      <figcaption className="mt-2.5 flex items-center justify-between gap-4 text-[0.74rem] text-ink/70">
        <span>{showVideo ? `${capability.title} — process video` : capability.caption}</span>
        <span className="font-display font-bold tracking-[0.14em] text-steel uppercase">
          Step {capability.index}
        </span>
      </figcaption>
    </figure>
  );
}

export function CapabilitySections({ items }: CapabilitySectionsProps) {
  return (
    <div className="mt-12 space-y-8 lg:space-y-10">
      {items.map((capability, index) => {
        const reversed = index % 2 === 1;

        return (
          <Reveal
            as="section"
            key={capability.slug}
            className="glass-card scroll-mt-32 p-5 sm:p-7 lg:p-9"
          >
            <div id={capability.slug} className="scroll-mt-32">
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                <div
                  className={`lg:col-span-7 ${reversed ? "lg:order-2" : "lg:order-1"}`}
                >
                  <CapabilityMedia capability={capability} />
                </div>

                <div
                  className={`lg:col-span-5 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  } lg:pt-1`}
                >
                  <p className="flex items-center gap-3 font-display text-[0.72rem] font-bold tracking-[0.2em] text-sky-deep uppercase">
                    <span className="text-steel">{capability.index}</span>
                    <span className="h-px w-6 bg-sky" aria-hidden="true" />
                    Capability
                  </p>
                  <h2 className="mt-3 text-[clamp(1.55rem,2.7vw,2.15rem)] leading-tight">
                    {capability.title}
                  </h2>
                  <p className="mt-4 text-[0.98rem] leading-relaxed text-ink">
                    {capability.detail}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-navy/10 pt-5">
                    {capability.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-[0.94rem]">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-sky-deep"
                          strokeWidth={2.6}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
