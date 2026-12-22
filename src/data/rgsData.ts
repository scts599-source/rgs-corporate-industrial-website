export interface ImgSrc {
  src: string;
  fallback: string;
}

const U = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
const P = (id: string, name?: string) =>
  `https://images.pexels.com/photos/${id}/${name ?? `pexels-photo-${id}`}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200`;
const DRILL = "drill-milling-milling-machine-drilling";

export const IMAGES: Record<string, ImgSrc> = {
  awh: { src: P("20607184"), fallback: U("1581092335397") },
  ig: { src: U("1581092335397"), fallback: P("10406128") },
  universal: { src: P("8956445"), fallback: U("1581091226825") },
  centreless: { src: P("50691", `${DRILL}-50691`), fallback: U("1537462715879") },
  recon: { src: U("1504917595217"), fallback: P("3688262") },
  amc: { src: U("1530124566582"), fallback: P("48799", `${DRILL}-48799`) },
  intro: { src: U("1504917595217", 1400), fallback: P("7018175") },
  engBed: { src: P("48799", `${DRILL}-48799`), fallback: U("1537462715879") },
  engBearing: { src: P("50691", `${DRILL}-50691`), fallback: U("1581092335397") },
  engGuide: { src: P("10406128"), fallback: U("1581091226825") },
  engControls: { src: U("1581092918056"), fallback: P("8956313") },
};

export interface SpecRow {
  label: string;
  value: string;
}

export interface Machine {
  id: string;
  tag: string;
  title: string;
  models: string;
  summary: string;
  image: ImgSrc;
  enquiryLabel: string;
  specs: SpecRow[];
  standard: string[];
  optional: string[];
}

