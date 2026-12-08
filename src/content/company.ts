export const COMPANY = {
  name: "Desmi Equipments Pvt. Ltd.",
  shortName: "Desmi Equipments",
  tagline: "Precision Manufacturing. Trusted Since 1997.",
  established: "1997",
  yearsLabel: "28+ years",
  facility: "23,000 sq. ft.",
  location: "Thane West, Maharashtra, India",
  phone: "+91 98190 09963",
  phoneHref: "+919819009963",
  email: "soumit@desmi.net",
  address: {
    line1: "Kothari Compound, Shed B, No. 3",
    line2: "Manpada Road",
    line3: "Thane West",
    line4: "Maharashtra – 400 610, India",
  },
  description:
    "Manufacturing quality metal enclosures, welded panels and engineered assemblies with a commitment to precision, reliability and customer satisfaction.",
  plusCode: "6XP9+96 Thane, Maharashtra",
  mapCoordinates: "19.2359482,72.9680116",
  mapsUrl: "https://maps.app.goo.gl/Hg6hgxUmetFctYb28",
  mapsQuery: "Desmi Equipments Pvt. Ltd., Kothari Compound, Shed B, No. 3, Manpada Road, Thane West, Maharashtra 400610",
} as const;

export const ADDRESS_LINES = [
  COMPANY.address.line1,
  COMPANY.address.line2,
  COMPANY.address.line3,
  COMPANY.address.line4,
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/projects", label: "Products & Projects" },
  { href: "/quality", label: "Quality" },
  { href: "/clients", label: "Clients" },
] as const;

export const FACTS = [
  { label: "Established", value: "1997" },
  { label: "Manufacturing facility", value: "23,000 sq. ft." },
  { label: "Welding certification", value: "EN 15085-2" },
  { label: "Quality system", value: "ISO 9001:2015" },
] as const;

export type Capability = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
  points: string[];
  image: string;
  alt: string;
  /** "cover" for plant photography, "contain" for product shots on white */
  fit?: "cover" | "contain";
  /** Honest caption describing what the photograph actually shows */
  caption: string;
  video?: string;
};

