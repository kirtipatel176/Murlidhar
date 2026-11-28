import { Product } from "@/types";

export const PRODUCTS: Product[] = [
  {
    id: "prod-marine-plywood",
    name: "BWP Marine Grade Plywood",
    slug: "bwp-marine-grade-plywood",
    category: "plywood",
    categoryLabel: "Plywood",
    shortDescription:
      "Boiling waterproof structural plywood suited for kitchens, wet areas, and long-life cabinetry.",
    description:
      "Representative showroom offering for boiling waterproof (BWP) plywood sheets with tightly bonded multi-ply core construction. Designed to resist moisture and warping in demanding residential and commercial interiors. Contact our Kapadvanj showroom for currently stocked brands, thicknesses, and sheet pricing.",
    image: "/images/cat-plywood.jpg",
    gallery: ["/images/cat-plywood.jpg", "/images/hero-interior.jpg"],
    specifications: [
      { label: "Grade", value: "BWP / Marine Grade (Enquire for exact brand)" },
      { label: "Common Thicknesses", value: "6mm, 9mm, 12mm, 16mm, 19mm" },
      { label: "Standard Sheet Size", value: "8 ft × 4 ft (confirm availability)" },
      { label: "Pricing & Stock", value: "Available on WhatsApp / Store Enquiry" },
    ],
    applications: ["Modular Kitchens", "Bathroom Vanities", "Wardrobe Carcasses"],
    isFeatured: true,
    isRepresentativeSample: true,
  },
  {
    id: "prod-calibrated-plywood",
    name: "Calibrated BWR Interior Plywood",
    slug: "calibrated-bwr-interior-plywood",
    category: "plywood",
    categoryLabel: "Plywood",
    shortDescription:
      "Uniform-thickness plywood engineered for precision modular furniture and flush laminate pressing.",
    description:
      "Representative calibrated BWR plywood offering consistent sheet thickness across every panel, helping carpenters achieve crisp edge-banding and clean laminate alignment without waviness. Enquire directly for stocked sheet sizes and brands.",
    image: "/images/hero-interior.jpg",
    gallery: ["/images/hero-interior.jpg", "/images/cat-plywood.jpg"],
    specifications: [
      { label: "Grade", value: "BWR Calibrated" },
      { label: "Common Thicknesses", value: "12mm, 16mm, 18mm, 19mm" },
      { label: "Finish", value: "Smooth Sanded Face" },
      { label: "Pricing & Stock", value: "Available on WhatsApp / Store Enquiry" },
    ],
    applications: ["Wardrobes", "TV Units", "Architectural Panelling"],
    isFeatured: true,
    isRepresentativeSample: true,
  },
  {
    id: "prod-walnut-laminate",
    name: "Architectural Walnut Matte Laminate",
    slug: "architectural-walnut-matte-laminate",
    category: "laminates",
    categoryLabel: "Laminates",
    shortDescription:
      "Warm walnut-toned high-pressure laminate with a low-sheen tactile surface for refined cabinetry.",
    description:
      "Representative architectural decorative laminate inspired by natural walnut timber. Ideal for wardrobe shutters, study desks, and feature wall cladding where understated warmth and scratch resistance are required. Visit our showroom to browse full shade catalogues.",
    image: "/images/cat-laminates.jpg",
    gallery: ["/images/cat-laminates.jpg", "/images/showroom-murlidhar.jpg"],
    specifications: [
      { label: "Thickness", value: "1.0 mm / 0.8 mm options" },
      { label: "Surface Texture", value: "Suede Matte Woodgrain" },
      { label: "Sheet Format", value: "8 ft × 4 ft" },
      { label: "Pricing & Stock", value: "Available on WhatsApp / Store Enquiry" },
    ],
    applications: ["Wardrobe Shutters", "Living Room Panelling", "Office Desks"],
    isFeatured: true,
    isRepresentativeSample: true,
  },
  {
    id: "prod-travertine-laminate",
    name: "Mineral Stone & Linen HPL Sheet",
    slug: "mineral-stone-linen-hpl-sheet",
    category: "laminates",
    categoryLabel: "Laminates",
    shortDescription:
      "Ivory and travertine-inspired decorative laminates for minimalist kitchens and contemporary interiors.",
    description:
      "Curated decorative laminate surfaces featuring soft stone, limestone, and woven linen textures. Pairs effortlessly with natural wood veneers and brushed brass hardware. Contact Murlidhar Ply & Hardware to view physical swatches.",
    image: "/images/showroom-murlidhar.jpg",
    gallery: ["/images/showroom-murlidhar.jpg", "/images/cat-laminates.jpg"],
    specifications: [
      { label: "Finish", value: "Tactile Stone / Fabric Matte" },
      { label: "Sheet Format", value: "8 ft × 4 ft" },
      { label: "Application", value: "Vertical & Light Horizontal" },
      { label: "Pricing & Stock", value: "Available on WhatsApp / Store Enquiry" },
    ],
    applications: ["Kitchen Upper Cabinets", "Reception Counters", "Wall Cladding"],
    isFeatured: false,
    isRepresentativeSample: true,
  },
  {
    id: "prod-hdhmr-board",
    name: "High-Density Moisture Resistant Board (HDHMR)",
    slug: "high-density-moisture-resistant-board",
    category: "hdhmr",
    categoryLabel: "HDHMR",
    shortDescription:
      "Dense, moisture-resistant engineered board ideal for CNC routing, kitchen shutters, and wardrobes.",
    description:
      "Representative HDHMR board designed with a uniform high-density core for crisp routing, strong screw-holding capacity, and improved moisture resistance compared to standard fibreboards. Enquire for available thicknesses and sheet grades.",
    image: "/images/cat-mdf-hdhmr.jpg",
    gallery: ["/images/cat-mdf-hdhmr.jpg", "/images/hero-interior.jpg"],
    specifications: [
      { label: "Core Type", value: "High-Density Moisture Resistant" },
      { label: "Common Thicknesses", value: "8mm, 12mm, 17mm, 18mm" },
      { label: "Machining", value: "Suitable for CNC & Fluted Profiles" },
      { label: "Pricing & Stock", value: "Available on WhatsApp / Store Enquiry" },
    ],
    applications: ["Kitchen Shutters", "Fluted Wall Panels", "CNC Routed Doors"],
    isFeatured: true,
    isRepresentativeSample: true,
  },
  {
    id: "prod-interior-mdf",
    name: "Smooth Architectural MDF Board",
    slug: "smooth-architectural-mdf-board",
    category: "mdf",
    categoryLabel: "MDF",
    shortDescription:
      "Fine-fibre interior MDF sheets for painted millwork, decorative jaalis, and smooth panelling.",
    description:
      "Representative interior-grade medium density fibreboard with an even surface density tailored for PU paint finishes, decorative wall mouldings, and interior partitions.",
    image: "/images/cat-mdf-hdhmr.jpg",
    gallery: ["/images/cat-mdf-hdhmr.jpg"],
    specifications: [
      { label: "Grade", value: "Interior Smooth MDF" },
      { label: "Common Thicknesses", value: "6mm, 9mm, 12mm, 18mm" },
      { label: "Finish", value: "Ready for Primer / PU / Laminate" },
      { label: "Pricing & Stock", value: "Available on WhatsApp / Store Enquiry" },
    ],
    applications: ["Wall Mouldings", "Decorative Jaali", "Painted Cabinetry"],
    isFeatured: false,
    isRepresentativeSample: true,
  },
  {
    id: "prod-softclose-hinges",
    name: "Hydraulic Soft-Close Concealed Hinges",
    slug: "hydraulic-soft-close-concealed-hinges",
    category: "hinges",
    categoryLabel: "Hinges",
    shortDescription:
      "Precision clip-on Euro cabinet hinges with integrated soft-close damping for silent shutter movement.",
    description:
      "Representative concealed cabinet hinges engineered for smooth, silent closing action. Available in 0-crank (full overlay), 8-crank (half overlay), and 16-crank (inset) configurations. Contact us for brand options and box quantities.",
    image: "/images/cat-hardware.jpg",
    gallery: ["/images/cat-hardware.jpg"],
    specifications: [
      { label: "Opening Angle", value: "105° – 110°" },
      { label: "Configurations", value: "Full Overlay / Half Overlay / Inset" },
      { label: "Mechanism", value: "Integrated Hydraulic Soft-Close" },
      { label: "Pricing & Stock", value: "Available on WhatsApp / Store Enquiry" },
    ],
    applications: ["Kitchen Cabinets", "Wardrobe Doors", "Vanity Units"],
    isFeatured: true,
    isRepresentativeSample: true,
  },
  {
    id: "prod-architectural-handles",
    name: "Brushed Brass & Matte Lever Handles",
    slug: "brushed-brass-matte-lever-handles",
    category: "handles",
    categoryLabel: "Handles",
    shortDescription:
      "Minimalist door lever sets and cabinet pulls in brushed gold, antique brass, and matte charcoal.",
    description:
      "Curated architectural door levers, mortise handle sets, and slim wardrobe profile pulls designed to complement walnut, oak, and ivory interiors. Visit our Kapadvanj store to experience the finishes in person.",
    image: "/images/cat-hardware.jpg",
    gallery: ["/images/cat-hardware.jpg", "/images/showroom-murlidhar.jpg"],
    specifications: [
      { label: "Finishes", value: "Brushed Brass, Matte Charcoal, Satin Nickel" },
      { label: "Types", value: "Mortise Levers, Cabinet Pulls, Knobs" },
      { label: "Pricing & Stock", value: "Available on WhatsApp / Store Enquiry" },
    ],
    applications: ["Main & Bedroom Doors", "Wardrobe Shutters", "Drawer Fronts"],
    isFeatured: true,
    isRepresentativeSample: true,
  },
  {
    id: "prod-telescopic-hardware",
    name: "Heavy-Duty Drawer Channels & Locks",
    slug: "heavy-duty-drawer-channels-locks",
    category: "hardware",
    categoryLabel: "Hardware",
    shortDescription:
      "Full-extension soft-close telescopic channels, mortise locks, and sliding door fittings.",
    description:
      "Complete architectural hardware solutions including ball-bearing telescopic channels, tandem drawer systems, tower bolts, and mortise locksets for residential and commercial projects.",
    image: "/images/cat-hardware.jpg",
    gallery: ["/images/cat-hardware.jpg"],
    specifications: [
      { label: "Channel Sizes", value: "12\" to 24\" (confirm availability)" },
      { label: "Motion", value: "Soft-Close & Standard Full Extension" },
      { label: "Pricing & Stock", value: "Available on WhatsApp / Store Enquiry" },
    ],
    applications: ["Kitchen Drawers", "Wardrobe Organisers", "Main Doors"],
    isFeatured: false,
    isRepresentativeSample: true,
  },
  {
    id: "prod-wood-screws",
    name: "Precision Wood & Gypsum Screws",
    slug: "precision-wood-gypsum-screws",
    category: "screws",
    categoryLabel: "Screws",
    shortDescription:
      "Corrosion-resistant CSK wood screws, black gypsum screws, and stainless steel fasteners.",
    description:
      "Reliable fastening range for plywood joinery, hinge mounting, and drywall framing. Stocked across standard gauges and lengths for carpenters and contractors.",
    image: "/images/cat-adhesives-tools.jpg",
    gallery: ["/images/cat-adhesives-tools.jpg"],
    specifications: [
      { label: "Variants", value: "SS Wood Screws, Gypsum, Self-Drilling" },
      { label: "Supply", value: "Box & Bulk Site Quantities" },
      { label: "Pricing & Stock", value: "Available on WhatsApp / Store Enquiry" },
    ],
    applications: ["Furniture Assembly", "Hardware Fixing", "False Ceiling Framing"],
    isFeatured: false,
    isRepresentativeSample: true,
  },
  {
    id: "prod-structural-fasteners",
    name: "Wall Anchors & Joinery Fasteners",
    slug: "wall-anchors-joinery-fasteners",
    category: "fasteners",
    categoryLabel: "Fasteners",
    shortDescription:
      "Heavy-duty anchor bolts, nylon wall plugs, L-brackets, and concealed shelf supports.",
    description:
      "Essential structural fasteners and brackets for securely anchoring heavy wardrobes, wall-mounted TV units, kitchen wall cabinets, and architectural partitions.",
    image: "/images/cat-adhesives-tools.jpg",
    gallery: ["/images/cat-adhesives-tools.jpg"],
    specifications: [
      { label: "Types", value: "Anchor Bolts, Wall Plugs, Joinery Brackets" },
      { label: "Pricing & Stock", value: "Available on WhatsApp / Store Enquiry" },
    ],
    applications: ["Wall Cabinet Mounting", "Partition Fixing", "Shelving"],
    isFeatured: false,
    isRepresentativeSample: true,
  },
  {
    id: "prod-wood-adhesives",
    name: "Waterproof Wood & Laminate Adhesives",
    slug: "waterproof-wood-laminate-adhesives",
    category: "adhesives",
    categoryLabel: "Adhesives",
    shortDescription:
      "High-bond synthetic resin wood glues and fast-grab contact adhesives for laminate pressing.",
    description:
      "Trusted woodworking adhesives formulated for strong, durable bonding of laminates, veneers, and plywood joints. Available in workshop tins and contractor drums.",
    image: "/images/cat-adhesives-tools.jpg",
    gallery: ["/images/cat-adhesives-tools.jpg"],
    specifications: [
      { label: "Grades", value: "Waterproof Resin, Heat-Proof, Contact Bond" },
      { label: "Pack Sizes", value: "500g, 1kg, 5kg, 20kg, 50kg (enquire)" },
      { label: "Pricing & Stock", value: "Available on WhatsApp / Store Enquiry" },
    ],
    applications: ["Laminate Pressing", "Wood Joinery", "Edge Banding"],
    isFeatured: true,
    isRepresentativeSample: true,
  },
  {
    id: "prod-carpentry-tools",
    name: "Carpentry & Site Finishing Tools",
    slug: "carpentry-site-finishing-tools",
    category: "tools",
    categoryLabel: "Tools",
    shortDescription:
      "Precision measuring tapes, clamps, circular saw blades, drill bits, and hand tools.",
    description:
      "Dependable workshop and on-site carpentry tools curated for clean cuts, accurate alignment, and efficient furniture installation.",
    image: "/images/cat-adhesives-tools.jpg",
    gallery: ["/images/cat-adhesives-tools.jpg"],
    specifications: [
      { label: "Range", value: "Clamps, Saw Blades, Bits, Measuring Tools" },
      { label: "Pricing & Stock", value: "Available on WhatsApp / Store Enquiry" },
    ],
    applications: ["On-Site Carpentry", "Panel Cutting", "Hardware Installation"],
    isFeatured: false,
    isRepresentativeSample: true,
  },
  {
    id: "prod-plumbing-supplies",
    name: "Plumbing Pipes, Valves & Fittings",
    slug: "plumbing-pipes-valves-fittings",
    category: "plumbing",
    categoryLabel: "Plumbing Supplies",
    shortDescription:
      "Essential plumbing pipes, ball valves, connectors, and utility fittings for home & site builds.",
    description:
      "Practical plumbing supply range supporting residential renovations, kitchen sink setups, and bathroom utility installations in and around Kapadvanj.",
    image: "/images/cat-hardware.jpg",
    gallery: ["/images/cat-hardware.jpg"],
    specifications: [
      { label: "Range", value: "Pipes, Elbows, Valves, Sealants & Fittings" },
      { label: "Pricing & Stock", value: "Available on WhatsApp / Store Enquiry" },
    ],
    applications: ["Kitchen Plumbing", "Bathroom Utility", "Residential Builds"],
    isFeatured: false,
    isRepresentativeSample: true,
  },
];