export const MACHINES: Machine[] = [
  {
    id: "awh",
    tag: "AWH · 160x460 / 250x460 / 350x900",
    title: "AWH CNC Grinder",
    models: "160x460 · 250x460 · 350x900",
    summary:
      "2-axis CNC Angular Wheel Head grinder with Hydro-Dynamic Microsphere spindle and 0.001 mm minimum feed for high-volume bearing and auto components.",
    image: IMAGES.awh,
    enquiryLabel: "AWH CNC Grinder (160x460 / 250x460 / 350x900)",
    specs: [
      { label: "Machine type", value: "2-axis CNC Angular Wheel Head Grinder" },
      { label: "Models", value: "160x460 · 250x460 · 350x900" },
      { label: "Max. grinding diameter", value: "150 – 350 mm" },
      { label: "Distance between centres (ABC)", value: "460 – 900 mm" },
      { label: "Grinding wheel", value: "Ø 600 mm × 100 mm width" },
      { label: "Wheel spindle motor", value: "7.5 kW" },
      { label: "Wheel surface speed (CSS)", value: "45 m/sec" },
      { label: "Spindle bearing", value: "Hydro-Dynamic Microsphere bearing" },
      { label: "Minimum incremental feed", value: "0.001 mm" },
      { label: "X & Z guideways", value: "Hand-scraped Turcite / M & V linear guideways" },
      { label: "Machine weight", value: "≈ 4,000 kg" },
      { label: "CNC controls", value: "Fanuc · Siemens · Mitsubishi · Fagor" },
    ],
    standard: [
      "Hydro-Dynamic Microsphere wheel spindle",
      "Automatic wheel balancing unit",
      "Wheel flange & balancing arbor",
      "Servo-driven X & Z axes with ball screws",
      "Centralised ball-screw & spindle oil lubrication",
      "Coolant tank with PBMF filtration",
      "Tool kit & levelling pads",
    ],
    optional: [
      "Auto gauging / in-process gauge",
      "Diamond dresser & CNC profile dressing",
      "Magnetic or hydraulic work-holding",
      "Gantry / robot loader interface",
      "Oil mist extractor",
      "Chiller unit for spindle",
    ],
  },
  {
    id: "ig",
    tag: "IG · 1260 / 1260XL",
    title: "IG CNC Internal Grinder",
    models: "1260 · 1260XL",
    summary:
      "2-axis CNC Internal Grinder with belt or high-frequency spindle up to 105,000 RPM for ID ranges of 6–120 mm on M & V guideways.",
    image: IMAGES.ig,
    enquiryLabel: "IG CNC Internal Grinder (1260 / 1260XL)",
    specs: [
      { label: "Machine type", value: "2-axis CNC Internal Grinder" },
      { label: "Models", value: "1260 · 1260XL" },
      { label: "Grinding ID range", value: "6 – 120 mm" },
      { label: "Max. grinding depth", value: "150 mm" },
      { label: "Swing over table", value: "300 mm" },
      { label: "Belt spindle", value: "20k / 30k / 40k RPM · 5.5 kW" },
      { label: "HF spindle", value: "40,000 – 105,000 RPM" },
      { label: "Workhead swivel", value: "0 – 30°" },
      { label: "Guideways", value: "M & V linear guideways" },
      { label: "Work-holding", value: "Diaphragm chuck ready" },
      { label: "Machine weight", value: "≈ 4,000 kg" },
      { label: "CNC controls", value: "Fanuc · Siemens · Mitsubishi · Fagor" },
    ],
    standard: [
      "Belt-driven internal grinding spindle",
      "Swivelling workhead 0–30°",
      "Diamond dresser attachment",
      "Diaphragm chuck interface plate",
      "Automatic lubrication system",
      "PBMF coolant filtration",
    ],
    optional: [
      "High-frequency spindle (40,000–105,000 RPM)",
      "Diaphragm / collet chuck",
      "Auto gauging with size control",
      "Wheel-wear compensation software",
      "Loader / unloader automation",
      "Mist collector",
    ],
  },
  {
    id: "universal",
    tag: "UNIVERSAL · 380x900",
    title: "Universal CNC Grinder",
    models: "380x900",
    summary:
      "Multi-operation grinder for plunge, traverse, internal, angle, face, taper and profile grinding on a live-cum-dead swivel workhead.",
    image: IMAGES.universal,
    enquiryLabel: "Universal CNC Grinder (380x900)",
    specs: [
      { label: "Operations", value: "Plunge · traverse · internal · angle · face · taper · profile" },
      { label: "Max. grinding diameter", value: "380 mm" },
      { label: "Grinding length", value: "900 mm" },
      { label: "Distance between centres (ABC)", value: "950 mm" },
      { label: "Wheel diameter", value: "400 mm" },
      { label: "Internal attachment", value: "18,000 RPM" },
      { label: "Internal grinding range", value: "15 – 300 mm ID" },
      { label: "Workhead", value: "Live-cum-dead, swivel 0 – 90°" },
      { label: "Machine weight", value: "≈ 5,000 kg" },
      { label: "CNC controls", value: "Fanuc · Siemens · Mitsubishi · Fagor" },
    ],
    standard: [
      "Live-cum-dead centre workhead",
      "Swivelling wheel head / workhead 0–90°",
      "Internal grinding attachment (18,000 RPM)",
      "Wheel flange, balancing arbor & stand",
      "Diamond dresser",
      "Coolant system with PBMF filtration",
    ],
    optional: [
      "Steady rest / follower rest",
      "Auto gauging system",
      "Additional internal spindle set",
      "CNC profile dressing",
      "Oil mist extractor",
      "Spindle chiller",
    ],
  },
  {
    id: "centreless",
    tag: "CENTRELESS · RGS × SMT",
    title: "Centreless Grinding Solutions (RGS × SMT Alliance)",
    models: "Through-feed · In-feed",
    summary:
      "Through-feed and in-feed centreless grinders through RGS's strategic tie-up with SMT (Solitaire Machine Tools Ltd., Vadodara), a 58-year industry leader.",
    image: IMAGES.centreless,
    enquiryLabel: "Centreless Grinding Solutions (RGS × SMT Alliance)",
    specs: [
      { label: "Partner", value: "SMT – Solitaire Machine Tools Ltd., Vadodara" },
      { label: "Partner heritage", value: "58 years in grinding machinery" },
      { label: "Process", value: "Through-feed & in-feed centreless grinding" },
      { label: "Sales & application support", value: "RGS, Bengaluru" },
      { label: "Service & spares", value: "RGS engineering team" },
      { label: "Configuration", value: "Selected per component drawing & volume" },
    ],
    standard: [
      "Application study from component drawing",
      "Machine selection & tooling recommendation",
      "Installation & commissioning support",
      "Operator training",
    ],
    optional: [
      "Auto loaders / feeders",
      "In-process gauging",
      "Automation & conveyor integration",
      "Annual maintenance contract",
    ],
  },
  {
    id: "recon",
    tag: "RETROFIT · RECONDITIONING",
    title: "Reconditioning & CNC Retrofitting",
    models: "Siemens 802D · Fanuc",
    summary:
      "Complete mechanical, electrical and electronic rebuild with Siemens 802D / Fanuc CNC retrofit for Studer, MKL Landis, PMT, HMT and Daewoo machines.",
    image: IMAGES.recon,
    enquiryLabel: "Reconditioning & CNC Retrofitting",
    specs: [
      { label: "Scope", value: "Mechanical, electrical & electronic rebuilding" },
      { label: "CNC retrofit", value: "Siemens 802D / Fanuc" },
      { label: "Grinders", value: "Studer (S45 / S70) · MKL Landis · PMT · HMT" },
      { label: "Other machines", value: "HMT lathes · Daewoo VMCs" },
      { label: "Ball screws", value: "Reconditioning of any length" },
      { label: "Slideways", value: "Hand scraping & Turcite re-lining" },
      { label: "Outcome", value: "Geometric accuracy restored to OEM standards" },
    ],
    standard: [
      "On-site machine health audit",
      "Geometry & alignment inspection",
      "Slideway scraping & re-lining",
      "New drives, motors & CNC system",
      "Test run & acceptance on component",
    ],
    optional: [
      "Spindle re-grinding & bearing replacement",
      "Hydraulic & lubrication overhaul",
      "Guarding & electrical cabinet upgrade",
      "Auto gauging retrofit",
    ],
  },
  {
    id: "amc",
    tag: "AMC · SPARES",
    title: "Annual Maintenance (AMC) & Precision Spares",
    models: "Quarterly PM · Breakdown",
    summary:
      "Quarterly preventive maintenance, breakdown support and OEM-grade mechanical, electrical and hydraulic spares against part numbers, samples or drawings.",
    image: IMAGES.amc,
    enquiryLabel: "Annual Maintenance (AMC) & Precision Spares",
    specs: [
      { label: "Preventive maintenance", value: "Quarterly scheduled visits" },
      { label: "Breakdown support", value: "Priority engineer response" },
      { label: "Spares categories", value: "Mechanical · electrical · hydraulic" },
      { label: "Spares supplied against", value: "Part number · sample · drawing" },
      { label: "Coverage", value: "RGS and other-make grinding machines" },
    ],
    standard: [
      "Quarterly health check report",
      "Lubrication & filter service",
      "Accuracy & alignment verification",
      "Phone & on-site breakdown support",
    ],
    optional: [
      "Critical spares kit stocking",
      "Operator & maintenance training",
      "Spindle exchange programme",
      "Extended multi-year contracts",
    ],
  },
];

