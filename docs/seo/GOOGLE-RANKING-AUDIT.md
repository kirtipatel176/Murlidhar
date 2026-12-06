# Google Search Ranking & SEO Competitor Audit — Executive Summary & Root Cause Analysis

**Business:** Murlidhar Ply & Hardware  
**Location:** 23GJ+4MP, Gayatri Society, Kapadvanj (Kapadwanj), Kheda District, Gujarat 387620, India  
**Production Domain:** `https://www.murlidharplyhardware.in/`  
**Audit Date:** December 6, 2026  
**Research Sources:** Live HTTP/DNS inspection of `https://www.murlidharplyhardware.in/` and `https://murlidharplyhardware.in/`, local Next.js codebase inspection (`src/`, `next.config.ts`, `public/`), live web search (`search_web` grounding on 2026-12-06), and user-provided Google Search Console 8-query dataset.  
**Data Limitations:** Direct Google Search Console property exports (full query/page/country/device tables), Google Business Profile Insights, Google Keyword Planner, Ahrefs/Semrush backlink databases, and Google PageSpeed/CrUX field metrics were unavailable in this environment. Where third-party metrics are unavailable, they are explicitly marked **N/A / Not Evaluated**—never fabricated.

---

## 1. Executive Summary

- **Current SEO Health:** Technologically solid on live Vercel production (`www.murlidharplyhardware.in` returns `HTTP 200`, apex `murlidharplyhardware.in` redirects `HTTP 308` to `www`, `robots.txt` allows crawling, and `sitemap.xml` serves `38` URLs live; `44` URLs are ready in the uncommitted local build). Earlier Search Console crawl blocks (`Blocked by robots.txt`) stemmed from pre-launch/deployment history and have been resolved on the live host.
- **Critical Entity Finding (Why Branded & Local Visibility Splits):** Live search research on `2026-12-06` shows multiple unrelated businesses named **"Murlidhar Hardware"** or **"Murlidhar Hardware & Ply"** across Gujarat—including a long-standing **Murlidhar Hardware & Ply in Nadiad (Kheda district)**, plus stores in **Ahmedabad, Surat, Rajkot, and Junagadh**. Without stronger Kapadvanj/Kapadwanj disambiguation, Google Business Profile signals, and local citations, branded queries like `murlidhar hardware` split intent across cities.
- **Internal Audit Score:** **64 / 100** *(internal engineering & SEO readiness rubric; excludes unmeasured backlink metrics and lab/field CWV tools; not an official Google score or ranking probability)*. See [SEO-SCORECARD.md](./SEO-SCORECARD.md).

---

## 2. Root Cause Analysis (15 Core Questions)

### 1. Why is my website not ranking first for branded searches (`murlidhar hardware`, `murlidhar`)?
- **Observed Evidence:** Live web search (`2026-12-06`) returns at least 6 different Gujarat hardware businesses using "Murlidhar Hardware" (Kapadvanj, Nadiad, Ahmedabad Krishnanagar/Nikol/Gota, Surat, Rajkot, Junagadh), plus Justdial/Magicpin directories that hold older domain history and reviews. Meanwhile, the website is newly launched (initial commits Nov 28–30, 2026) and GSC shows only 7 impressions for `murlidhar hardware` and 1 for `murlidhar`.
- **Root Cause:** Brand-name collision across Gujarat + brand-new website domain age + unlinked local citations/GBP prominence compared to established directory profiles.

### 2. Why is my website not ranking for `best hardware shop in Kapadwanj`?
- **Observed Evidence:** Live search for `best hardware shop in Kapadwanj OR Kapadvanj` surfaces Justdial, IndiaMART, Deldure, and local competitors (`Noble Hardware And Sanitaryware`, `Jay Hardware`, `Mahaakal Trader & Co.`, `Raj Hardware Stores`) alongside `murlidharplyhardware.in`. Note that `www.murlidharplyhardware.in` currently uses `Kapadvanj` in most primary headings/titles while `Kapadwanj` was only recently added locally (not yet deployed to Vercel!).
- **Root Cause:** (a) Spelling gap on live production (`Kapadwanj` vs `Kapadvanj`), (b) homepage hero `<h1>` ("Quality Materials. Trusted Solutions.") lacks commercial hardware/plywood + city terms, and (c) aggregator domains (Justdial/IndiaMART) currently hold stronger local citation prominence.

