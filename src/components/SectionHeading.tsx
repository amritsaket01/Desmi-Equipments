import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

type SectionHeadingProps = {
  index?: string;
  eyebrow: string;
  title: string;
  id?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: { href: string; label: string };
  children?: ReactNode;
  className?: string;
};

/** `tone="dark"` is for headings placed on navy / photographic sections. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  id,
  description,
  align = "left",
  tone = "light",
  action,
  children,
  className = "",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <Reveal className={className}>
      <div
        className={`flex flex-col gap-5 ${
          align === "center"
            ? "items-center text-center"
            : "md:flex-row md:items-end md:justify-between"
        }`}
      >
        <div className="max-w-3xl">
          <p className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
            {index ? (
              <span
                className={`font-display text-[0.78rem] font-bold tracking-[0.12em] ${
                  dark ? "text-white/55" : "text-steel"
                }`}
              >
                {index}
              </span>
            ) : null}
            <span className="rule-gold" aria-hidden="true" />
            <span className={dark ? "eyebrow-light" : "eyebrow"}>{eyebrow}</span>
          </p>
          <h2
            id={id}
            className={`mt-4 text-[clamp(1.85rem,3.5vw,2.75rem)] leading-[1.12] ${
              dark ? "text-white" : "text-navy"
            }`}
          >
            {title}
          </h2>
          {description ? (
            <p
              className={`mt-4 max-w-2xl text-[1.02rem] leading-relaxed ${
                dark ? "text-white/80" : "text-ink"
              }`}
            >
              {description}
            </p>
          ) : null}
        </div>

        {action ? (
          <Link
            href={action.href}
            className={`group inline-flex shrink-0 items-center gap-2 font-display text-[0.92rem] font-bold transition-colors ${
              dark ? "text-glacier hover:text-white" : "text-navy hover:text-sky-deep"
            }`}
          >
            <span className={`border-b pb-0.5 ${dark ? "border-glacier/50" : "border-champagne"}`}>
              {action.label}
            </span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        ) : null}
      </div>
      {children}
    </Reveal>
  );
}
