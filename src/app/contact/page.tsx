import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ADDRESS_LINES, CERTIFICATIONS, COMPANY } from "@/content/company";
import { DEFAULT_DESCRIPTION, SITE_URL, pageMetadata } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Contact",
    description:
      "Contact Desmi Equipments Pvt. Ltd. in Thane West, Maharashtra for metal enclosure, sheet metal fabrication and welded assembly enquiries. Phone +91 98190 09963.",
    path: "/contact",
    image: "/images/parker-cng-dispenser-line.webp",
    imageAlt: "Finished CNG dispenser cabinets at Desmi Equipments",
  }),
  other: {
    "contact:phone_number": COMPANY.phone,
    "contact:email": COMPANY.email,
  },
};

const mapSrc = `https://www.google.com/maps?q=${COMPANY.mapCoordinates}&z=17&hl=en&output=embed`;

const mapsLink = COMPANY.mapsUrl;

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#localbusiness`,
  name: COMPANY.name,
  description: DEFAULT_DESCRIPTION,
  telephone: "+91-98190-09963",
  email: COMPANY.email,
  url: `${SITE_URL}/contact`,
  foundingDate: "1997",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${COMPANY.address.line1}, ${COMPANY.address.line2}, ${COMPANY.address.line3}`,
    addressLocality: "Thane West",
    addressRegion: "Maharashtra",
    postalCode: "400610",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.2359482,
    longitude: 72.9680116,
  },
  openingHoursSpecification: [],
  hasMap: mapsLink,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to our manufacturing team."
        description="For fabrication enquiries, drawing reviews and vendor registration, reach us directly by phone or email, or send your requirement through the form below."
        image="/images/parker-cng-dispenser-line.webp"
        imageAlt="Row of finished CNG dispenser cabinets on the Desmi factory floor"
        meta={[
          { label: "Phone", value: COMPANY.phone },
          { label: "Email", value: COMPANY.email },
          { label: "Works", value: "Thane West" },
          { label: "Enquiries", value: "Mon–Sat" },
        ]}
      />

      <section className="section" id="enquiry" aria-labelledby="contact-details-heading">
        <div className="container-page">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">Direct contact</p>
              <h2
                id="contact-details-heading"
                className="mt-3 text-[clamp(1.6rem,2.8vw,2.15rem)] leading-tight"
              >
                Desmi Equipments Pvt. Ltd.
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink">
                Established 1997 · Metal fabrication, sheet metal manufacturing and welded
                assemblies.
              </p>

              <div className="mt-7 divide-y divide-navy/10 border-y border-navy/10">
                <a
                  href={`tel:${COMPANY.phoneHref}`}
                  className="group flex items-start gap-4 py-4 transition-colors hover:bg-white/60"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky/20 to-glacier/30 text-sky-deep">
                    <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-[0.66rem] font-bold tracking-[0.16em] text-ink/60 uppercase">
                      Phone
                    </span>
                    <span className="mt-1 block font-display text-[1.05rem] font-bold text-navy group-hover:text-sky-deep">
                      {COMPANY.phone}
                    </span>
                  </span>
                </a>

                <a
                  href={`mailto:${COMPANY.email}`}
                  className="group flex items-start gap-4 py-4 transition-colors hover:bg-white/60"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky/20 to-glacier/30 text-sky-deep">
                    <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-[0.66rem] font-bold tracking-[0.16em] text-ink/60 uppercase">
                      Email
                    </span>
                    <span className="mt-1 block font-display text-[1.05rem] font-bold text-navy break-all group-hover:text-sky-deep">
                      {COMPANY.email}
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-4 py-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky/20 to-glacier/30 text-sky-deep">
                    <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-display text-[0.66rem] font-bold tracking-[0.16em] text-ink/60 uppercase">
                      Works address
                    </span>
                    <address className="mt-1 text-[0.95rem] leading-relaxed text-navy not-italic">
                      {ADDRESS_LINES.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    <a
                      href={mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block font-display text-[0.8rem] font-bold text-navy underline decoration-sky decoration-2 underline-offset-4 hover:text-sky-deep"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky/20 to-glacier/30 text-sky-deep">
                    <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-display text-[0.66rem] font-bold tracking-[0.16em] text-ink/60 uppercase">
                      Enquiry response
                    </span>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-navy">
                      Enquiries are reviewed by our engineering team on working days. For
                      urgent requirements, please call directly.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 glass-card accent-left px-4 py-4">
                <p className="flex items-center gap-2 font-display text-[0.68rem] font-bold tracking-[0.16em] text-navy uppercase">
                  <ShieldCheck className="h-4 w-4 text-sky" aria-hidden="true" />
                  Certifications
                </p>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-ink">
                  {CERTIFICATIONS.map((item) => item.code).join(" · ")}. Verified copies are
                  available on request for vendor registration.
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <ContactForm />
              <p className="mt-4 text-[0.8rem] leading-relaxed text-ink/65">
                Prefer email? Send your drawing reference to{" "}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="font-semibold text-navy underline decoration-sky decoration-2 underline-offset-2"
                >
                  {COMPANY.email}
                </a>{" "}
                and our team will respond. Please avoid sending confidential drawings through
                the web form.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="map-heading">
        <div className="container-page py-12 lg:py-16">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <p className="eyebrow">Location</p>
              <h2 id="map-heading" className="mt-3 text-[clamp(1.5rem,2.5vw,2rem)] leading-tight">
                Our works at Kothari Compound.
              </h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink">
                Kothari Compound, Shed B, No. 3, Manpada Road, Thane West,
                Maharashtra 400610. Plus Code: 6XP9+96.
                Visits are welcome by prior appointment.
              </p>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline mt-6"
              >
                Get directions
              </a>
            </div>

            <div className="lg:col-span-7">
              <div className="glass relative h-[320px] w-full overflow-hidden rounded-xl sm:h-[380px]">
                <iframe
                  src={mapSrc}
                  title="Google Maps location of Desmi Equipments, Thane West"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale-[35%]"
                  allowFullScreen
                />
              </div>
              <p className="mt-2 text-[0.76rem] text-ink/60">
                Map data © Google. The pin shows the exact location of our works; please
                call ahead for gate directions.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-navy/10 pt-6">
            <p className="text-[0.92rem] text-ink">Looking for our capabilities instead?</p>
            <Link href="/capabilities" className="link-arrow">
              Review manufacturing capabilities
            </Link>
            <Link href="/projects" className="link-arrow">
              View products & projects
            </Link>
            <Link href="/about" className="link-arrow">
              About Desmi
            </Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
    </>
  );
}
