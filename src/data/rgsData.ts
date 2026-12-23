import { SITE_ASSETS } from "../assets/website";

export interface ImgSrc {
  src: string;
  fallback: string;
}

export const IMAGES: Record<string, ImgSrc> = {
  awh: { src: SITE_ASSETS.awhMachine, fallback: SITE_ASSETS.pwhMachine },
  ig: { src: SITE_ASSETS.igMachine, fallback: SITE_ASSETS.awhMachine },
  pwh: { src: SITE_ASSETS.pwhMachine, fallback: SITE_ASSETS.awhMachine },
  centreless: { src: SITE_ASSETS.centrelessCutout, fallback: SITE_ASSETS.imtex2025 },
  recon: { src: SITE_ASSETS.retrofitMkl, fallback: SITE_ASSETS.awhMachine },
  intro: { src: SITE_ASSETS.pwhMachine, fallback: SITE_ASSETS.awhMachine },
  engBed: { src: SITE_ASSETS.awhMachine, fallback: SITE_ASSETS.pwhMachine },
  engBearing: { src: SITE_ASSETS.igSpindle, fallback: SITE_ASSETS.awhDressing },
  engGuide: { src: SITE_ASSETS.pwhDetail, fallback: SITE_ASSETS.igComponent },
  engControls: { src: SITE_ASSETS.igMachine, fallback: SITE_ASSETS.pwhMachine },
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
  gallery?: ImgSrc[];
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
    gallery: [
      IMAGES.awh,
      { src: SITE_ASSETS.awhDressing, fallback: SITE_ASSETS.awhMachine },
      { src: SITE_ASSETS.awhComponent, fallback: SITE_ASSETS.awhMachine },
    ],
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
    gallery: [
      IMAGES.ig,
      { src: SITE_ASSETS.igSpindle, fallback: SITE_ASSETS.igMachine },
      { src: SITE_ASSETS.igComponent, fallback: SITE_ASSETS.igMachine },
    ],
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
    id: "pwh",
    tag: "PWH · 200x400",
    title: "PWH CNC Plain Wheel Head Grinder",
    models: "PWH 200x400",
    summary:
      "Two-axis CNC plain wheel head grinder with 380 mm grinding length, 180 mm maximum grinding diameter and 0.001 mm minimum incremental feed.",
    image: IMAGES.pwh,
    gallery: [
      IMAGES.pwh,
      { src: SITE_ASSETS.pwhDetail, fallback: SITE_ASSETS.pwhMachine },
      { src: SITE_ASSETS.pwhComponents, fallback: SITE_ASSETS.pwhMachine },
    ],
    enquiryLabel: "PWH CNC Plain Wheel Head Grinder (200x400)",
    specs: [
      { label: "CNC-controlled axes", value: "2" },
      { label: "Grinding length", value: "380 mm" },
      { label: "Admit between centres", value: "400 mm" },
      { label: "Centre height", value: "100 mm" },
      { label: "Loading height", value: "1,100 mm" },
      { label: "Maximum grinding diameter", value: "180 mm" },
      { label: "Maximum component weight", value: "30 kg" },
      { label: "Grinding wheel", value: "Ø 300 mm × 50 mm" },
      { label: "Maximum wheel width", value: "50 mm" },
      { label: "Spindle motor power", value: "5.5 kW" },
      { label: "Spindle bearing", value: "Hydro-dynamic Microsphere" },
      { label: "Grinding wheel speed", value: "45 m/sec" },
      { label: "Diamond dresser", value: "Plate (multi-point)" },
      { label: "X-axis slide stroke", value: "260 mm" },
      { label: "Z-axis slide stroke", value: "580 mm" },
      { label: "Rapid rate", value: "10 m/min" },
      { label: "Minimum incremental feed", value: "0.001 mm" },
      { label: "Work spindle speed", value: "50–800 rpm" },
      { label: "Centre type", value: "WH5 · MT4" },
      { label: "Tailstock quill diameter", value: "40 mm" },
      { label: "Tailstock spindle stroke", value: "40 mm" },
      { label: "Floor area (L × W × H)", value: "2.5 × 1.5 × 1.6 m" },
      { label: "Maximum machine weight", value: "3,000 kg" },
    ],
    standard: [],
    optional: [],
  },
  {
    id: "centreless",
    tag: "CENTRELESS · RGS × SMT",
    title: "Centreless Grinding Solutions",
    models: "Through-feed · In-feed",
    summary:
      "Through-feed and in-feed centreless grinding solutions, supported by RGS's partnership with SMT (Solitaire Machine Tools Ltd., Vadodara).",
    image: IMAGES.centreless,
    gallery: [IMAGES.centreless],
    enquiryLabel: "Centreless Grinding Solutions",
    specs: [
      { label: "Partner", value: "SMT – Solitaire Machine Tools Ltd., Vadodara" },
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
    gallery: [
      IMAGES.recon,
      { src: SITE_ASSETS.retrofitFocus, fallback: SITE_ASSETS.retrofitMkl },
      { src: SITE_ASSETS.retrofitStuder, fallback: SITE_ASSETS.retrofitMkl },
    ],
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
    title: "PWH CNC Series",
    sub: "Plain Wheel Head Grinder",
    models: "200x400",
    image: IMAGES.pwh,
  },
  {
    no: "04",
    title: "Centreless Grinding",
    sub: "Centreless grinding with SMT",
    models: "Through-feed / In-feed",
    image: IMAGES.centreless,
  },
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
  { name: "Bosch", logo: SITE_ASSETS.clientBosch },
  { name: "Toyota Kirloskar Auto Parts", logo: SITE_ASSETS.clientTkap },
  { name: "Toyota Kirloskar Motor", logo: SITE_ASSETS.clientTkml },
  { name: "Spicer India", logo: SITE_ASSETS.clientSpicer },
  { name: "Automotive Axles", logo: SITE_ASSETS.clientAutomotiveAxles },
  { name: "KTTM", logo: SITE_ASSETS.clientKttm },
  { name: "Megamiles", logo: SITE_ASSETS.clientMegamiles },
  { name: "Nexteer", logo: SITE_ASSETS.clientNexteer },
  { name: "VST", logo: SITE_ASSETS.clientVst },
  { name: "MSL", logo: SITE_ASSETS.clientMsl },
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

/** Product names displayed in the home-page hero carousel. */
export const HERO_SLIDES = ["AWH CNC Series", "IG CNC Series", "PWH CNC Series"];

export const NAV_GROUPS = [
  {
    label: "Products",
    to: "/products",
    items: [
      { label: "AWH CNC Series", sub: "160x460 · 250x460 · 350x900", to: "/products/awh" },
      { label: "IG CNC Series", sub: "1260 · 1260XL", to: "/products/ig" },
      { label: "PWH CNC Series", sub: "200x400", to: "/products/pwh" },
      { label: "Centreless Grinding", sub: "RGS allied with SMT", to: "/products/centreless" },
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