export const CATEGORIES = [
  {
    no: "01",
    title: "AWH CNC Series",
    sub: "Angular Wheel Head",
    models: "160x460 / 250x460 / 350x900",
    image: IMAGES.awh,
  },
  {
    no: "02",
    title: "IG CNC Series",
    sub: "Internal Grinders",
    models: "1260 & 1260XL",
    image: IMAGES.ig,
  },
  {
    no: "03",
    title: "Universal CNC",
    sub: "Multi-Operation Grinder",
    models: "380x900",
    image: IMAGES.universal,
  },
  {
    no: "04",
    title: "Centreless Grinding",
    sub: "RGS × SMT Strategic Alliance",
    models: "Through-feed / In-feed",
    image: IMAGES.centreless,
  },
];

export const STATS = [
  { value: 22, suffix: "+", decimals: 0, label: "Years Grinding Expertise" },
  { value: 0.001, suffix: " mm", decimals: 3, label: "Min. Incremental Feed" },
  { value: 105000, suffix: "", decimals: 0, label: "Max HF Spindle RPM" },
  { value: 26, suffix: "+", decimals: 0, label: "Tier-1 Plant Retrofits" },
];

export const ENG_TABS = [
  {
    no: "01",
    short: "Stress-Relieved Cast Iron Bed",
    title: "Stress-Relieved Cast Iron Bed",
    body: "Heavy ribbed high-grade cast iron base weighing 4,000–5,000 kg, with hand-scraped Turcite X & Z axes for zero vibration and long-term dimensional stability.",
    points: ["Ribbed high-grade cast iron", "Hand-scraped Turcite slideways", "Vibration-damped structure"],
    metric: "4,000–5,000 kg",
    metricLabel: "Base mass",
    image: IMAGES.engBed,
  },
  {
    no: "02",
    short: "Hydro-Dynamic Microsphere Bearings",
    title: "Hydro-Dynamic Microsphere Bearings",
    body: "Dia 76 positive spring-loaded wheel spindle running on zero-friction hydro-dynamic microsphere bearings, delivering continual micron accuracy shift after shift.",
    points: ["Ø 76 wheel spindle", "Positive spring-loaded design", "Zero-friction running"],
    metric: "Ø 76 mm",
    metricLabel: "Wheel spindle",
    image: IMAGES.engBearing,
  },
  {
    no: "03",
    short: "M & V Linear Guideways",
    title: "M & V Linear Guideways",
    body: "Close-arranged needle roller linear bearings on X & Z axes provide extreme rigidity and linear motion accuracy under heavy grinding loads.",
    points: ["Needle roller linear bearings", "Close-arranged for rigidity", "X & Z axes"],
    metric: "0.001 mm",
    metricLabel: "Min. feed",
    image: IMAGES.engGuide,
  },
  {
    no: "04",
    short: "Global CNC Controls & Systems",
    title: "Global CNC Controls & Systems",
    body: "Multi-controller compatibility with dedicated ball-screw and spindle oil lubrication plus PBMF coolant filtration for stable, clean, repeatable output.",
    points: ["Fanuc · Siemens · Mitsubishi · Fagor", "Ball-screw & spindle oil lubrication", "PBMF coolant filtration"],
    metric: "4 OEMs",
    metricLabel: "Controller options",
    image: IMAGES.engControls,
  },
];

