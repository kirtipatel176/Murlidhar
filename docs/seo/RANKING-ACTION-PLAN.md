# Prioritized SEO Action Plan & Top-3 Ranking Opportunity Report

**Audit Date:** December 6, 2026  
**Authorization Note:** Per audit-first rules, no production files (`src/`, `next.config.ts`, `public/`) were modified during this audit phase, and nothing has been deployed without your approval.

---

## 1. Google Top-3 Ranking Opportunity Report

| Keyword Cluster | Current Rank | Target Rank | Target URL | Leading Competitors | Competitor Strengths | Existing Website Weaknesses | Content / Tech / Local / Authority Needs | Effort | Classification | Priority |
|---|---|---|---|---|---|---|---|---|---|---|
| Branded (`Murlidhar Ply & Hardware`, `Murlidhar Hardware Kapadwanj`) | Grounded (`murlidharplyhardware.in` + Justdial); splits on `Murlidhar Hardware` | **Top 1–3** | `/` & `/contact` | Nadiad `Murlidhar Hardware & Ply` (est. 1995), Ahmedabad branches, Justdial | Legacy directory history & ratings | Missing exact hours, real storefront photos, and `Kapadwanj` on live prod | Deploy `Kapadwanj` + `alternateName` schema; verify GBP & align Justdial/IndiaMART links to `www` | Low–Med | **Quick win** | **P0** |
| `Best hardware shop in Kapadwanj` / `Hardware shop in Kapadwanj` | Grounded alongside directories | **Top 3 + Local Pack** | `/` & `/products/hardware` | `justdial.com` (Noble, Jay), `indiamart.com` (Mahaakal Trader) | Directory authority, Meena Bazar citations, reviews | Duplicate `<h1>` on `/` without hardware/Kapadwanj terms; showcase links go to `?category=` | Deploy updates; fix `HorizontalCategoryShowcase` links; optimize GBP categories/hours/photos/reviews | Medium | **Short-term opportunity** | **P1** |
| `Plywood shop / dealers in Kapadwanj` | Grounded (`murlidharplyhardware.in`) | **Top 3 + Local Pack** | `/products/plywood` | `justdial.com` (Shree Krishna Plywood, Shivam, Shree Ram Ply) | Dholi Kui local citations, blockboard mentions | Homepage showcase links to `/products?category=plywood` instead of `/products/plywood`; stock photos | Point homepage link to `/products/plywood`; add real stocked plywood photos & thickness details; brand dealer links | Medium | **Short-term opportunity** | **P1** |
| `Best laminate shop / showroom in Kapadwanj` | Grounded | **Top 3** | `/products/laminates` | `justdial.com`, `indiamart.com` | Local directory breadth | Same `?category=laminates` internal link leak; no real shade folder photos | Direct homepage link to `/products/laminates`; showcase Merino/Royal Touché shade range with real photos | Low–Med | **Short-term opportunity** | **P1** |
| `Furniture hardware / Modular kitchen accessories in Kapadwanj` | Grounded | **Top 3** | `/products/furniture-fittings` | `justdial.com` (Jay, Noble), `hindwareappliances.com` | Local hardware reputation | Representative sample copy without real Hettich/Ebco fitting photos | Direct internal links + authentic hardware display photos & stocked fittings list | Medium | **Short-term opportunity** | **P1** |
| GSC Kitchen & Veneer Queries (`do people in india recommend veneer for kitchen cabinets?`, `kitchen cabinet materials`) | 1–2 GSC imp, 0 clicks | **Page 1–2** | `/guides/is-veneer-suitable-for-kitchen-cabinets-india` | `evospace.in`, `duroply.in`, `modscale.in` | Deep guides + years of authority | New guide created locally **is not deployed yet** | Deploy new guide with comparison table; interlink from `/` and `/products/laminates` | Low | **Quick win** | **P1** |
| GSC `type of laminate` & `carpentry tools` | 1 imp each, 0 clicks | **Page 1–2** | `/guides/different-types-of-decorative-laminates` & `/guides/essential-carpentry-tools-and-site-hardware` | `virlaminate.com`, `gopaengineering.com` | Tables & price breakdowns | Carpentry guide undeployed; laminate guide lacks table | Deploy carpentry guide; add comparison table to laminate guide | Low | **Medium-term opportunity** | **P2** |
| `Plywood dealers in Kheda district` / `Gujarat` | Not observed | **Page 1** | `/about`, `/services`, `/products/plywood` | Nadiad dealers (`Jalaram`, `Gurukrupa`), IndiaMART | Nadiad commercial hub density & backlinks | Low referring domains | Build Kheda/Gujarat manufacturer dealer links & authentic project showcase | High | **Medium-term opportunity** | **P2** |
| National Plywood (`best plywood in India`, `plywood price`, `BWP vs BWR`) | Not observed | **Top 10–20** | `/guides/bwp-vs-bwr-vs-mr-plywood-guide` | `greenply.com`, `centuryply.com`, `duroply.in` | Massive brand DR & backlinks | Brand-new site, zero national backlinks | Expand comparison cluster + earn citations over 6–12 months | Very High | **Highly competitive** | **P3** |

---

## 2. Prioritized Action Plan (Pending Approval)

