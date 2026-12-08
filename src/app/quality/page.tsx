import Image from "@/components/SmartImage";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { CertificationSection } from "@/components/CertificationSection";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { QUALITY_STAGES } from "@/content/company";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Quality & Certifications",
  description:
    "Quality commitment at Desmi Equipments: EN 15085-2 welding certification, ISO 9001:2015 quality management, in-process inspection and dimensional verification before dispatch.",
  path: "/quality",
  image: "/images/factory-interior.webp",
  imageAlt: "Desmi manufacturing floor in Thane West",
});

const WELDING_POINTS = [
  "Welding activities are certified to EN 15085-2 for railway applications.",
  "Welds are made to drawing and weld-symbol requirements, then visually examined.",
  "Joints are dressed and finished where the component is visible in service.",
  "Certification copies and scope are shared on request for vendor registration.",
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality"
        title="Quality at every stage."
        description="Certification is only useful when it is visible on the shop floor. Our quality system defines what is checked, by whom, and when a component is released for dispatch."
        image="/images/factory-interior.webp"
        imageAlt="Desmi manufacturing floor with laser cutting machine and fabrication bays"
        imagePosition="75% 55%"
        meta={[
          { label: "Welding certification", value: "EN 15085-2" },
          { label: "Quality system", value: "ISO 9001:2015" },
          { label: "Certification body", value: "TÜV Rheinland" },
          { label: "Inspection", value: "In-process & final" },
        ]}
      />

      {/* Quality commitment */}
      <section className="section">
        <div className="container-page">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                index="01"
                eyebrow="Quality Commitment"
                title="Manufacturing discipline, not just certification."
                description="Desmi Equipments operates a quality management system certified to ISO 9001:2015, with welding certified under EN 15085-2. The practical effect is simple: drawing requirements are reviewed up front, dimensions are checked as the job progresses, and nothing is dispatched without inspection."
              />
              <ul className="mt-7 space-y-3">
                {[
                  "Drawing and specification reviewed before production.",
                  "Process checks during cutting, forming and welding.",
                  "Dimensional and visual inspection before dispatch.",
                  "Certification records maintained and shared on request.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.96rem]">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-sky"
                      strokeWidth={2.6}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-dark mt-8">
                Request certification copies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={0.08}>
              <figure>
                <div className="relative aspect-[16/11] overflow-hidden rounded-lg bg-mist shadow-panel ring-1 ring-white/80">
                  <Image
                    src="/images/stainless-enclosure-earthing.webp"
                    alt="Finished stainless steel enclosure with latches and earthing strap, wrapped for dispatch"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-[0.85rem] text-steel">
                  Finished stainless enclosure with earthing strap, ready for packing.
                </figcaption>
              </figure>

              <div className="mt-6 flex items-start gap-4 glass-card p-5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky/20 to-glacier/30 text-sky-deep">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[0.68rem] font-bold tracking-[0.16em] text-navy uppercase">
                    Verified, not claimed
                  </p>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink">
                    Certificate numbers, scope and validity dates are not reproduced on this
                    website. Please contact our team for verified copies during vendor
                    registration.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section band-tint">
        <div className="container-page">
          <SectionHeading
            index="02"
            eyebrow="Standards & Certifications"
            title="Certified to recognised industrial standards."
            description="Our welding and quality systems are certified against standards recognised by railway and industrial customers."
          />
          <div className="mt-9">
            <CertificationSection heading={false} />
          </div>
        </div>
      </section>

      {/* Process inspection */}
      <section className="section band">
        <div className="container-page">
          <SectionHeading
            index="03"
            eyebrow="Process Inspection"
            title="Four checkpoints between drawing and dispatch."
            description="Inspection is built into the route rather than added at the end. Each stage has a defined check before the component moves forward."
          />

          <ol className="mt-9 grid gap-x-8 gap-y-6 md:grid-cols-2">
            {QUALITY_STAGES.map((stage, index) => (
              <Reveal as="li" key={stage.index} delay={(index % 2) * 0.06}>
                <div className="glass-card glass-card-hover flex h-full gap-4 p-5">
                  <span className="font-display text-[1.3rem] leading-none font-extrabold text-steel">
                    {stage.index}
                  </span>
                  <div>
                    <h3 className="text-[1.06rem] leading-snug">{stage.title}</h3>
                    <p className="mt-1.5 text-[0.93rem] leading-relaxed text-ink">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Welding quality */}
      <section className="section">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-mist shadow-panel ring-1 ring-white/80">
                  <Image
                    src="/images/knorr-bremse-lhb-brake-frame.webp"
                    alt="LHB brake frame assembly manufactured to EN 15085-2 welding standards"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-[0.85rem] text-steel">
                  LHB brake frame assembly for Knorr-Bremse, manufactured to EN 15085-2 welding standards.
                </figcaption>
              </figure>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={0.08}>
              <SectionHeading
                index="04"
                eyebrow="Welding Quality"
                title="Certified welding for railway work."
                description="Our welding certification to EN 15085-2 supports locomotive and rolling stock programmes alongside general industrial fabrication."
              />
              <ul className="mt-7 divide-y divide-navy/10 border-y border-navy/10">
                {WELDING_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 py-3.5 text-[0.94rem]">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-sky"
                      strokeWidth={2.6}
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection
        title="Need our quality documentation?"
        description="Certification copies, inspection practices and vendor registration details can be shared directly with your procurement or quality team."
        eyebrow="Quality enquiry"
        primaryLabel="Contact our team"
      />
    </>
  );
}
