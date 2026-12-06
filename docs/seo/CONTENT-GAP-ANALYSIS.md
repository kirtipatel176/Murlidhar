# Page-by-Page Ranking Audit & Content Gap Analysis

**Audit Date:** December 6, 2026

---

## 1. Page-by-Page Ranking & SEO Audit

| URL | Primary Keyword Target | Meta Title & Description | H1 Status | Content Quality & Depth | Action Needed |
|---|---|---|---|---|---|
| `/` | Murlidhar Ply & Hardware / Plywood & Hardware in Kapadwanj | Clean (local build updated; live has older title/desc) | **2 `<h1>` tags in DOM** (`HeroSection.tsx` mobile + desktop), text says `"Quality Materials. Trusted Solutions."` (no city/category keywords) | Good layout; `LocalDiscoverySection` + Kitchen/Veneer FAQs added locally | **Improve & Deploy:** Unify to 1 `<h1>`, fix showcase links (`?category=` -> `/products/plywood`, etc.), deploy |
| `/products` | Plywood, Laminates & Hardware Catalogue | Unique & clean | Clear `<h1>` | Client-filtered catalogue of 14 representative items | **Improve:** Add static category cards linking directly to all 6 SEO category pages |
| `/products/plywood` | Plywood dealers / shop in Kapadvanj | Unique & clean | Clear keyword-rich `<h1>` | Covers BWP, BWR, MDF, HDHMR + FAQs + local context | **Expand:** Mention blockboard / flush doors if stocked; add real sheet photos & `Kapadwanj` variant |
| `/products/laminates` | Decorative laminates shop in Kapadwanj | Unique & clean | Clear `<h1>` | Covers 1mm, 0.8mm, matte, woodgrain + FAQs | **Expand:** Add finish comparison (Matte vs Glossy vs Suede vs Acrylic) and stocked thickness specs |
| `/products/hardware` | Hardware shop in Kapadwanj | Unique & clean | Clear `<h1>` | Covers locks, channels, sliding fittings | **Expand:** Include `Kapadwanj` naturally; replace representative stock copy with real stocked specs |
| `/products/furniture-fittings` | Furniture fittings & kitchen hardware in Kapadwanj | Unique & clean | Clear `<h1>` | Covers soft-close hinges, handles, channels | **Expand:** Highlight modular kitchen pull-out baskets/corner fittings if stocked |
| `/products/adhesives` | Wood adhesives in Kapadvanj | Fixed double brand suffix locally (live still has `\| Murlidhar \| Murlidhar Ply & Hardware`) | Clear `<h1>` | Good practical overview | **Deploy fix** + add real Fevicol product photos |
| `/products/tools` | Carpentry tools shop in Kapadwanj | Fixed double brand suffix locally | Clear `<h1>` | Good overview; targets GSC `carpentry tools` | **Deploy fix** + link to new carpentry tools guide |
| `/products/[slug]` (14 pages) | Individual product names + Kapadvanj | Unique via `generateMetadata` | Clear `<h1>` | Marked `isRepresentativeSample: true` with generic 4-row specs and reused category photos | **Expand:** Replace generic copy/photos with real showroom stock & brand specs |
| `/brands` | Plywood & hardware brands in Kapadwanj | Unique & clean | Clear `<h1>` | Covers 8 brands (CenturyPly, Greenply, Action TESA, Merino, Royal Touché, Hettich, Ebco, Fevicol) | **Keep / Expand:** Add linkable section anchors or brand-specific collection details if authorized |
| `/services` | Plywood & hardware supply services Kapadvanj | Unique & clean | Clear `<h1>` | Clear 5-pillar service breakdown + area served | **Keep** (strong local intent) |
| `/about` | About Murlidhar Ply & Hardware | Unique & clean | Clear `<h1>` | Missing business founding year, team info, real storefront photos, and opening hours | **Expand:** Add verified history, hours, and real showroom photography |
| `/contact` | Murlidhar Hardware contact number & location | Unique & clean | Clear `<h1>` | Embedded Google Map (`23.0253414, 73.0816991`), phone, WhatsApp form | **Expand:** Add exact daily opening hours once confirmed |
| `/guides` & `/guides/[slug]` (14 guides) | National + GSC informational keywords | Unique & clean | Clear `<h1>` | 10 live + 4 new GSC-aligned guides with tables locally | **Deploy + Expand:** Add Plywood Thickness guide & Plywood vs MDF vs HDHMR full 3-way table |
| `/sitemap`, `/privacy-policy`, `/terms` | Site navigation & E-E-A-T compliance | Unique & clean | Clear `<h1>` | `/sitemap` live; `/privacy-policy` & `/terms` ready locally | **Deploy** `/privacy-policy` and `/terms` |

