import Image from "@/components/SmartImage";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { COMPANY } from "@/content/company";

type CTASectionProps = {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  eyebrow?: string;
};

export function CTASection({
  title = "Let's Build Something Reliable Together.",
  description = "Discuss your next manufacturing requirement with the Desmi team.",
  primaryLabel = "Request an Enquiry",
  primaryHref = "/contact#enquiry",
  secondaryLabel = "Contact Us",
  secondaryHref = "/contact",
  eyebrow = "Start a conversation",
}: CTASectionProps) {
  return (
    <section className="band-navy overflow-hidden py-20 lg:py-28" aria-labelledby="cta-heading">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Image
          src="/images/factory-interior.webp"
          alt=""
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover object-[50%_60%] opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/60" />
      </div>
      <div className="container-page relative">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-3">
                <span className="rule-gold" aria-hidden="true" />
                <span className="eyebrow-light">{eyebrow}</span>
              </p>
              <h2
                id="cta-heading"
                className="mt-5 max-w-2xl text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] text-white"
              >
                {title}
              </h2>
              <p className="mt-5 max-w-xl text-[1.08rem] leading-relaxed text-white/85">
                {description}
              </p>
            </div>

            <div className="lg:col-span-5 lg:justify-self-end">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href={primaryHref} className="btn-primary group">
                  {primaryLabel}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link href={secondaryHref} className="btn-ghost-light">
                  {secondaryLabel}
                </Link>
              </div>
              <div className="mt-6 flex flex-col gap-2 text-[0.95rem] text-white/85 sm:flex-row sm:gap-6">
                <a
                  href={`tel:${COMPANY.phoneHref}`}
                  className="inline-flex items-center gap-2 py-1 transition-colors hover:text-glacier"
                >
                  <Phone className="h-4 w-4 text-sky" aria-hidden="true" />
                  {COMPANY.phone}
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex items-center gap-2 py-1 transition-colors hover:text-glacier"
                >
                  <Mail className="h-4 w-4 text-sky" aria-hidden="true" />
                  {COMPANY.email}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
