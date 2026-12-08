import Image from "@/components/SmartImage";
import Link from "next/link";
import { ArrowRight, Check, Cog, Gauge, Handshake } from "lucide-react";
import { CertificationSection } from "@/components/CertificationSection";
import { CapabilityGrid } from "@/components/CapabilityGrid";
import { ClientGrid } from "@/components/ClientGrid";
import { CTASection } from "@/components/CTASection";
import { FacilityGallery } from "@/components/FacilityGallery";
import { Hero } from "@/components/Hero";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CAPABILITIES, INDUSTRIES, PROJECTS } from "@/content/company";
import { resolveHeroVideo, resolvePlantTourVideo } from "@/lib/media";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Precision Manufacturing. Trusted Since 1997.",
  description:
    "Desmi Equipments Pvt. Ltd. is a metal fabrication manufacturer in Thane West, India: sheet metal enclosures, welded panels and railway assemblies. Laser cutting, CNC bending, EN 15085-2 certified welding and assembly.",
  path: "/",
  image: "/images/og-desmi-facility.webp",
  imageAlt: "Production floor with laser cutting machine at Desmi Equipments, Thane West",
});

const TRUST = [
  { value: "1997", label: "Established" },
  { value: "28+ years", label: "Of manufacturing experience" },
  { value: "EN 15085-2", label: "Certified welding" },
  { value: "Cut · Bend · Weld · Assemble", label: "Manufacturing expertise", small: true },
] as const;

const ABOUT_HIGHLIGHTS = [
  {
    icon: Cog,
    title: "Manufacturing expertise",
    text: "Cutting, forming, welding and assembly under one roof.",
  },
  {
    icon: Gauge,
    title: "Precision engineering",
    text: "Dimensions held to drawing across repeat OEM batches.",
  },
  {
    icon: Handshake,
    title: "Customer-focused production",
    text: "Tailored solutions and dependable delivery schedules.",
  },
];

const HOME_CAPABILITY_ORDER = [
  "laser-cutting",
  "cnc-bending",
  "laser-welding",
  "sheet-metal-fabrication",
  "welding-fabrication",
  "structural-assembly",
];

const WHY_DESMI = [
  {
    title: "Established manufacturing experience",
    description:
      "Operating from Thane West since 1997, with production built around repeat OEM requirements rather than one-off jobs.",
  },
  {
    title: "Advanced fabrication capabilities",
    description:
      "Laser cutting, CNC bending, laser welding and assembly are carried out in-house, keeping dimensions and delivery under one team.",
  },
  {
    title: "Customer-specific engineering",
    description:
      "Enclosures, panels and frames are manufactured to customer drawings, with revisions handled job by job.",
  },
  {
    title: "Quality-focused processes",
    description:
      "Welding is certified under EN 15085-2 within a documented ISO 9001:2015 quality management system.",
  },
  {
    title: "Experience with established OEMs",
    description:
      "Supplying locomotive, energy, automation and infrastructure programmes for customers such as BHEL, Siemens and L&T.",
  },
];