---

## 2. Prioritized Content Gap & Opportunity Table

| Topic | Target Keyword | Competitor Coverage | Existing Coverage | Search Intent | Recommended URL | Priority |
|---|---|---|---|---|---|---|
| Kitchen Veneer vs Laminate (GSC Query) | `do people in india recommend veneer for kitchen cabinets?` / `laminate vs veneer` | Covered by `evospace.in`, `duroply.in` | **Created locally** (`articles.ts`), **not live yet** | Informational / AEO | `/guides/is-veneer-suitable-for-kitchen-cabinets-india` | **P0 / P1 (Deploy)** |
| BWP vs BWR vs MR Grade Guide | `BWP vs BWR vs MR plywood` / `types of plywood` | Covered by `greenply.com`, `duroply.in` | **Created locally**, **not live yet** | Informational | `/guides/bwp-vs-bwr-vs-mr-plywood-guide` | **P1 (Deploy)** |
| Kapadwanj Local Showroom Guide | `best hardware shop in Kapadwanj` / `Kapadvanj` | Justdial/IndiaMART lists | **Created locally**, **not live yet** | Local Commercial | `/guides/how-to-choose-hardware-plywood-shop-kapadvanj` | **P1 (Deploy)** |
| Carpentry Tools Guide (GSC Query) | `carpentry tools` | Tool portals | **Created locally**, **not live yet** | Informational | `/guides/essential-carpentry-tools-and-site-hardware` | **P1 (Deploy)** |
| Plywood Thickness Guide | `18mm plywood` / `12mm plywood` / `plywood thickness guide` | `greenply.com`, `duroply.in` | Brief bullet inside `how-to-choose-right-plywood` | Informational | `/guides/plywood-thickness-guide-india` *(New)* | **P2** |
| Plywood vs MDF vs HDHMR | `plywood vs MDF` / `plywood vs HDHMR` | Interior blogs & Action TESA | Only covers MDF vs HDHMR (`mdf-vs-hdhmr-boards-key-differences`) | Comparison | Expand `/guides/mdf-vs-hdhmr-boards-key-differences` (or dedicated 3-way guide) | **P2** |
| Laminate Types & Price Factors | `type of laminate` / `laminate sheet price` | `virlaminate.com`, `gopaengineering.com` | `/guides/different-types-of-decorative-laminates` lacks comparison table & price tier context | Informational | Expand `/guides/different-types-of-decorative-laminates` | **P2** |
| Dedicated MDF / HDHMR / Modular Kitchen Accessories Categories | `MDF board` / `HDHMR board` / `modular kitchen accessories` | Manufacturer & hardware sites | Currently bundled inside `/products/plywood` & `/products/furniture-fittings` | Commercial | Evaluate `/products/mdf-hdhmr` & `/products/kitchen-accessories` only when distinct stock photos/SKUs exist | **P3** |
| Plywood & Laminate Price Guide India | `plywood price in India` / `waterproof plywood price` | `exfactoryprice.com`, `gopaengineering.com` | Not covered (strictly avoid unverified prices) | Commercial Research | `/guides/plywood-laminate-price-factors-india` *(only if verified ranges approved)* | **P3** |
