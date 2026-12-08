import Image from "@/components/SmartImage";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** CSS object-position, e.g. "50% 40%" */
  imagePosition?: string;
  meta?: readonly { label: string; value: string }[];
  children?: ReactNode;
};

const delay = (value: number) => ({ "--d": `${value}s` }) as CSSProperties;

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imagePosition = "50% 45%",
  meta,
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <div className="hero-settle absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: imagePosition }}
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(14,34,56,0.78) 0%, rgba(14,34,56,0.55) 50%, rgba(14,34,56,0.88) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy/70 via-navy/20 to-transparent"
      />

      <div className="container-page relative pt-32 pb-12 sm:pt-40 sm:pb-16 lg:pt-48 lg:pb-20">
        <nav aria-label="Breadcrumb" className="rise mb-6" style={delay(0.05)}>
          <ol className="flex flex-wrap items-center gap-1.5 text-[0.85rem] text-white/75">
            <li>
              <Link href="/" className="transition-colors hover:text-glacier">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="font-semibold text-glacier">
              {eyebrow}
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          <p className="rise flex items-center gap-3" style={delay(0.12)}>
            <span className="rule-gold" aria-hidden="true" />
            <span className="eyebrow-light">{eyebrow}</span>
          </p>
          <h1
            className="rise mt-4 text-[clamp(2.1rem,4.8vw,3.6rem)] leading-[1.06] font-extrabold tracking-[-0.02em] text-white"
            style={delay(0.22)}
          >
            {title}
          </h1>
          <p
            className="rise mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-white/85"
            style={delay(0.34)}
          >
            {description}
          </p>
          {children ? (
            <div className="rise" style={delay(0.44)}>
              {children}
            </div>
          ) : null}
        </div>

        {meta && meta.length > 0 ? (
          <dl className="glass-dark rise mt-10 grid max-w-4xl grid-cols-2 divide-white/15 rounded-lg sm:grid-cols-4 sm:divide-x" style={delay(0.55)}>
            {meta.map((item) => (
              <div key={item.label} className="px-5 py-4">
                <dt className="font-display text-[0.7rem] font-semibold tracking-[0.08em] text-glacier uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1 font-display text-[1rem] font-bold text-white">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  );
}
