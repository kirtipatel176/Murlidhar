# SEO Implementation Log — Murlidhar Ply & Hardware

## Summary of Code & Architecture Improvements

1. **Canonical Domain & Redirect Enforcement**
   - Locked `SITE_URL` default to `https://www.murlidharplyhardware.in` in `src/lib/seo.ts`.
   - Enforced `308` redirect from apex `murlidharplyhardware.in` to `https://www.murlidharplyhardware.in` in `src/proxy.ts`, preserving paths and query parameters.

2. **Metadata Cleanup & On-Page Optimization**
   - Removed obsolete `<meta name="keywords">` output from `src/lib/metadata.ts` and `src/app/layout.tsx`.
   - Added Search Console & Bing verification hooks in `src/app/layout.tsx` via `NEXT_PUBLIC_GSC_VERIFICATION` and `NEXT_PUBLIC_BING_VERIFICATION`.
   - Updated homepage metadata (`Murlidhar Ply & Hardware | Plywood & Hardware in Kapadwanj`) and added `LocalDiscoverySection` + expanded FAQs targeting local Kapadvanj/Kapadwanj queries and GSC kitchen cabinet / veneer queries.

3. **Structured Data & Internal Linking**
   - Added `alternateName` (`Murlidhar Hardware`, `Murlidhar Plywood`, `Murlidhar Ply and Hardware`) to `HardwareStore` / `HomeAndConstructionBusiness` schema.
   - Added `buildAboutPageJsonLd`, `buildContactPageJsonLd`, and `ItemList` enrichment on collection pages.
   - Linked product detail pages (`src/app/products/[slug]/page.tsx`) to relevant buying guides, category pages (`CategoryPageContent.tsx`) to matching guides, and guide detail pages (`src/app/guides/[slug]/page.tsx`) to comparison tables, visible publish/update dates, author attribution, and related products.

4. **Trust, Compliance & AI Search Readiness**
   - Created `/privacy-policy` and `/terms` pages and linked them in `Footer.tsx` and `sitemap.ts`.
   - Updated `src/app/robots.ts` with explicit search crawler policies (`Googlebot`, `Bingbot`, `OAI-SearchBot`) without enabling unapproved training crawlers.
   - Added `public/llms.txt` as a factual, non-fabricated entity summary.

5. **Privacy-Safe Conversion Tracking**
   - Created `src/lib/analytics.ts` and wired `whatsapp_click`, `phone_click`, `directions_click`, `product_enquiry`, and `generate_lead` across CTAs and `ContactForm.tsx` (active only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set; zero PII transmitted).