export const CAPABILITIES: Capability[] = [
  {
    slug: "laser-cutting",
    index: "01",
    title: "Laser Cutting",
    summary: "Accurate profiles and cut-outs cut from sheet metal, ready for forming.",
    detail:
      "Sheet metal is profiled on our laser cutting equipment to the drawing dimensions required for each enclosure, panel or bracket. Cutting and piercing in a single set-up keeps edges consistent before the part moves to bending.",
    points: [
      "Profile and cut-out cutting",
      "Repeatable part geometry",
      "Sheet preparation for forming",
    ],
    image: "/images/laser-cutting.webp",
    alt: "Laser cutting bed with a large steel sheet and operator control screen at the Desmi facility",
    fit: "cover",
    caption: "Shown: laser cutting bed at our Thane West plant",
    video: "/videos/laser-cutting.mp4",
  },
  {
    slug: "cnc-bending",
    index: "02",
    title: "CNC Bending",
    summary: "Controlled forming of panels, folds and enclosure bodies.",
    detail:
      "CNC press braking gives us control over bend angles and dimensions across a production batch. Enclosure bodies, mounting plates and structural channels are formed to the same reference so assemblies fit together on the shop floor.",
    points: [
      "Programmed bend sequences",
      "Consistent angles across batches",
      "Forming of enclosure bodies and panels",
    ],
    image: "/images/medha-hotel-load-frame.webp",
    alt: "Formed and fabricated black steel frame manufactured for Medha Servo Drives",
    fit: "contain",
    caption: "Shown: formed frame for Medha Servo Drives",
    video: "/videos/cnc-bending.mp4",
  },
  {
    slug: "welding-fabrication",
    index: "03",
    title: "Welding & Fabrication",
    summary: "Certified conventional welding of enclosures, bases, frames and panels.",
    detail:
      "Our conventional welding and fabrication bays work to drawing and weld-symbol requirements, certified under EN 15085-2 for railway applications. Fabricated components are checked for dimensional accuracy and dressed for downstream finishing.",
    points: [
      "Conventional welding to EN 15085-2 certification",
      "Enclosure, base and frame fabrication",
      "Dressing and finishing of weld joints",
    ],
    image: "/images/diesel-loco-frame.webp",
    alt: "Welded black steel frame fabricated for a diesel locomotive underframe",
    fit: "contain",
    caption: "Shown: welded frame for a diesel locomotive",
    video: "/videos/industrial-welding.mp4",
  },
  {
    slug: "laser-welding",
    index: "04",
    title: "Laser Welding",
    summary: "Low-distortion joining for visible and precision sheet metal.",
    detail:
      "Laser welding is used where heat input must stay controlled and distortion must be limited, particularly on thin-gauge panels and visible enclosure surfaces. The result is a narrow, clean joint that minimises post-weld finishing.",
    points: [
      "Controlled heat input",
      "Reduced distortion on thin sheet",
      "Clean visible joints",
    ],
    image: "/images/bellows-flange-assembly.webp",
    alt: "Precision fabricated stainless steel flange assembly with bellows section",
    fit: "contain",
    caption: "Shown: fabricated stainless flange assembly",
  },
  {
    slug: "metal-enclosures",
    index: "05",
    title: "Metal Enclosure Manufacturing",
    summary: "Industrial enclosures, cabinets and panel bodies built to drawing.",
    detail:
      "We manufacture sheet metal enclosures for electrical, traction and process equipment, including panels, frames, doors and internal mounting structures. Parts are produced to customer drawings and supplied ready for assembly.",
    points: [
      "Enclosures and control cabinets",
      "Mounting plates and sub-assemblies",
      "Customer-specific dimensions",
    ],
    image: "/images/progress-rail-gt50-panel.webp",
    alt: "Large grey sheet metal panel cabinets on a blue base, built for the GT50 locomotive programme",
    fit: "cover",
    caption: "Shown: GT50 panel enclosures for Progress Rail",
    video: "/videos/enclosure-welding.mp4",
  },
  {
    slug: "structural-assembly",
    index: "06",
    title: "Assembly & Structural Fabrication",
    summary: "Fabricated structures, frames and assemblies supplied ready to fit.",
    detail:
      "Beyond individual sheet metal parts, we build welded frames and structural assemblies. Components are fitted, aligned, and checked before dispatch so that the assembly arrives ready for integration.",
    points: [
      "Welded structural frames and bases",
      "Sub-assembly build and fit-up",
      "Project-based OEM production runs",
    ],
    image: "/images/diesel-loco-assembly.webp",
    alt: "Welded black frame assembly with yellow-painted equipment housing for a diesel locomotive",
    fit: "cover",
    caption: "Shown: diesel locomotive frame and assembly",
  },
  {
    slug: "sheet-metal-fabrication",
    index: "07",
    title: "Sheet Metal Fabrication & Finishing",
    summary: "End-to-end sheet metal fabrication, grinding, dressing and inspection.",
    detail:
      "Sheet metal components move from blank preparation through forming, weld dressing, surface grinding and dimensional verification before dispatch. Our ISO 9001:2015 quality system governs stage-by-stage checks across the entire shop floor.",
    points: [
      "Sheet metal panel and bracket fabrication",
      "Grinding and surface preparation",
      "Dimensional inspection before dispatch",
    ],
    image: "/images/stainless-enclosure-earthing.webp",
    alt: "Stainless steel sheet metal enclosure with latches and earthing strap on packing film",
    fit: "cover",
    caption: "Shown: fabricated stainless enclosure with earthing",
  },
];

export type ShopFloorVideoItem = {
  id: string;
  index: string;
  stage: string;
  title: string;
  description: string;
  videoSrc: string;
  poster: string;
  capabilityHref: string;
};

