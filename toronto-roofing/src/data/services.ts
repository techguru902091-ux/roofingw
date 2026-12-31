import {
  Building2,
  Layers,
  Home,
  Wrench,
  SearchCheck,
  Siren,
  PanelsTopLeft,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  id: string;
  name: string;
  tagline: string;
  description: string;
  priceFrom: number; // 0 = free
  priceNote: string;
  duration: string;
  icon: LucideIcon;
  features: string[];
  popular?: boolean;
}

export const SERVICES: Service[] = [
  {
    id: "metal-roofing",
    name: "Metal Roofing",
    tagline: "Standing-seam & stone-coated metal",
    description:
      "Our specialty. 24-gauge standing-seam and stone-coated metal roofs built for Canadian winters — they shed snow, resist ice dams and last 50+ years with zero maintenance.",
    priceFrom: 12000,
    priceNote: "per average home",
    duration: "2–4 days",
    icon: Building2,
    popular: true,
    features: [
      "24-gauge standing-seam & stone-coated",
      "50-year expected lifespan",
      "Snow-shedding, ice-dam resistant",
      "Energy-efficient reflective coatings",
    ],
  },
  {
    id: "shingle-roof",
    name: "Shingle Roofing",
    tagline: "Asphalt shingles for GTA homes",
    description:
      "Premium architectural and 3-tab asphalt shingles from top manufacturers — the reliable, budget-friendly choice with manufacturer warranties up to 30 years.",
    priceFrom: 6900,
    priceNote: "per average home",
    duration: "1–3 days",
    icon: Layers,
    features: [
      "Manufacturer warranties up to 30 yrs",
      "Architectural & designer colours",
      "Ice & water shield on all eaves",
      "Class 4 impact-resistant options",
    ],
  },
  {
    id: "flat-roof",
    name: "Flat & Low-Slope Roofing",
    tagline: "Built-up & rubber membrane roofs",
    description:
      "Flat and low-slope roofs for homes and commercial buildings, installed with durable membranes and flashing systems that stand up to ponding water and extreme weather.",
    priceFrom: 8000,
    priceNote: "per 1,000 sq ft",
    duration: "2–4 days",
    icon: Home,
    features: [
      "EPDM & modified bitumen membranes",
      "Ponding-water resistant systems",
      "Commercial & residential experts",
      "Seamless flashing & drainage",
    ],
  },
  {
    id: "roof-repair",
    name: "Roof Repair",
    tagline: "Leaks, storm damage & missing shingles",
    description:
      "Targeted repairs for leaks, storm damage, lifted shingles and failed flashing — often completed within days, with drone photos used to diagnose exactly what's wrong.",
    priceFrom: 450,
    priceNote: "per repair visit",
    duration: "Days, not weeks",
    icon: Wrench,
    features: [
      "Free drone-assisted diagnosis",
      "Shingle & flashing replacement",
      "Storm & wind damage repair",
      "1-year repair warranty",
    ],
  },
  {
    id: "roof-replacement",
    name: "Roof Replacement",
    tagline: "Full tear-off & re-roof",
    description:
      "Complete tear-off down to the deck, new underlayment and premium materials installed to Ontario Building Code — on schedule and exactly as quoted, no surprises.",
    priceFrom: 8500,
    priceNote: "per average home",
    duration: "2–4 days",
    icon: Layers,
    features: [
      "Full tear-off & disposal included",
      "Ice & water shield protection",
      "Fixed, no-surprise pricing",
      "Workmanship warranty included",
    ],
  },
  {
    id: "siding",
    name: "Siding & Cladding",
    tagline: "Curb appeal that lasts",
    description:
      "Premium siding and cladding installation that protects your home's exterior and transforms its look — installed to match your roof for a complete, finished result.",
    priceFrom: 9000,
    priceNote: "per average home",
    duration: "3–5 days",
    icon: PanelsTopLeft,
    features: [
      "Premium vinyl & fibre-cement",
      "Matched to your new roof",
      "Moisture & insulation options",
      "Flawless, weather-sealed finish",
    ],
  },
  {
    id: "inspection",
    name: "Free Roof Inspection",
    tagline: "Drone-assisted, no obligation",
    description:
      "A thorough inspection with drone imagery — see your roof from every angle, get a clear recommendation and a written quote, all for free and with zero pressure.",
    priceFrom: 0,
    priceNote: "100% free, no obligation",
    duration: "45–60 minutes",
    icon: SearchCheck,
    features: [
      "Drone aerial imagery included",
      "Full photo report of issues",
      "Written quote within 24 hours",
      "No obligation, no pressure",
    ],
  },
  {
    id: "emergency",
    name: "24/7 Emergency Repair",
    tagline: "Active leaks & storm damage",
    description:
      "Active leak or storm damage? We respond fast across the GTA with emergency tarping, patching and full repairs to stop further damage to your home.",
    priceFrom: 350,
    priceNote: "emergency call-out",
    duration: "Priority response",
    icon: Siren,
    features: [
      "24/7 emergency line",
      "Fast priority response",
      "Emergency tarping & patching",
      "Insurance claim support",
    ],
  },
];

export const formatPrice = (n: number) =>
  n === 0 ? "FREE" : `$${n.toLocaleString("en-CA")}`;
