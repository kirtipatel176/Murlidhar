# Technical & On-Page SEO Audit — Murlidhar Ply & Hardware

**Website:** `https://www.murlidharplyhardware.in/`  
**Business:** Murlidhar Ply & Hardware (Kapadvanj, Kheda district, Gujarat, India)  
**Framework:** Next.js `16.4.6` (App Router, React `19.3.0`, Tailwind CSS v4, Webpack build)  
**Hosting:** Vercel (`src/proxy.ts` middleware + static/SSG routes)

---

## 1. Architecture & Rendering Summary

- **Routing:** Next.js App Router (`src/app/`). Static routes (`/`, `/about`, `/brands`, `/services`, `/contact`, `/products`, `/guides`, `/sitemap`), category routes (`/products/plywood`, `/products/laminates`, `/products/hardware`, `/products/furniture-fittings`, `/products/adhesives`, `/products/tools`), and SSG dynamic routes (`/products/[slug]`, `/guides/[slug]`).
- **Rendering:** Server Components for all pages and metadata (`generateStaticParams` for products and guides), with interactive Client Components scoped to galleries, search/filter controls, contact form, and animations.
- **Fonts & Images:** `next/font/google` (`Plus_Jakarta_Sans`, `JetBrains_Mono`, `Orbitron`) and `next/image` with AVIF/WebP enabled in `next.config.ts`.

---

## 2. Existing SEO Issues Identified

| Severity | Area | Issue Found in Codebase | Resolution |
|---|---|---|---|
| **P0** | Meta Tags | `src/lib/metadata.ts` and `src/app/layout.tsx` output obsolete `<meta name="keywords">` tags | Remove `keywords` from Next.js `Metadata` output while preserving keyword mapping in `docs/seo/` |
| **P0** | Root Domain DNS | Authoritative `A` record updated to `216.198.79.1`, but local resolvers cached `2.57.91.91` and Vercel domain panel flagged apex `murlidharplyhardware.in` as Invalid Configuration | Enforce apex-to-`www` `308` redirect in `src/proxy.ts` + complete registrar/Vercel refresh checklist |
| **P1** | Homepage SEO | Homepage title/description can be tightened to match local showroom positioning; homepage lacks a dedicated Kapadvanj local discovery guide section and GSC-targeted FAQs (`kitchen cabinet materials`, `veneer for kitchen cabinets`) | Update homepage metadata, add `LocalDiscoverySection` on homepage, and expand `FaqSection` with factual local & kitchen material Q&As |
| **P1** | Structured Data | `HardwareStore` lacks `alternateName` variants (`Murlidhar Hardware`, `Murlidhar Plywood`, `Murlidhar Ply and Hardware`); `/about`, `/contact`, `/products` lack explicit `AboutPage` / `ContactPage` / `ItemList` schemas; `Article` lacks visible author/date metadata on UI | Enrich `src/lib/structured-data.ts` with `alternateName`, `AboutPage`, `ContactPage`, `ItemList`, and render author/published/updated info on `/guides/[slug]` |
| **P1** | Internal Linking | Product detail pages do not link to related buying guides; category pages do not link to matching guides | Add contextual related guides on `products/[slug]` and `CategoryPageContent`, and related products on `guides/[slug]` |
| **P1** | E-E-A-T & Trust | Missing `/privacy-policy` and `/terms` pages; missing verified opening hours, email, and social profiles in project data | Create `/privacy-policy` and `/terms` pages linked in Footer; document missing business details explicitly without inventing them |
| **P2** | Content & GSC | Current GSC queries show impressions for `kitchen cabinet materials`, `do people in india recommend veneer for kitchen cabinets?`, `type of laminate`, `carpentry tools`, and `murlidhar hardware` | Add dedicated, factual buying guides for kitchen veneer vs laminate, BWP vs BWR vs MR plywood, carpentry tools, and choosing a Kapadvanj hardware/plywood shop |
| **P2** | Conversion Tracking | No GA4 / Search Console / Bing verification hooks or privacy-safe CTA click tracking (`whatsapp_click`, `phone_click`, `directions_click`, `product_enquiry`, `generate_lead`) | Add `src/lib/analytics.ts` + conditional GA4/verification support driven strictly by env variables |
| **P2** | AI Search (AEO/GEO) | `robots.ts` should explicitly document search crawlers (`Googlebot`, `Bingbot`, `OAI-SearchBot`); no `llms.txt` entity summary | Update `src/app/robots.ts` and add `public/llms.txt` with verified business facts |

---

## 3. Verified Business Data vs. Missing Information

### Verified in Project (`src/lib/whatsapp.ts`, `src/lib/seo.ts`, `src/data/brands.ts`)
- **Name:** Murlidhar Ply & Hardware
- **Address:** `23GJ+4MP, Gayatri Society, Kapadvanj, Gujarat 387620` (Kheda district, India)
- **Phone / WhatsApp:** `+91 6352 024 517`
- **Coordinates:** `23.0253414, 73.0816991`
- **Google Maps URL:** `https://maps.app.goo.gl/NNe1rh1PtV9L8SKC9`
- **Canonical Domain:** `https://www.murlidharplyhardware.in`
- **Service Areas:** Kapadvanj (also spelled Kapadwanj), Kathlal, Mahudha, Thasra, Nadiad, Dakor
- **Stocked Brands (`src/data/brands.ts`):** CenturyPly, Greenply, Action TESA, Merino Laminates, Royal Touché, Hettich, Ebco, Fevicol

### Missing Information (Not Invented — Owner Input Required)
- Exact daily opening & closing times (currently listed as *"Monday – Saturday · Morning to Evening"*)
- Official business email address
- Official social media profile URLs (Instagram, Facebook, YouTube, LinkedIn)
- Years in business / founding year & team member names
- Genuine customer testimonials / Google Business Profile review links
- Real showroom/product photography replacing representative stock photography where applicable