export const SHOP_FLOOR_VIDEOS: ShopFloorVideoItem[] = [
  {
    id: "laser-cutting",
    index: "01",
    stage: "Profiling",
    title: "CNC Laser Cutting",
    description:
      "Nested sheet metal profiles and enclosure cut-outs are cut in a single set-up to maintain clean, repeatable edge geometry before forming.",
    videoSrc: "/videos/laser-cutting.mp4",
    poster: "/images/laser-cutting.webp",
    capabilityHref: "/capabilities#laser-cutting",
  },
  {
    id: "cnc-bending",
    index: "02",
    stage: "Forming",
    title: "CNC Press-Brake Bending",
    description:
      "Programmed V-die and punch sequences form consistent folds, return flanges and enclosure bodies across repeat OEM batches.",
    videoSrc: "/videos/cnc-bending.mp4",
    poster: "/images/factory-interior.webp",
    capabilityHref: "/capabilities#cnc-bending",
  },
  {
    id: "industrial-welding",
    index: "03",
    stage: "Welding",
    title: "Structural Welding & Assembly",
    description:
      "Fabricated frames and railway assemblies are welded on shop-floor fixtures under EN 15085-2 certified welding procedures.",
    videoSrc: "/videos/industrial-welding.mp4",
    poster: "/images/diesel-loco-frame.webp",
    capabilityHref: "/capabilities#welding-fabrication",
  },
  {
    id: "enclosure-welding",
    index: "04",
    stage: "Enclosures",
    title: "Panel & Enclosure Fabrication",
    description:
      "Sheet metal cabinets, traction panels and junction enclosures are welded, dressed and inspected to customer drawings.",
    videoSrc: "/videos/enclosure-welding.mp4",
    poster: "/images/progress-rail-gt50-panel.webp",
    capabilityHref: "/capabilities#metal-enclosures",
  },
];

export type Project = {
  slug: string;
  customer: string;
  product: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  fit?: "cover" | "contain";
  category_slug: string;
  span: "standard" | "wide" | "tall";
};

export const PROJECTS: Project[] = [
  {
    slug: "parker-hannifin-cng-dispenser",
    customer: "Parker Hannifin",
    product: "CNG Dispenser",
    category: "Sheet metal enclosure",
    category_slug: "metal-enclosures",
    description:
      "Sheet metal enclosures and structural assemblies for Parker Hannifin's CNG dispensing units, built to the safety and dimensional standards of compressed natural gas infrastructure.",
    image: "/images/parker-cng-dispenser-line.webp",
    alt: "Row of finished CNG dispenser cabinets staged on the factory floor",
    fit: "cover",
    span: "wide",
  },
  {
    slug: "bhel-bhopal-igbt-tcc-panel",
    customer: "BHEL Bhopal",
    product: "IGBT TCC Panel",
    category: "Electrical panel enclosure",
    category_slug: "industrial-panels",
    description:
      "Precision-fabricated TCC panel enclosures for BHEL Bhopal's IGBT traction control systems used in electric locomotives.",
    image: "/images/bhel-igbt-tcc-panel.webp",
    alt: "Design render of the IGBT TCC panel enclosure fabricated for BHEL Bhopal",
    fit: "contain",
    span: "standard",
  },
  {
    slug: "medha-servo-drives-hotel-load",
    customer: "Medha Servo Drives",
    product: "Hotel Load for AC Loco",
    category: "Structural fabrication",
    category_slug: "structural-fabrication",
    description:
      "Fabricated structural frames for hotel load converter systems in AC locomotives, assembled to Medha Servo Drives' specifications.",
    image: "/images/medha-hotel-load-frame.webp",
    alt: "Black fabricated steel frame for the hotel load converter of an AC locomotive",
    fit: "contain",
    span: "standard",
  },
  {
    slug: "knorr-bremse-lhb-brake-frame",
    customer: "Knorr-Bremse",
    product: "LHB Brake Frame Assembly",
    category: "Railway fabrication & assembly",
    category_slug: "railway-assemblies",
    description:
      "Fabrication and assembly of LHB compact brake frame systems, manufactured to EN 15085-2 welding standards and supplied as complete sub-assemblies.",
    image: "/images/knorr-bremse-lhb-brake-frame.webp",
    alt: "LHB brake frame assembly with fitted components on a workshop bench",
    fit: "cover",
    span: "wide",
  },
  {
    slug: "progress-rail-gt50-panel",
    customer: "Progress Rail (Caterpillar)",
    product: "GT50 Panel – WDG5 Locomotive",
    category: "Large-format panel assemblies",
    category_slug: "welded-panels",
    description:
      "Large-format sheet metal panel assembly for the GT50 locomotive series (WDG5), supplied to Progress Rail, a Caterpillar company.",
    image: "/images/progress-rail-gt50-panel.webp",
    alt: "Grey GT50 panel cabinets assembled on a blue base",
    fit: "cover",
    span: "standard",
  },
  {
    slug: "siemens-medium-voltage-drive-panel",
    customer: "Siemens",
    product: "Medium Voltage Drive Panel & EMU TCC",
    category: "Electrical enclosures",
    category_slug: "industrial-panels",
    description:
      "Precision-fabricated enclosures and structural assemblies for Siemens medium voltage drive panels and EMU traction control converters.",
    image: "/images/siemens-mv-drive-panel.webp",
    alt: "Grey medium voltage drive panel cabinets with ventilation doors",
    fit: "cover",
    span: "standard",
  },
  {
    slug: "larsen-toubro-control-panel",
    customer: "Larsen & Toubro",
    product: "Control Panel",
    category: "Control panel structures",
    category_slug: "industrial-panels",
    description:
      "Sheet metal enclosures and panel structures for Larsen & Toubro electrical distribution control systems.",
    image: "/images/lt-control-panel.webp",
    alt: "Tall grey electrical distribution control panel with labelled breaker rows",
    fit: "contain",
    span: "standard",
  },
  {
    slug: "rpg-raychem-network-rack",
    customer: "RPG Raychem",
    product: "42U Network Rack & Earthing JV",
    category: "Racks & junction boxes",
    category_slug: "metal-enclosures",
    description:
      "Fabricated 42U network racks and earthing junction boxes for RPG Raychem infrastructure projects.",
    image: "/images/raychem-network-rack.webp",
    alt: "Black 42U network rack frame fabricated for RPG Raychem",
    fit: "contain",
    span: "standard",
  },
];