### 3. Why are competitors appearing above my website?
- **Observed Evidence:** Local directories (`justdial.com`, `indiamart.com`) rank at the top of local commercial SERPs because of high domain authority, structured local review counts, and years of indexed citations. Nationally (`best plywood in India`, `BWP vs BWR`, `kitchen cabinet materials`), manufacturers (`greenply.com`, `duroply.in`, `sylvanply.com`) and established content hubs (`evospace.in`, `modscale.in`) rank with deep comparison guides, pricing tables, and years of topical backlinks.
- **Hypothesis:** As `murlidharplyhardware.in` deploys its local discovery content, earns genuine Google reviews, and builds local directory links pointing to `https://www.murlidharplyhardware.in/`, it can outperform thin directory profiles for Kapadvanj/Kapadwanj showroom queries.

### 4. Why am I receiving impressions but no clicks?
- **Observed Evidence:** Total GSC dataset has only **16 impressions and 0 clicks** across 8 queries (`murlidhar hardware`: 7, `kitchen cabinet materials`: 2, `main hardware india pvt ltd`: 2, others: 1 each).
- **Root Cause:** Statistically **too small a sample** to diagnose a CTR issue (likely ranking on page 2–5 or brief test impressions). *We explicitly do not infer CTR problems from 16 total impressions.*

### 5. Are important pages indexed correctly?
- **Observed Evidence:** `site:murlidharplyhardware.in` on `2026-12-06` returns active indexed summaries of Murlidhar's categories, brands, and contact details. Live production `robots.txt` (`HTTP 200`), `sitemap.xml` (`HTTP 200`, 38 URLs), and `https://murlidharplyhardware.in/` (`HTTP 308` -> `www`) are healthy.
- **Gap:** Newly created local pages (`/privacy-policy`, `/terms`, and 4 new guides) are in the local workspace and **not yet deployed** to production. Exact per-URL indexation count requires GSC **Pages (Indexing)** export.

### 6. Is my website targeting the wrong keywords?
- **Partially:** The site targets `Kapadvanj` well, **but** live production largely missed the alternate spelling `Kapadwanj`, national comparison queries (like the GSC query `do people in india recommend veneer for kitchen cabinets?`), and homepage commercial positioning (`Hardware` / `Plywood` / `Kapadwanj` in visible hero headings).

### 7. Is the website content insufficient?
- **Observed Evidence:** Product detail pages (`/products/[slug]`) are marked `"Representative showroom offering"` (`isRepresentativeSample: true`) with generic `4-bullet` specifications and identical placeholder/representative photography (`cat-plywood.jpg`, `cat-hardware.jpg`), and `/brands` displays general brand summaries without downloadable shade catalogues or real showroom stock photos.
- **Impact:** Thin/representative product copy limits national product rankings and E-E-A-T trust compared to real product sheets and authentic showroom imagery.

### 8. Are local SEO signals missing?
- **Partially:** NAP (`Murlidhar Ply & Hardware`, `23GJ+4MP, Gayatri Society, Kapadvanj, Gujarat 387620`, `+91 94299 59415`) and `GeoCoordinates` (`23.0253414, 73.0816991`) are present, **but** exact daily opening hours (`openingHoursSpecification`), email, social profiles (`sameAs`), real storefront photos, and verified local citations linking to `https://www.murlidharplyhardware.in/` are missing.

### 9. Is Google Business Profile properly optimized?
- **Not Evaluated (Direct GBP Access Unavailable):** Live search shows a Justdial profile and Google Maps pin (`23.0253414, 73.0816991`), but GBP dashboard fields (categories, products, hours, photos, review count, website URL consistency) require direct verification by the owner.

### 10. Are technical issues preventing rankings?
- **Live Production Check:** Previous critical blockers (`robots.txt` crawl block, missing Tailwind CSS in webpack build, blocked Google Maps CSP `frame-src`, missing `favicon.ico`, apex domain not redirecting) were diagnosed and fixed.
- **Remaining Technical Issues:**
  1. Uncommitted local SEO updates (4 new guides, `privacy-policy`, `terms`, `llms.txt`) are not deployed yet.
  2. `HeroSection.tsx` renders **two `<h1>` elements** in DOM and animates hero text from `opacity: 0` on hydration.
  3. Root `layout.tsx` wraps the entire app in multiple client providers (`SmoothScrollProvider`, `InitialLoader` 1.5s splash overlay, `PageTransition`), plus `WhyChooseSection` / `ShowroomSection` / `FaqSection` / `Footer` are `"use client"` with GSAP/Motion bundles.
  4. Source images in `public/images/` are large (`583KB–859KB` JPEGs, `4.2MB` total) with generic filenames (`cat-hardware.jpg`, `about-us.jpg`).

