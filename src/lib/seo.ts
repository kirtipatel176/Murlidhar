import { BUSINESS_INFO } from "@/lib/whatsapp";

const CANONICAL_SITE_URL = "https://www.murlidharplyhardware.in";
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || CANONICAL_SITE_URL;

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const SERVICE_AREAS = [
  "Kapadvanj",
  "Kathlal",
  "Mahudha",
  "Thasra",
  "Nadiad",
  "Dakor",
] as const;

export const KEYWORD_GROUPS = {
  primaryLocal: [
    "Plywood shop in Kapadvanj",
    "Hardware shop in Kapadvanj",
    "Plywood dealers Kapadvanj",
    "Ply and hardware Kapadvanj",
    "Best hardware store Kapadvanj",
    "Laminates shop Kapadvanj",
  ],
  product: [
    "Commercial plywood",
    "Waterproof plywood",
    "Marine plywood",
    "Decorative laminates",
    "MDF boards",
    "HDHMR boards",
    "Cabinet hinges",
    "Door handles",
    "Furniture fittings",
    "Screws and fasteners",
    "Wood adhesives",
    "Carpentry tools",
  ],
  transactional: [
    "Buy plywood in Kapadvanj",
    "Plywood price in Kapadvanj",
    "Hardware materials near me",
    "Laminate price near me",
    "Furniture fittings supplier Kapadvanj",
    "Plywood quotation Kapadvanj",
  ],
  regional: [
    "Kapadvanj ma plywood ni dukan",
    "Kapadvanj hardware shop",
    "Kapadvanj ma ply na bhav",
    "Plywood ni dukan Kapadvanj",
    "Kapadvanj ma laminate",
    "Furniture hardware Kapadvanj",
    "Plywood shop in Kapadwanj",
    "Hardware shop in Kapadwanj",
    "Murlidhar Ply & Hardware Kapadwanj",
  ],
} as const;

export const DEFAULT_OG_IMAGE = "/images/hero-interior.jpg";

export const SEO_BUSINESS = {
  ...BUSINESS_INFO,
  streetAddress: "23GJ+4MP, Gayatri Society",
  locality: "Kapadvanj",
  district: "Kheda",
  region: "Gujarat",
  postalCode: "387620",
  country: "IN",
  logoPath: "/images/murlidhar-logo.jpg",
  showroomImagePath: "/images/showroom-murlidhar.jpg",
} as const;

export function getCanonicalUrl(path: string): string {
  if (!path || path === "/") {
    return SITE_URL;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function getAbsoluteAssetUrl(assetPath: string): string {
  if (assetPath.startsWith("http://") || assetPath.startsWith("https://")) {
    return assetPath;
  }
  const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${SITE_URL}${normalized}`;
}