export default function HomePage() {
  const capabilities = HOME_CAPABILITY_ORDER.map((slug) =>
    CAPABILITIES.find((capability) => capability.slug === slug),
  ).filter((capability): capability is (typeof CAPABILITIES)[number] => Boolean(capability));

  return (
    <>
      <Hero video={resolveHeroVideo()} />

      {/* 01 — Trust and experience */}
      <section aria-label="Company at a glance" className="relative border-b border-silver/60 bg-pearl">
        <span className="absolute inset-x-0 top-0 h-px bg-champagne/70" aria-hidden="true" />
        <div className="container-page">
          <dl className="grid grid-cols-2 divide-silver/70 lg:grid-cols-4 lg:divide-x">
            {TRUST.map((item, index) => (
              <Reveal
                key={item.label}
                delay={index * 0.06}
                className={`px-4 py-7 sm:px-8 lg:py-9 ${
                  index < 2 ? "border-b border-silver/60 lg:border-b-0" : ""
                } ${index % 2 === 0 ? "border-r border-silver/60 lg:border-r-0" : ""}`}
              >
                <dd
                  className={`font-display leading-tight font-extrabold text-navy ${
                    "small" in item && item.small
                      ? "text-[1.05rem] sm:text-[1.15rem]"
                      : "text-[1.7rem] sm:text-[2.1rem]"
                  }`}
                >
                  {item.value}
                </dd>
                <dt className="mt-1.5 text-[0.9rem] text-steel">{item.label}</dt>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* 02 — About Desmi */}
      <section className="section" aria-labelledby="about-heading">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <figure>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-mist ring-1 ring-silver/60">
                  <Image
                    src="/images/factory-interior.webp"
                    alt="Desmi manufacturing floor with a laser cutting machine, fabrication areas and overhead cranes"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-0 left-0 h-1.5 w-24 bg-champagne" aria-hidden="true" />
                </div>
                <figcaption className="mt-3 text-[0.88rem] text-steel">
                  Manufacturing floor and laser cutting facility, Thane West, Maharashtra
                </figcaption>
              </figure>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={0.08}>
              <p className="flex items-center gap-3">
                <span className="rule-gold" aria-hidden="true" />
                <span className="eyebrow">About Desmi</span>
              </p>
              <h2
                id="about-heading"
                className="mt-4 text-[clamp(1.85rem,3.4vw,2.7rem)] leading-[1.12]"
              >
                Engineering Experience That Moves Industry Forward.
              </h2>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-graphite">
                Established in 1997, Desmi Equipments specialises in manufacturing metal
                enclosures, welded panels and engineered assemblies for industrial
                applications.
              </p>
              <p className="mt-4 text-[1rem] leading-relaxed text-ink">
                We work from customer drawings, taking sheet metal through cutting, forming,
                welding and assembly in a 23,000 sq. ft. facility in Thane West.
              </p>

              <ul className="mt-8 grid gap-5 sm:grid-cols-3">
                {ABOUT_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="border-t border-silver pt-4">
                      <Icon className="h-6 w-6 text-sky-deep" aria-hidden="true" />
                      <h3 className="mt-3 text-[1rem] leading-snug">{item.title}</h3>
                      <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink">{item.text}</p>
                    </li>
                  );
                })}
              </ul>

              <Link href="/about" className="btn-dark group mt-9">
                Discover Our Company
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — Manufacturing capabilities */}
      <section className="section band" aria-labelledby="capabilities-heading">
        <div className="container-page">
          <SectionHeading
            index="02"
            id="capabilities-heading"
            eyebrow="Manufacturing capabilities"
            title="Precision Across Every Process."
            description="Cutting, forming, welding and assembly for sheet metal enclosures, panels and structural assemblies."
            action={{ href: "/capabilities", label: "View all capabilities" }}
          />
          <CapabilityGrid items={capabilities} />
        </div>
      </section>

      {/* 04 — Products & projects */}
      <section className="section" aria-labelledby="projects-heading">
        <div className="container-page">
          <SectionHeading
            index="03"
            id="projects-heading"
            eyebrow="Products & Projects"
            title="Manufacturing Solutions in Action."
            description="Programmes delivered for railway, energy, automation and infrastructure OEMs."
            action={{ href: "/projects", label: "Explore project portfolio" }}
          />
          <ProjectGallery projects={PROJECTS} variant="compact" />
        </div>
      </section>

      {/* 05 — Manufacturing facility (dark industrial) */}
      <section className="band-navy section" aria-labelledby="facility-heading">
        <div className="blueprint absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
        <div className="container-page">
          <SectionHeading
            index="04"
            tone="dark"
            id="facility-heading"
            eyebrow="Manufacturing facility"
            title="Where Precision Meets Production."
            description="A 23,000 sq. ft. facility in Thane West, built around laser cutting, CNC bending and certified welding."
            action={{ href: "/about", label: "About our facility" }}
          />
          <FacilityGallery plantTourSrc={resolvePlantTourVideo()} />
        </div>
      </section>

      {/* 06 — Quality & certifications */}
      <section className="section band-tint" aria-labelledby="quality-heading">
        <div className="container-page">
          <SectionHeading
            index="05"
            id="quality-heading"
            eyebrow="Quality & Certifications"
            title="Quality Built Into Every Process."
            description="Certified welding, documented inspection and a quality system that follows each job from drawing to dispatch."
            action={{ href: "/quality", label: "Our quality approach" }}
          />
          <CertificationSection heading={false} />
        </div>
      </section>

      {/* 07 — Why choose Desmi */}
      <section className="section" aria-labelledby="why-heading">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <SectionHeading
                  index="06"
                  id="why-heading"
                  eyebrow="Why choose Desmi"
                  title="Built on Experience. Driven by Quality."
                  description="Five reasons procurement and engineering teams keep returning to Desmi Equipments."
                />
                <Link href="/contact" className="btn-primary mt-8">
                  Talk to our team
                </Link>
              </div>
            </div>

            <ol className="lg:col-span-8">
              {WHY_DESMI.map((item, index) => (
                <Reveal as="li" key={item.title} delay={index * 0.04}>
                  <div className="grid gap-3 border-t border-silver py-7 first:border-t-2 first:border-t-champagne sm:grid-cols-[5rem_1fr] sm:gap-6">
                    <span className="font-display text-[2.4rem] leading-none font-extrabold text-glacier">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[1.3rem] leading-snug">{item.title}</h3>
                      <p className="mt-2 max-w-2xl text-[1rem] leading-relaxed text-ink">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 08 — Clients */}
      <section className="section band" aria-labelledby="clients-heading">
        <div className="container-page">
          <SectionHeading
            index="07"
            id="clients-heading"
            eyebrow="Clients"
            title="Trusted by Industry Leaders."
            description="We manufacture for established Indian and international industrial organisations across rail, energy and infrastructure sectors."
            action={{ href: "/clients", label: "About our clients" }}
          />
          <div className="mt-10">
            <ClientGrid compact />
          </div>

          <div className="mt-12 border-t border-silver pt-8">
            <p className="eyebrow-muted">Sectors we manufacture for</p>
            <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
              {INDUSTRIES.map((industry) => (
                <li key={industry} className="flex items-start gap-2.5 text-[1rem]">
                  <Check
                    className="mt-1.5 h-4 w-4 shrink-0 text-sky-deep"
                    strokeWidth={2.6}
                    aria-hidden="true"
                  />
                  {industry}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 09 — Contact CTA (footer follows from layout) */}
      <CTASection />
    </>
  );
}