export const CLIENTS = [
  { name: "Moog", logo: "https://i.ibb.co/DDmCHxgq/Moog-Inc-Logo-wine.png" },
  { name: "Bosch", logo: "https://i.ibb.co/pvZRXQBH/bosch-logo-big.webp" },
  { name: "Federal-Mogul", logo: "https://i.ibb.co/FqWrkFvJ/logo-federal-mogul-goetze-india-ltd.jpg" },
  { name: "Customer Logo", logo: "https://i.ibb.co/M562gKtD/images-3.png" },
  { name: "Customer Logo", logo: "https://i.ibb.co/bRKJYPtk/images-5.jpg" },
  { name: "Customer Logo", logo: "https://i.ibb.co/QF6vnk5t/images-1.png" },
  { name: "Customer Logo", logo: "https://i.ibb.co/zHC9gbmb/1765556684391.jpg" },
  { name: "Customer Logo", logo: "https://i.ibb.co/VpwMHc41/w-Vm-ECNma-Jch-Cfo-NNDeg-Sn-E.jpg" },
  { name: "Customer Logo", logo: "https://i.ibb.co/Kzw05Bfj/images-3.png" },
  { name: "Customer Logo", logo: "https://i.ibb.co/QqZydHZ/images-3.jpg" },
  { name: "Customer Logo", logo: "https://i.ibb.co/Gfy7FS2C/images-2.png" },
];

export const MILESTONES = [
  { label: "IMTEX 2019", sub: "Bengaluru" },
  { label: "IMTEX 2023", sub: "Bengaluru" },
  { label: "IMTEX 2025", sub: "Bengaluru" },
  { label: "ENGIMACH 2025", sub: "Gandhinagar" },
];

export const CONTACT = {
  phone1: "+91 98450 80082",
  phone1Href: "tel:+919845080082",
  phone2: "+91 98453 36826",
  phone2Href: "tel:+919845336826",
  email: "sales@rgsgrinders.com",
  whatsappBase: "https://wa.me/919845080082?text=",
  whatsappDefault:
    "Hello RGS Team, I would like to enquire about a CNC Grinding Machine.",
  address:
    "No. 94/8, 3rd Cross, Vikas Nagar, Yarandalli, Naidu Layout Road, Bommasandra Industrial Area, Bengaluru – 560099, Karnataka, India.",
};

export const productPath = (m: { id: string }) =>
  m.id === "recon" ? "/services/remanufacturing-retrofitting" : `/products/${m.id}`;

/** One product name per hero video, in playback order. */
export const HERO_SLIDES = ["AWH CNC Series", "IG CNC Series", "Universal CNC"];

export const NAV_GROUPS = [
  {
    label: "Products",
    to: "/products",
    items: [
      { label: "AWH CNC Series", sub: "160x460 · 250x460 · 350x900", to: "/products/awh" },
      { label: "IG CNC Series", sub: "1260 · 1260XL", to: "/products/ig" },
      { label: "Universal CNC", sub: "380x900", to: "/products/universal" },
      { label: "Centreless Grinding", sub: "RGS × SMT Alliance", to: "/products/centreless" },
      { label: "View all products", sub: "", to: "/products" },
    ],
  },
  {
    label: "About Us",
    to: "/about/company-profile",
    items: [
      { label: "Company Profile", sub: "", to: "/about/company-profile" },
      { label: "Leadership", sub: "", to: "/about/leadership" },
      { label: "Timeline", sub: "", to: "/about/timeline" },
      { label: "Testimonials", sub: "", to: "/about/testimonials" },
    ],
  },
  {
    label: "Services",
    to: "/services/remanufacturing-retrofitting",
    items: [
      { label: "Remanufacturing & Retrofitting", sub: "", to: "/services/remanufacturing-retrofitting" },
      { label: "Automation", sub: "", to: "/services/remanufacturing-retrofitting#automation" },
      { label: "Job Production", sub: "", to: "/services/job-production" },
    ],
  },
  {
    label: "Gallery",
    to: "/gallery/exhibition",
    items: [
      { label: "Exhibition", sub: "", to: "/gallery/exhibition" },
      { label: "Certifications", sub: "", to: "/gallery/certifications" },
      { label: "Component Manufacturing", sub: "", to: "/gallery/component-manufacturing" },
    ],
  },
];
