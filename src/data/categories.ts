import { Category } from "@/types";

export const CATEGORIES: Category[] = [
  {
    id: "cat-plywood",
    name: "Plywood",
    slug: "plywood",
    tagline: "Structural & Marine Grade",
    description:
      "BWR, BWP marine, calibrated, and commercial plywood sheets selected for structural strength and clean joinery.",
    image: "/images/cat-plywood.jpg",
    showcaseOrder: 1,
  },
  {
    id: "cat-laminates",
    name: "Laminates",
    slug: "laminates",
    tagline: "Architectural Surfaces",
    description:
      "High-pressure decorative laminates in woodgrain, matte, fluted, and stone-inspired architectural finishes.",
    image: "/images/cat-laminates.jpg",
    showcaseOrder: 2,
  },
  {
    id: "cat-mdf",
    name: "MDF",
    slug: "mdf",
    tagline: "Precision Engineered",
    description:
      "Smooth-surface medium density fibreboards suited for CNC routing, painted cabinetry, and interior panelling.",
    image: "/images/cat-mdf-hdhmr.jpg",
    showcaseOrder: 3,
  },
  {
    id: "cat-hdhmr",
    name: "HDHMR",
    slug: "hdhmr",
    tagline: "High-Density Moisture Resistant",
    description:
      "High-density, moisture-resistant boards engineered for modular kitchens, wardrobes, and humid interior zones.",
    image: "/images/cat-mdf-hdhmr.jpg",
    showcaseOrder: 4,
  },
  {
    id: "cat-hardware",
    name: "Hardware",
    slug: "hardware",
    tagline: "Architectural Fittings",
    description:
      "Precision locks, channels, sliding systems, and mortise fittings for residential and commercial doors.",
    image: "/images/cat-hardware.jpg",
    showcaseOrder: 5,
  },
  {
    id: "cat-hinges",
    name: "Hinges",
    slug: "hinges",
    tagline: "Soft-Close Motion",
    description:
      "Concealed hydraulic auto-hinges, butt hinges, and heavy-duty door pivot systems built for silent daily use.",
    image: "/images/cat-hardware.jpg",
    showcaseOrder: 6,
  },
  {
    id: "cat-handles",
    name: "Handles",
    slug: "handles",
    tagline: "Tactile Finishes",
    description:
      "Lever handles, profile pulls, and cabinet knobs in brushed brass, antique bronze, and matte charcoal.",
    image: "/images/cat-hardware.jpg",
    showcaseOrder: 7,
  },
  {
    id: "cat-screws",
    name: "Screws",
    slug: "screws",
    tagline: "Precision Fastening",
    description:
      "Gypsum, wood, stainless steel, and self-drilling screws in multiple gauges and lengths for site execution.",
    image: "/images/cat-adhesives-tools.jpg",
    showcaseOrder: 8,
  },
  {
    id: "cat-fasteners",
    name: "Fasteners",
    slug: "fasteners",
    tagline: "Anchors & Bolts",
    description:
      "Wall anchors, expansion bolts, L-brackets, and structural joinery connectors for reliable load bearing.",
    image: "/images/cat-adhesives-tools.jpg",
    showcaseOrder: 9,
  },
  {
    id: "cat-adhesives",
    name: "Adhesives",
    slug: "adhesives",
    tagline: "High-Bond Chemistry",
    description:
      "Waterproof wood glues, synthetic resin adhesives, and contact cements for laminate and veneer pressing.",
    image: "/images/cat-adhesives-tools.jpg",
    showcaseOrder: 10,
  },
  {
    id: "cat-tools",
    name: "Tools",
    slug: "tools",
    tagline: "Workshop & Site",
    description:
      "Carpentry hand tools, measuring instruments, clamps, blades, and finishing accessories for craftsmen.",
    image: "/images/cat-adhesives-tools.jpg",
    showcaseOrder: 11,
  },
  {
    id: "cat-plumbing",
    name: "Plumbing Supplies",
    slug: "plumbing",
    tagline: "Utility & Fittings",
    description:
      "Essential plumbing pipes, valves, sealants, and sanitary hardware supplies for residential and site builds.",
    image: "/images/cat-hardware.jpg",
    showcaseOrder: 12,
  },
];

export const SHOWCASE_CATEGORIES = [
  {
    index: "01",
    title: "Plywood",
    subtitle: "Marine, BWR & Calibrated Boards",
    slug: "plywood",
    image: "/images/cat-plywood.jpg",
  },
  {
    index: "02",
    title: "Laminates",
    subtitle: "Woodgrain, Matte & Stone HPL",
    slug: "laminates",
    image: "/images/cat-laminates.jpg",
  },
  {
    index: "03",
    title: "MDF & HDHMR Boards",
    subtitle: "Moisture-Resistant & Routable Cores",
    slug: "hdhmr",
    image: "/images/cat-mdf-hdhmr.jpg",
  },
  {
    index: "04",
    title: "Hardware",
    subtitle: "Locks, Channels & Door Systems",
    slug: "hardware",
    image: "/images/cat-hardware.jpg",
  },
  {
    index: "05",
    title: "Hinges & Handles",
    subtitle: "Soft-Close Motion & Architectural Pulls",
    slug: "hinges",
    image: "/images/cat-hardware.jpg",
  },
  {
    index: "06",
    title: "Screws & Fasteners",
    subtitle: "Precision Anchors & Joinery Fixings",
    slug: "screws",
    image: "/images/cat-adhesives-tools.jpg",
  },
  {
    index: "07",
    title: "Adhesives",
    subtitle: "Resin & Laminate Bonding Solutions",
    slug: "adhesives",
    image: "/images/cat-adhesives-tools.jpg",
  },
  {
    index: "08",
    title: "Tools",
    subtitle: "Carpentry & Measurement Essentials",
    slug: "tools",
    image: "/images/cat-adhesives-tools.jpg",
  },
  {
    index: "09",
    title: "Plumbing Supplies",
    subtitle: "Pipes, Valves & Utility Fittings",
    slug: "plumbing",
    image: "/images/cat-hardware.jpg",
  },
] as const;
