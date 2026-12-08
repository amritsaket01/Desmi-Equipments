import Image from "@/components/SmartImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { ProductCategories } from "@/components/ProductCategories";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { INDUSTRIES, PROJECTS } from "@/content/company";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Products & Projects",
  description:
    "Selected Desmi Equipments manufacturing programmes for Parker Hannifin, BHEL, Medha Servo Drives, Knorr-Bremse, Progress Rail, Siemens, Larsen & Toubro and RPG Raychem.",
  path: "/projects",
  image: "/images/siemens-mv-drive-panel.webp",
  imageAlt: "Grey medium voltage drive panel cabinets fabricated by Desmi Equipments",
});

const PROJECT_STEPS = [
  {
    index: "01",
    title: "Requirement & drawing",
    description:
      "Customer drawing, specification and delivery schedule are studied and clarified before production.",
  },
  {
    index: "02",
    title: "Process planning",
    description:
      "Cutting, forming, welding and finishing operations are sequenced for the component.",
  },
  {
    index: "03",
    title: "Fabrication & assembly",
    description:
      "Sheet metal parts and welded structures are produced in-house to the approved drawing.",
  },
  {
    index: "04",
    title: "Inspection & dispatch",
    description:
      "Components are checked dimensionally and visually, then packed for dispatch.",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products & Projects"
        title="Fabrication programmes for established industrial OEMs."
        description="Sheet metal enclosures, welded panels and structural assemblies manufactured for railway, energy, automation and infrastructure customers."
        image="/images/siemens-mv-drive-panel.webp"
        imageAlt="Grey medium voltage drive panel cabinets fabricated by Desmi Equipments"
        imagePosition="50% 55%"
        meta={[
          { label: "Product focus", value: "Enclosures & panels" },
          { label: "Railway work", value: "EN 15085-2" },
          { label: "Assembly", value: "In-house" },
          { label: "Base", value: "Thane West" },
        ]}
      />

      <section className="section pb-0 lg:pb-0" aria-labelledby="categories-heading">
        <div className="container-page">
          <SectionHeading
            id="categories-heading"
            index="01"
            eyebrow="Product categories"
            title="What we manufacture."
            description="Five product families, each manufactured to customer drawings and supplied ready to assemble or fit."
          />
          <ProductCategories />
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            index="02"
            eyebrow="Selected Programmes"
            title="Engineering solutions across industries."
            description="The programmes below reflect the range of enclosures, panels and structures we manufacture. Select any image to enlarge the view and read the project detail."
            action={{ href: "/contact", label: "Discuss a similar requirement" }}
          />

          <ProjectGallery projects={PROJECTS} variant="full" />
        </div>
      </section>

      <section className="section band">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <SectionHeading
                index="03"
                eyebrow="How We Work"
                title="A clear route from drawing to dispatch."
                description="Every project follows the same disciplined sequence, whatever the size of the order."
              />
              <Link href="/capabilities" className="link-arrow mt-6">
                Review manufacturing capabilities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="mt-8 hidden lg:block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-mist ring-1 ring-silver/60">
                  <Image
                    src="/images/laser-cutting.webp"
                    alt="Laser cutting bed with a steel sheet and operator control screen"
                    fill
                    loading="lazy"
                    sizes="33vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2 text-[0.85rem] text-steel">
                  Laser cutting bed at our Thane West plant.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ol className="grid gap-6 sm:grid-cols-2">
                {PROJECT_STEPS.map((step, index) => (
                  <Reveal as="li" key={step.index} delay={(index % 2) * 0.06}>
                    <div className="glass-card glass-card-hover h-full p-5">
                      <p className="font-display text-[0.72rem] font-bold tracking-[0.16em] text-sky-deep">
                        {step.index}
                      </p>
                      <h3 className="mt-2 text-[1.06rem] leading-snug">{step.title}</h3>
                      <p className="mt-2 text-[0.92rem] leading-relaxed text-ink">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ol>

              <div className="mt-8 glass-soft px-5 py-4">
                <p className="font-display text-[0.66rem] font-bold tracking-[0.16em] text-ink/60 uppercase">
                  Sectors served
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {INDUSTRIES.map((industry) => (
                    <li key={industry} className="text-[0.9rem] text-navy">
                      {industry}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Have a component or assembly to manufacture?"
        description="Send the drawing reference, quantity and delivery expectation. Our team will review the manufacturing route and respond directly."
        eyebrow="Project enquiry"
        primaryLabel="Start a project enquiry"
      />
    </>
  );
}
