import Link from "next/link";
import { ArrowRight, Handshake, ShieldCheck, Workflow } from "lucide-react";
import { ClientGrid } from "@/components/ClientGrid";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { PROJECTS } from "@/content/company";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Clients",
  description:
    "Desmi Equipments manufactures for Parker Hannifin, BHEL, Medha Servo Drives, Knorr-Bremse, Progress Rail, Siemens, Larsen & Toubro and RPG Raychem.",
  path: "/clients",
  image: "/images/factory-interior.webp",
  imageAlt: "Desmi manufacturing floor",
});

const RELIABILITY_POINTS = [
  {
    icon: ShieldCheck,
    title: "Certified manufacturing",
    description:
      "EN 15085-2 welding certification and an ISO 9001:2015 quality system support railway and industrial supply requirements.",
  },
  {
    icon: Workflow,
    title: "Repeatable production",
    description:
      "Processes are planned around customer drawings so repeat orders hold the same dimensions and finish.",
  },
  {
    icon: Handshake,
    title: "Direct communication",
    description:
      "Enquiries, drawings and delivery questions are handled by the same team that runs the shop floor.",
  },
];

const CLIENT_PROJECTS = PROJECTS.filter((project) =>
  [
    "Parker Hannifin",
    "BHEL Bhopal",
    "Medha Servo Drives",
    "Knorr-Bremse",
    "Progress Rail (Caterpillar)",
    "Siemens",
    "Larsen & Toubro",
    "RPG Raychem",
  ].includes(project.customer),
);

export default function ClientsPage() {
  return (
    <>
      <PageHero
        eyebrow="Clients"
        title="Trusted by industry leaders."
        description="Desmi Equipments manufactures enclosures, panels and welded assemblies for established Indian and international industrial organisations."
        image="/images/hero-poster.webp"
        imageAlt="Desmi manufacturing floor with laser cutting machine"
        imagePosition="70% 50%"
        meta={[
          { label: "Sectors", value: "Railway · Energy" },
          { label: "Customers", value: "Industrial OEMs" },
          { label: "Certification", value: "EN 15085-2" },
          { label: "Location", value: "Thane West" },
        ]}
      />

      <section className="section">
        <div className="container-page">
          <SectionHeading
            index="01"
            eyebrow="Client Organisations"
            title="Organisations we manufacture for."
            description="The companies listed below appear in our company profile. Brand logos are reproduced only from artwork supplied directly by the client."
            action={{ href: "/projects", label: "View project portfolio" }}
          />
          <div className="mt-9">
            <ClientGrid />
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container-page">
          <SectionHeading
            index="02"
            eyebrow="Client Programmes"
            title="What we manufacture for them."
            description="Selected products and assemblies produced against customer drawings."
          />

          <Reveal className="mt-9">
            <div className="glass overflow-x-auto rounded-lg">
              <table className="w-full min-w-[42rem] border-collapse text-left">
                <caption className="sr-only">
                  Client manufacturing programmes supplied by Desmi Equipments
                </caption>
                <thead>
                  <tr className="border-b border-sky/30 bg-white/55 text-navy">
                    <th scope="col" className="px-4 py-3 font-display text-[0.68rem] font-bold tracking-[0.14em] uppercase">
                      Client
                    </th>
                    <th scope="col" className="px-4 py-3 font-display text-[0.68rem] font-bold tracking-[0.14em] uppercase">
                      Product / programme
                    </th>
                    <th scope="col" className="px-4 py-3 font-display text-[0.68rem] font-bold tracking-[0.14em] uppercase">
                      Category
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/10">
                  {CLIENT_PROJECTS.map((project) => (
                    <tr key={project.slug} className="transition-colors hover:bg-white/60">
                      <th scope="row" className="px-4 py-4 align-top font-display text-[0.94rem] font-bold text-navy">
                        {project.customer}
                      </th>
                      <td className="px-4 py-4 align-top text-[0.92rem] text-ink">
                        {project.product}
                      </td>
                      <td className="px-4 py-4 align-top text-[0.86rem] text-ink/80">
                        {project.category}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <p className="mt-3 text-[0.76rem] text-ink/60">
            Programme descriptions are taken from the company profile. Product
            specifications are shared only with the customer concerned.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            index="03"
            eyebrow="Working With Desmi"
            title="What customers rely on."
            description="Procurement teams need predictability. Our operating approach is built around that expectation."
          />

          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {RELIABILITY_POINTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <div className="glass-card glass-card-hover h-full pt-5">
                    <Icon className="h-6 w-6 text-sky" aria-hidden="true" />
                    <h3 className="mt-3 text-[1.08rem] leading-snug">{item.title}</h3>
                    <p className="mt-2 text-[0.93rem] leading-relaxed text-ink">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-navy/10 pt-6">
            <p className="text-[0.92rem] text-ink">
              Looking for a fabrication partner for an OEM programme?
            </p>
            <Link href="/contact" className="link-arrow">
              Talk to our team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Become a Desmi customer."
        description="Share your drawing, quality expectations and volumes. We will confirm whether the requirement fits our manufacturing capabilities before quoting."
        eyebrow="New customer enquiries"
      />
    </>
  );
}
