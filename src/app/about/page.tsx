import Image from "@/components/SmartImage";
import Link from "next/link";
import { ArrowRight, Compass, Factory, Ruler, Target } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ShopFloorVideo } from "@/components/ShopFloorVideo";
import { publicFileExists } from "@/lib/media";
import { ADDRESS_LINES, COMPANY, MILESTONES, SHOP_FLOOR_VIDEOS } from "@/content/company";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Established in 1997, Desmi Equipments Pvt. Ltd. is a Thane West-based engineering and manufacturing company producing metal enclosures, welded panels and structural assemblies.",
  path: "/about",
  image: "/images/factory-interior.webp",
});

const MISSION_POINTS = [
  "Deliver quality in every fabricated component.",
  "Innovate in process and production planning.",
  "Enhance manufacturing efficiency.",
  "Ensure customer satisfaction through dependable delivery.",
  "Achieve sustainable, long-term growth.",
];

const INFRASTRUCTURE = [
  {
    title: "Cutting & profiling",
    description:
      "Sheet metal is cut to the required profile before forming, keeping the enclosure or panel geometry consistent.",
  },
  {
    title: "CNC forming",
    description:
      "Programmed press braking produces folds, enclosure bodies and mounting plates to drawing dimensions.",
  },
  {
    title: "Welding & fabrication bays",
    description:
      "Welding stations handle enclosure fabrication, frames and structural assemblies under EN 15085-2 certification.",
  },
  {
    title: "Finishing & inspection",
    description:
      "Grinding, dressing and dimensional verification are carried out before components move to packing.",
  },
];

const WORKFLOW = [
  "Drawing & scope review",
  "Sheet cutting",
  "CNC forming",
  "Welding & fabrication",
  "Finishing & inspection",
  "Assembly & dispatch",
];

