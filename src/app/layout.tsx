import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { COMPANY, CERTIFICATIONS } from "@/content/company";
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const manrope = localFont({
  src: "../fonts/manrope-latin.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
  fallback: ["Segoe UI", "Arial", "sans-serif"],
});

const inter = localFont({
  src: "../fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Desmi Equipments Pvt. Ltd. | Precision Manufacturing Since 1997",
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "metal fabrication manufacturer",
    "metal enclosure manufacturer in India",
    "welded panels",
    "industrial fabrication",
    "railway fabrication",
    "metal fabrication Thane",
    "sheet metal enclosures manufacturer India",
    "welded assemblies",
    "laser cutting Thane",
    "CNC bending",
    "EN 15085-2 certified fabrication",
    "railway component fabrication",
    "control panel enclosures",
    "Desmi Equipments",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    url: "/",
    title: "Desmi Equipments Pvt. Ltd. | Precision Manufacturing Since 1997",
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/images/og-desmi-facility.webp",
        width: 1200,
        height: 630,
        alt: "Production floor with laser cutting machine at Desmi Equipments, Thane West",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Desmi Equipments Pvt. Ltd. | Precision Manufacturing Since 1997",
    description: DEFAULT_DESCRIPTION,
    images: ["/images/og-desmi-facility.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "manufacturing",
};

export const viewport: Viewport = {
  themeColor: "#0E2238",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: COMPANY.name,
  url: SITE_URL,
  email: COMPANY.email,
  telephone: "+91-98190-09963",
  foundingDate: "1997",
  description: DEFAULT_DESCRIPTION,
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
  areaServed: "India",
  knowsAbout: [
    "Metal fabrication",
    "Sheet metal manufacturing",
    "Industrial enclosures",
    "Welded assemblies",
    "Laser cutting",
    "CNC bending",
    "Laser welding",
  ],
  hasCredential: CERTIFICATIONS.filter((item) => item.code !== "TÜV Rheinland").map(
    (item) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certification",
      name: item.code,
    }),
  ),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${inter.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-bone text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:inline-flex focus:min-h-[2.75rem] focus:items-center focus:bg-sky focus:px-5 focus:font-display focus:text-sm focus:font-bold focus:text-navy"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          // Organization details are supplied by the company profile.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