### 11. Are backlinks or business citations insufficient?
- **Observed Evidence (Limited):** Only `justdial.com` and `murlidharplyhardware.in` surfaced in live web searches for the Kapadvanj business. No links from manufacturer dealer locators (CenturyPly, Greenply, Hettich, Merino) or IndiaMART/Sulekha/Bing Places were observed in search results. Full backlink counts require Ahrefs/Semrush/GSC Links report.

### 12. Is the website architecture limiting visibility?
- **Mostly Clean, With Gaps:** Flat, logical URL structure (`/products`, `/products/[category]`, `/products/[slug]`, `/guides/[slug]`), **but** category URLs in `HorizontalCategoryShowcase.tsx` link to parameterized `/products?category=plywood` instead of the dedicated SEO category pages `/products/plywood`! That wastes internal link equity!

### 13. Which pages have the strongest ranking potential?
1. `/` (Homepage) — Branded & Kapadvanj/Kapadwanj hardware/plywood queries.
2. `/products/plywood`, `/products/laminates`, `/products/hardware`, `/products/furniture-fittings` — Local commercial category intent.
3. `/guides/is-veneer-suitable-for-kitchen-cabinets-india` & `/guides/choosing-materials-for-kitchen-cabinets` — Already aligned with actual GSC impressions (`kitchen cabinet materials`, `veneer for kitchen cabinets`).
4. `/guides/different-types-of-decorative-laminates` & `/guides/bwp-vs-bwr-vs-mr-plywood-guide` — Informational national & regional entry points.

### 14. Which keywords should receive immediate attention?
- `Murlidhar Ply & Hardware` / `Murlidhar Hardware Kapadvanj` / `Kapadwanj`
- `Best hardware shop in Kapadwanj` / `Hardware shop in Kapadvanj`
- `Plywood shop in Kapadwanj` / `Plywood dealers in Kapadvanj`
- `Decorative laminates in Kapadwanj` / `Furniture hardware shop in Kapadwanj`
- `Kitchen cabinet materials` / `Is veneer suitable for kitchen cabinets in India` / `Types of laminates`

### 15. What are the ten highest-impact improvements?
1. **Deploy pending SEO updates** (canonical `www` fixes, `privacy-policy`, `terms`, 4 new GSC guides, `llms.txt`, `Kapadwanj` spelling) to Vercel.
2. **Fix internal links in `HorizontalCategoryShowcase.tsx` & `ApplicationsSection.tsx`** to point to `/products/plywood`, `/products/laminates`, `/products/hardware` instead of parameterized `/products?category=...` URLs.
3. **Unify `HeroSection.tsx` to a single semantic `<h1>`** and ensure hero text is immediately visible (`opacity: 1`) without waiting for JS animation.
4. **Optimize & verify Google Business Profile** (exact opening hours, categories, `https://www.murlidharplyhardware.in/` URL, real storefront/interior photos, genuine review requests).
5. **Disambiguate Murlidhar Ply & Hardware (Kapadvanj/Kapadwanj)** from Nadiad/Ahmedabad "Murlidhar Hardware" stores via consistent NAP citations (IndiaMART, Justdial, Sulekha, Bing Places).
6. **Add verified business hours, official email, and social profiles** into `BUSINESS_INFO` and `LocalBusiness` JSON-LD (`openingHoursSpecification`, `email`, `sameAs`).
7. **Replace representative stock text & duplicate images** with real showroom photos (`.webp`, descriptive filenames) and genuine stocked brand/product details.
8. **Reduce Homepage Client JS & `InitialLoader` LCP friction** (convert static sections like `WhyChooseSection` / `FaqSection` / `LocalDiscoverySection` cleanly, evaluate removing or shortening the 1.5s `InitialLoader` splash).
9. **Submit updated 44-URL sitemap** to Google Search Console & Bing Webmaster Tools and inspect core category & guide pages.
10. **Build manufacturer dealer backlinks & local Kheda trade citations** (CenturyPly, Greenply, Action TESA, Merino, Royal Touché, Hettich, Ebco).
