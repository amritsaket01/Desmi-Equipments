import type { Metadata } from "next";

/**
 * Update NEXT_PUBLIC_SITE_URL to the live domain when the site is deployed.
 * Absolute URLs are required for canonical tags and social previews.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.desmiequipments.com";

export const SITE_NAME = "Desmi Equipments Pvt. Ltd.";

export const DEFAULT_DESCRIPTION =
  "Established in 1997 in Thane West, Maharashtra, Desmi Equipments manufactures metal enclosures, welded panels and engineered assemblies for railway, energy, infrastructure and industrial OEMs.";

const SOCIAL_IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/images/og-desmi-facility.webp": { width: 1200, height: 630 },
  "/images/factory-interior.webp": { width: 1503, height: 1128 },
  "/images/parker-cng-dispenser-line.webp": { width: 1040, height: 468 },
  "/images/laser-cutting.webp": { width: 960, height: 1280 },
  "/images/siemens-mv-drive-panel.webp": { width: 1167, height: 907 },
};

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  image = "/images/factory-interior.webp",
  imageAlt = "Desmi Equipments manufacturing facility in Thane West, Maharashtra",
}: PageMetaInput): Metadata {
  const imageDimensions = SOCIAL_IMAGE_DIMENSIONS[image];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [{ url: image, ...imageDimensions, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [image],
    },
  };
}
