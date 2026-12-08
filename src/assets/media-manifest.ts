/**
 * Central manifest of replaceable media assets served from /public.
 * Replace any file using the same filename to update the site without
 * touching component code. Videos are optional: a video control only
 * appears on the site when its file exists in /public/videos.
 */
export const MEDIA_MANIFEST = {
  videos: {
    heroMp4: "/videos/desmi-hero.mp4",
    heroWebm: "/videos/desmi-hero.webm",
    plantTour: "/videos/desmi-plant-tour.mp4",
  },
  images: {
    heroPoster: "/images/hero-poster.webp",
    factoryInterior: "/images/factory-interior.webp",
    laserCutting: "/images/laser-cutting.webp",
    parkerDispenser: "/images/parker-cng-dispenser.webp",
    parkerDispenserLine: "/images/parker-cng-dispenser-line.webp",
    medhaHotelLoadFrame: "/images/medha-hotel-load-frame.webp",
    bhelTccPanel: "/images/bhel-igbt-tcc-panel.webp",
    knorrBrakeFrame: "/images/knorr-bremse-lhb-brake-frame.webp",
    progressRailPanel: "/images/progress-rail-gt50-panel.webp",
    siemensDrivePanel: "/images/siemens-mv-drive-panel.webp",
    ltControlPanel: "/images/lt-control-panel.webp",
    raychemRack: "/images/raychem-network-rack.webp",
    dieselFrame: "/images/diesel-loco-frame.webp",
    dieselAssembly: "/images/diesel-loco-assembly.webp",
    og: "/images/og-desmi-facility.webp",
  },
} as const;