export default function AboutPage() {
  const shopVideos = SHOP_FLOOR_VIDEOS.filter((video) => publicFileExists(video.videoSrc));
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="An engineering workshop built over three decades."
        description="Desmi Equipments Pvt. Ltd. is a metal fabrication and sheet metal manufacturing company based in Thane West, Maharashtra, serving industrial, railway, energy and infrastructure customers since 1997."
        image="/images/hero-poster.webp"
        imageAlt="Desmi manufacturing facility interior with laser cutting machine and fabrication bays"
        imagePosition="30% 50%"
        meta={[
          { label: "Established", value: "1997" },
          { label: "Facility", value: "23,000 sq. ft." },
          { label: "Location", value: "Thane West" },
          { label: "Certifications", value: "EN 15085-2" },
        ]}
      />

      {/* Company overview */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            index="01"
            eyebrow="Company Overview"
            title="Engineering quality. Manufacturing reliability."
            description="We manufacture what our customers draw: enclosures, welded panels, frames and assemblies produced to specification and delivered on schedule."
          />

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-7">
              <p className="text-[1.02rem] leading-relaxed text-navy">
                Desmi Equipments was established in 1997 as a fabrication workshop serving
                industrial customers in Maharashtra. Over nearly three decades, the company
                has grown into a sheet metal manufacturing partner for railway, power,
                automation and infrastructure organisations, while retaining the working
                discipline of a focused engineering shop.
              </p>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-ink">
                Our work covers metal enclosures, welded panels, structural frames and
                engineered assemblies. Production is organised around customer drawings and
                repeat orders, with cutting, forming, welding, finishing and assembly carried
                out by one team in a 23,000 sq. ft. facility.
              </p>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-ink">
                We do not position ourselves as a general engineering contractor. Our
                strength is disciplined sheet metal and welded fabrication for customers who
                need dimensional consistency, documented quality and a supplier they can
                reach directly.
              </p>

              <div className="mt-8 glass-card accent-left px-5 py-4">
                <p className="font-display text-[0.68rem] font-bold tracking-[0.16em] text-sky-deep uppercase">
                  Registered works
                </p>
                <address className="mt-2 text-[0.95rem] leading-relaxed text-navy not-italic">
                  {ADDRESS_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={0.08}>
              <div className="glass-card">
                <div className="border-b border-white/70 bg-white/45 px-5 py-3 rounded-t-2xl">
                  <p className="font-display text-[0.68rem] font-bold tracking-[0.18em] text-sky-deep uppercase">
                    Company at a glance
                  </p>
                </div>
                <dl className="divide-y divide-navy/10">
                  {[
                    { label: "Company", value: COMPANY.name },
                    { label: "Established", value: "1997" },
                    { label: "Manufacturing facility", value: "23,000 sq. ft." },
                    { label: "Location", value: "Thane West, Maharashtra" },
                    { label: "Welding certification", value: "EN 15085-2" },
                    { label: "Quality system", value: "ISO 9001:2015" },
                    { label: "Core work", value: "Metal enclosures, welded panels, assemblies" },
                  ].map((item) => (
                    <div key={item.label} className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <dt className="font-display text-[0.68rem] font-bold tracking-[0.12em] text-ink/60 uppercase">
                        {item.label}
                      </dt>
                      <dd className="text-[0.92rem] font-semibold text-navy sm:max-w-[58%] sm:text-right">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Company history */}
      <section className="section band">
        <div className="container-page">
          <SectionHeading
            index="02"
            eyebrow="Company History"
            title="Nearly three decades of steady manufacturing growth."
            description="A short account of how the workshop developed — from a fabrication unit in 1997 to a certified supplier for established industrial OEMs."
          />

          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {MILESTONES.map((milestone, index) => (
              <Reveal as="li" key={milestone.year} delay={index * 0.06}>
                <div className="glass-card glass-card-hover h-full pt-5">
                  <p className="font-display text-[0.88rem] font-extrabold tracking-[0.08em] text-sky-deep uppercase">
                    {milestone.year}
                  </p>
                  <h3 className="mt-2 text-[1.04rem] leading-snug">{milestone.title}</h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-ink">
                    {milestone.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Facility & infrastructure */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            index="03"
            eyebrow="Facility & Infrastructure"
            title="A 23,000 sq. ft. facility in Thane West."
            description="Production is arranged by process so that a job moves from cut sheet to finished assembly without leaving the works."
            action={{ href: "/capabilities", label: "See the processes" }}
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-7">
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-mist shadow-panel ring-1 ring-white/80">
                  <Image
                    src="/images/parker-cng-dispenser-line.webp"
                    alt="Row of finished CNG dispenser cabinets staged on the Desmi factory floor"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-[0.76rem] text-ink/60">
                  Finished CNG dispenser cabinets staged on the production floor, Thane West.
                </figcaption>
              </figure>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={0.08}>
              <ul className="divide-y divide-navy/10 border-y border-navy/10">
                {INFRASTRUCTURE.map((item) => (
                  <li key={item.title} className="flex gap-4 py-4">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-sky" aria-hidden="true" />
                    <div>
                      <h3 className="text-[1rem] leading-snug font-semibold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[0.9rem] leading-relaxed text-ink">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <Reveal>
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-mist shadow-panel ring-1 ring-white/80">
                <Image
                  src="/images/knorr-bremse-lhb-brake-frame.webp"
                  alt="LHB brake frame assembly with fitted components on a workshop bench"
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-mist shadow-panel ring-1 ring-white/80">
                <Image
                  src="/images/diesel-loco-assembly.webp"
                  alt="Welded black frame with yellow equipment housing for a diesel locomotive"
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision, mission, values */}
      <section className="relative overflow-hidden band-tint">
        <div className="blueprint absolute inset-0" aria-hidden="true" />
        <div className="container-page relative section">
          <SectionHeading
            index="04"
            eyebrow="Vision & Mission"
            title="What we are building towards."
            description="A clear direction keeps manufacturing decisions consistent across jobs, customers and teams."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
            <Reveal>
              <div className="glass-card glass-card-hover h-full p-6 sm:p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-sky/20 to-glacier/30 text-sky-deep">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[0.72rem] font-bold tracking-[0.2em] text-sky-deep uppercase">
                  Our vision
                </h3>
                <p className="mt-4 font-display text-[1.18rem] leading-relaxed font-semibold text-navy sm:text-[1.32rem]">
                  “To be a trusted leader in manufacturing high-quality metal enclosures and
                  welded panels through continuous growth, innovation, precision and
                  sustainability.”
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="glass-card glass-card-hover h-full p-6 sm:p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-sky/20 to-glacier/30 text-sky-deep">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[0.72rem] font-bold tracking-[0.2em] text-sky-deep uppercase">
                  Our mission
                </h3>
                <ul className="mt-4 space-y-3">
                  {MISSION_POINTS.map((point, index) => (
                    <li key={point} className="flex items-start gap-3 text-ink">
                      <span className="mt-0.5 font-display text-[0.72rem] font-bold text-sky-deep">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.98rem] leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Production environment */}
      <section className="section band">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <figure className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-mist shadow-panel ring-1 ring-white/80">
                  <Image
                    src="/images/laser-cutting.webp"
                    alt="Laser cutting bed with a steel sheet and operator control screen"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute right-4 bottom-4 glass-card accent-left px-4 py-3 shadow-panel">
                  <p className="flex items-center gap-2 font-display text-[0.66rem] font-bold tracking-[0.16em] text-navy uppercase">
                    <Factory className="h-4 w-4 text-sky" aria-hidden="true" />
                    In-house
                  </p>
                  <p className="mt-1 text-[0.82rem] text-ink">Cutting · Forming · Welding</p>
                </div>
              </figure>
            </Reveal>

            <div className="lg:col-span-7">
              <SectionHeading
                index="05"
                eyebrow="Production Environment"
                title="Organised work flow, checked at each stage."
                description="A fabrication job only works when the sequence is respected. Sheet goes in at cutting, moves through forming and welding, and is inspected before dispatch."
              />

              <ol className="mt-8 grid gap-3 sm:grid-cols-2">
                {WORKFLOW.map((step, index) => (
                  <Reveal as="li" key={step} delay={(index % 2) * 0.05}>
                    <div className="flex items-center gap-3 glass-soft px-4 py-3">
                      <span className="font-display text-[0.72rem] font-bold tracking-[0.1em] text-sky-deep">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.92rem] font-medium text-navy">{step}</span>
                    </div>
                  </Reveal>
                ))}
              </ol>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/quality" className="btn-dark">
                  Quality & certifications
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/contact" className="btn-outline">
                  Visit or contact us
                </Link>
              </div>

              <p className="mt-5 flex items-start gap-2 text-[0.82rem] text-ink/70">
                <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-steel" aria-hidden="true" />
                Facility visits are welcome by prior appointment at our Thane West works.
              </p>
            </div>
          </div>

          {shopVideos.length > 0 ? (
          <div className="mt-16 border-t border-navy/10 pt-12">
            <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Shop-Floor Reel</p>
                <h3 className="mt-2 text-[clamp(1.35rem,2.4vw,1.85rem)] leading-tight">
                  Production stages in operation.
                </h3>
              </div>
              <p className="max-w-md text-[0.9rem] leading-relaxed text-ink">
                Switch between profiling, CNC forming, structural welding and enclosure
                fabrication.
              </p>
            </div>
            <ShopFloorVideo items={shopVideos} initialId={shopVideos[0]?.id} />
          </div>
          ) : null}
        </div>
      </section>

      <CTASection
        title="Discuss your next fabrication requirement."
        description="Send us the component, quantity and drawing status — our team will confirm feasibility and respond with the next steps."
        eyebrow="Work with Desmi"
      />
    </>
  );
}