/** Genuine Desmi product families — drives the header dropdown and /projects anchors. */
export const PRODUCT_CATEGORIES = [
  {
    slug: "metal-enclosures",
    label: "Metal Enclosures",
    summary: "Sheet metal cabinets, dispenser housings and network racks built to drawing.",
    image: "/images/stainless-enclosure-earthing.webp",
    alt: "Stainless steel sheet metal enclosure with latches and earthing strap",
    fit: "cover",
  },
  {
    slug: "welded-panels",
    label: "Welded Panels",
    summary: "Large-format welded panel assemblies for locomotive and traction programmes.",
    image: "/images/progress-rail-gt50-panel.webp",
    alt: "Grey welded GT50 panel cabinets on a blue base",
    fit: "cover",
  },
  {
    slug: "railway-assemblies",
    label: "Railway Assemblies",
    summary: "EN 15085-2 welded brake frames and sub-assemblies for rolling stock.",
    image: "/images/knorr-bremse-lhb-brake-frame.webp",
    alt: "LHB brake frame assembly with fitted components",
    fit: "cover",
  },
  {
    slug: "structural-fabrication",
    label: "Structural Fabrication",
    summary: "Welded frames and underframes supplied ready to fit.",
    image: "/images/diesel-loco-frame.webp",
    alt: "Welded black steel frame for a diesel locomotive underframe",
    fit: "contain",
  },
  {
    slug: "industrial-panels",
    label: "Industrial Panels",
    summary: "Control, drive and traction-converter panel enclosures for OEM electrical systems.",
    image: "/images/siemens-mv-drive-panel.webp",
    alt: "Grey medium voltage drive panel cabinets",
    fit: "cover",
  },
] as const;

/** Real equipment listed in the Desmi company profile. */
export const EQUIPMENT = [
  "Laser Cutting Machine",
  "CNC Bending Machine",
  "Laser Welding Machines",
] as const;

export const FACILITY_GALLERY = [
  {
    src: "/images/factory-interior.webp",
    alt: "Manufacturing floor and laser cutting facility at Desmi Equipments, Thane West",
    title: "Manufacturing floor",
    caption: "Manufacturing floor and laser cutting facility, Thane West",
    className: "lg:col-span-7 lg:row-span-2",
    ratio: "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[28rem]",
  },
  {
    src: "/images/laser-cutting.webp",
    alt: "Laser cutting bed with operator control screen",
    title: "Laser cutting",
    caption: "Laser cutting bed with operator control",
    className: "lg:col-span-5",
    ratio: "aspect-[16/10]",
  },
  {
    src: "/images/knorr-bremse-lhb-brake-frame.webp",
    alt: "Brake frame assembly being built on a workshop bench",
    title: "Assembly & fit-up",
    caption: "LHB brake frame assembly in the workshop",
    className: "lg:col-span-5",
    ratio: "aspect-[16/10]",
  },
] as const;

