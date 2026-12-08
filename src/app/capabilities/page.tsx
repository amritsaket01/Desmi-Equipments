import Link from "next/link";
import { ArrowRight, ClipboardCheck, Layers, Wrench } from "lucide-react";
import { CapabilitySections } from "@/components/CapabilitySections";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CAPABILITIES, INDUSTRIES } from "@/content/company";
import { publicFileExists } from "@/lib/media";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Manufacturing Capabilities",
  description:
    "Laser cutting, CNC bending, laser and conventional welding, sheet metal fabrication, metal enclosure manufacturing and structural assembly at Desmi Equipments, Thane West.",
  path: "/capabilities",
  image: "/images/laser-cutting.webp",
  imageAlt: "Laser cutting bed at Desmi Equipments",
});

const PROCESS_SUMMARY = [
  {
    icon: Layers,
    title: "Sheet metal to enclosure",
    description:
      "Cut, formed, welded and finished sheet metal components for panels, cabinets and locomotion equipment.",
  },
  {
    icon: Wrench,
    title: "Frames and assemblies",
    description:
      "Welded frames, bases and structural assemblies supplied fitted and aligned, ready for integration.",
  },
  {
    icon: ClipboardCheck,
    title: "Drawing-led production",
    description:
      "Every job is manufactured to the customer drawing, with inspection before packing and dispatch.",
  },
];

export default function CapabilitiesPage() {
  // A "Watch process video" control only appears when the video file really exists.
  const capabilities = CAPABILITIES.map((capability) => ({
    ...capability,
    video:
      capability.video && publicFileExists(capability.video) ? capability.video : undefined,
  }));
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="Sheet metal and welded fabrication under one roof."
        description="From cut sheet to finished assembly, our processes cover laser cutting, CNC bending, welding, enclosure manufacturing and structural fabrication for industrial OEM requirements."
        image="/images/laser-cutting.webp"
        imageAlt="Laser cutting bed with a steel sheet and operator control screen"
        meta={[
          { label: "Cutting", value: "Laser" },
          { label: "Forming", value: "CNC bending" },
          { label: "Welding", value: "EN 15085-2" },
          { label: "Assembly", value: "In-house" },
        ]}
      />

      <section className="section">
        <div className="container-page">
          <SectionHeading
            index="01"
            eyebrow="Process Overview"
            title="Seven processes, one production sequence."
            description="Capabilities are arranged in the order a job actually moves: cutting, forming, welding, finishing and assembly. Each stage is inspected before the next begins."
          />

          <div className="mt-9 grid gap-6 sm:grid-cols-3">
            {PROCESS_SUMMARY.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <div className="h-full glass-card p-5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky/20 to-glacier/30 text-sky-deep">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-[1.04rem] leading-snug">{item.title}</h3>
                    <p className="mt-2 text-[0.92rem] leading-relaxed text-ink">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 glass-card px-5 py-4">
            <p className="text-[0.88rem] text-ink">
              Machine specifications, sheet thickness ranges and monthly capacity are
              confirmed against your drawing before quotation.
            </p>
            <Link href="/contact" className="link-arrow">
              Send a drawing for review
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container-page">
          <SectionHeading
            index="02"
            eyebrow="In Detail"
            title="Manufacturing capabilities"
            description="Each process below is carried out at our Thane West facility. Photographs show our plant and products from the Desmi company profile."
          />

          <nav
            aria-label="Jump to capability"
            className="glass-soft mt-8 flex flex-wrap gap-2 p-3"
          >
            {CAPABILITIES.map((capability) => (
              <a
                key={capability.slug}
                href={`#${capability.slug}`}
                className="glass-chip inline-flex min-h-[2.5rem] items-center gap-2 rounded-full px-4 py-1.5 font-display text-[0.78rem] font-bold text-navy transition-all hover:-translate-y-0.5 hover:bg-white hover:text-sky-deep"
              >
                <span className="text-sky-deep">{capability.index}</span>
                <span>{capability.title}</span>
              </a>
            ))}
          </nav>

          <CapabilitySections items={capabilities} />
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                index="03"
                eyebrow="Applications"
                title="Where our fabrication is used."
                description="Our components are built into equipment that has to work reliably in demanding service conditions."
              />
            </Reveal>
            <Reveal className="lg:col-span-7" delay={0.08}>
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {INDUSTRIES.map((industry) => (
                  <li
                    key={industry}
                    className="flex items-start gap-3 border-b border-navy/10 py-3 text-[0.96rem]"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-sky"
                      aria-hidden="true"
                    />
                    {industry}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link href="/projects" className="btn-dark">
                  Products & projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/quality" className="btn-outline">
                  Quality approach
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to review a fabrication drawing?"
        description="Share your component details and quantities. We will confirm the manufacturing route, inspection points and delivery expectation."
        eyebrow="Capabilities enquiry"
      />
    </>
  );
}