### P0 — Critical Ranking Blockers (Immediate)
1. **Authorize & Deploy Pending Local SEO Updates** (`44` sitemap URLs, `Kapadwanj` spelling, `privacy-policy`, `terms`, `llms.txt`, 4 new GSC guides, `alternateName` schema) — *Effort: Low | Impact: High | Confidence: High*.
2. **Verify Apex DNS & Refresh Vercel Domain Panel** (confirm single Hostinger `A` record matches Vercel UI, click **Refresh** on `murlidharplyhardware.in`) — *Effort: Low (Manual) | Impact: High | Confidence: High*.
3. **Submit Updated Sitemap & Request Indexing in GSC** (`https://www.murlidharplyhardware.in/sitemap.xml`) and export full Queries/Pages reports — *Effort: Low (Manual) | Impact: High | Confidence: High*.

### P1 — High-Impact Ranking & Local Opportunities (Days 1–30)
4. **Fix Homepage Internal Link Routing (`HorizontalCategoryShowcase.tsx` & `ApplicationsSection.tsx`)**: Point cards directly to `/products/plywood`, `/products/laminates`, `/products/hardware`, and `/products/furniture-fittings` instead of `/products?category=...` — *Effort: Low | Impact: High | Confidence: High*.
5. **Unify Homepage `<h1>` & Improve Initial Render Visibility (`HeroSection.tsx`)**: Consolidate duplicate mobile/desktop `<h1>` into a single semantic `<h1>` and avoid `opacity: 0` initial state on hero text; tune `InitialLoader.tsx` duration/scope for faster LCP — *Effort: Medium | Impact: High | Confidence: Medium-High*.
6. **Complete Google Business Profile Optimization** (exact opening hours, primary/secondary categories, 10+ real storefront & showroom photos, `https://www.murlidharplyhardware.in/` URL, post-purchase genuine review workflow) — *Effort: Medium (Manual) | Impact: Very High | Confidence: High*.
7. **Supply Missing Verified Business Details** (exact Mon–Sat/Sun opening hours, business email, social links, founding year) so `LocalBusiness` schema and `/about` + `/contact` are 100% complete — *Effort: Low (Owner Input) | Impact: High | Confidence: High*.

### P2 — Organic Growth & Authority (Days 31–90)
8. **Replace Representative Product Copy & Stock Images** (`public/images/` -> compressed `.webp` real showroom/product photography with descriptive filenames; update `src/data/products.ts` from `isRepresentativeSample: true` to verified stocked SKUs/brands) — *Effort: Medium-High | Impact: High | Confidence: High*.
9. **Expand Guide Comparison Tables & National Cluster**: Add comparison table to `different-types-of-decorative-laminates`, expand `mdf-vs-hdhmr-boards-key-differences` to 3-way `Plywood vs MDF vs HDHMR`, and publish `Plywood Thickness Guide (6mm–19mm)` — *Effort: Medium | Impact: Medium | Confidence: Medium*.
10. **Build Local Citations & Manufacturer Dealer Links**: Claim IndiaMART, Sulekha, Bing Places, Apple Business Connect; request dealer-locator links from CenturyPly, Greenply, Action TESA, Merino, Royal Touché, Hettich, Ebco, Fevicol — *Effort: Medium (Manual) | Impact: High | Confidence: High*.
11. **Reduce Client JS Footprint**: Convert non-interactive homepage sections (`WhyChooseSection.tsx`, `ShowroomSection.tsx`) from GSAP/client components to lightweight CSS/Server Components — *Effort: Medium | Impact: Medium | Confidence: Medium*.

### P3 — Long-Term Authority & Expansion (Days 91–180)
12. **Interactive Material Calculators**: Build formula-transparent Plywood Sheet Calculator & Laminate Estimator (`/tools/sheet-calculator`) — *Effort: High | Impact: Medium-High | Confidence: Medium*.
13. **Multilingual Gujarati (`/gu`) & Hindi (`/hi`) Pages**: Launch human-reviewed translations of core local pages with `hreflang` once copy is approved — *Effort: High | Impact: Medium | Confidence: Medium*.
14. **Run Lighthouse & Search Console Cohort Review**: Re-measure Core Web Vitals (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1) and refine titles/descriptions using 90-day GSC query data — *Effort: Low | Impact: Medium | Confidence: High*.

---

## 3. 30 / 90 / 180-Day Summary Plan
- **Days 1–30:** Deploy pending SEO fixes, fix `HorizontalCategoryShowcase` + `HeroSection` `<h1>`/LCP issues (upon approval), refresh Vercel DNS, submit 44-URL sitemap in GSC & Bing, complete GBP overhaul + real photos, claim IndiaMART/Sulekha/Bing Places, collect verified hours/email/socials.
- **Days 31–90:** Swap stock photos for real compressed `.webp` showroom photos, update product specs with true stocked brands, secure manufacturer dealer links, expand laminate & 3-way board comparison guides, start steady genuine review acquisition.
- **Days 91–180:** Launch Plywood/Laminate Sheet Estimator, evaluate human-reviewed Gujarati/Hindi landing pages with `hreflang`, review 90-day GSC impressions/clicks/positions, and run PageSpeed/Lighthouse optimization pass.
