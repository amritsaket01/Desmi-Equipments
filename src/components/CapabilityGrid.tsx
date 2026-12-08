import Image from "@/components/SmartImage";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { Capability } from "@/content/company";

type CapabilityGridProps = {
  items: Capability[];
};

/** Asymmetric 12-column rhythm: wide / narrow, narrow / wide, then an even pair. */
const SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

export function CapabilityGrid({ items }: CapabilityGridProps) {
  return (
    <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-7">
      {items.map((capability, index) => {
        const contain = capability.fit === "contain";
        return (
          <Reveal
            as="li"
            key={capability.slug}
            delay={(index % 2) * 0.08}
            className={SPANS[index % SPANS.length]}
          >
            <article className="glass-card glass-card-hover group flex h-full flex-col overflow-hidden">
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden ${
                  contain ? "bg-gradient-to-b from-white to-mist" : "bg-mist"
                }`}
              >
                <Image
                  src={capability.image}
                  alt={capability.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 58vw"
                  className={`transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                    contain ? "object-contain p-6" : "object-cover"
                  }`}
                />
                <span className="glass-chip absolute top-3 left-3 rounded-md px-2.5 py-1 font-display text-[0.75rem] font-bold tracking-[0.1em]">
                  {capability.index}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[1.3rem] leading-snug">
                  <Link
                    href={`/capabilities#${capability.slug}`}
                    className="transition-colors group-hover:text-sky-deep"
                  >
                    {capability.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-[0.98rem] leading-relaxed text-ink">
                  {capability.summary}
                </p>
                <p className="mt-3 text-[0.8rem] text-steel">{capability.caption}</p>
                <Link
                  href={`/capabilities#${capability.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 font-display text-[0.9rem] font-bold text-navy transition-all hover:gap-2.5 hover:text-sky-deep"
                >
                  Process detail
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}