export const CLIENT_LOGOS = [
  { name: "Medha Servo Drives", logo: "/logos/medha-servo-drives.webp" },
  { name: "Parker", logo: "/logos/parker.webp" },
  { name: "Knorr-Bremse", logo: "/logos/knorr-bremse.webp" },
  { name: "BHEL", logo: "/logos/bhel.webp" },
  { name: "Medha Bogies", logo: "/logos/medha-bogies.webp" },
  { name: "Raychem RPG", logo: "/logos/raychem-rpg.webp" },
  { name: "Nissei ASB", logo: "/logos/nissei-asb.webp" },
  { name: "ABB", logo: "/logos/abb.webp" },
  { name: "Shapoorji Pallonji", logo: "/logos/shapoorji-pallonji.webp" },
  { name: "Progress Rail", logo: "/logos/progress-rail.webp" },
  { name: "Client (K monogram logo)", logo: "/logos/client-k-monogram.webp" },
  { name: "Hirect", logo: "/logos/hirect.webp" },
  { name: "Larsen & Toubro", logo: "/logos/larsen-toubro.webp" },
  { name: "Siemens", logo: "/logos/siemens.webp" },
] as const;

export const CLIENTS = CLIENT_LOGOS.map((client) => client.name);

export const CERTIFICATIONS = [
  {
    code: "EN 15085-2",
    title: "Railway Welding Certification",
    body: "Certification for welding of railway vehicles and components — the standard our welding processes are certified against.",
  },
  {
    code: "ISO 9001:2015",
    title: "Quality Management System",
    body: "Our manufacturing and inspection activities operate under an ISO 9001:2015 quality management system.",
  },
  {
    code: "TÜV Rheinland",
    title: "Certification Body",
    body: "Certification for our welding quality is issued through TÜV Rheinland. Copies are available on request.",
  },
] as const;

export const CERTIFICATE_SCANS = [
  {
    src: "/certificates/cert-iso-3834-welding-quality.webp",
    title: "Welding quality certificate",
    note: "Welding quality requirements of Desmi Equipments (ISO 3834-2)",
  },
  {
    src: "/certificates/cert-tuv-india-letter.webp",
    title: "TÜV India letter",
    note: "Letter from TÜV India Private Limited, 29 Aug 2022",
  },
  {
    src: "/certificates/cert-tuv-rheinland-scope.webp",
    title: "TÜV Rheinland scope of certificate",
    note: "Scope of certificate for welding processes (EN 15085)",
  },
] as const;

export const INDUSTRIES = [
  "Railways & locomotive systems",
  "Energy & power equipment",
  "Industrial automation",
  "Infrastructure & engineering",
  "Electrical panels & switchgear",
  "CNG & process equipment",
] as const;

export const QUALITY_STAGES = [
  {
    index: "01",
    title: "Drawing review",
    description:
      "Customer drawings, tolerances and weld requirements are reviewed before production begins so the shop floor works to a single approved reference.",
  },
  {
    index: "02",
    title: "Incoming material",
    description:
      "Sheet metal and bought-out items are checked against specification before they enter a production job.",
  },
  {
    index: "03",
    title: "In-process checks",
    description:
      "Cut profiles, bend dimensions and weld fit-up are verified at each operation rather than only at the end of the job.",
  },
  {
    index: "04",
    title: "Final inspection",
    description:
      "Finished enclosures and assemblies are checked dimensionally, visually and for weld quality before packing and dispatch.",
  },
] as const;

export const MILESTONES = [
  {
    year: "1997",
    title: "Desmi Equipments is established",
    description:
      "The company begins manufacturing sheet metal components and welded assemblies for industrial customers in Maharashtra.",
  },
  {
    year: "Growth",
    title: "Enclosures for established OEMs",
    description:
      "Metal enclosure and panel manufacturing expands to serve railway, energy and automation customers with drawing-specific production.",
  },
  {
    year: "Certification",
    title: "EN 15085-2 welding certification",
    description:
      "Welding processes are certified to EN 15085-2 for railway applications, supporting locomotive and rolling stock programmes.",
  },
  {
    year: "Today",
    title: "23,000 sq. ft. manufacturing facility",
    description:
      "Laser cutting, CNC bending, welding and assembly operations are housed under one roof in Thane West, serving repeat OEM production.",
  },
] as const;
