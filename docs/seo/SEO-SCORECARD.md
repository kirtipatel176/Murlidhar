# Internal SEO Audit Scorecard (Out of 100)

**Audit Date:** December 6, 2026  
**Scope Assessed:** Live production (`https://www.murlidharplyhardware.in/`) + local codebase (`src/`).  
> **Disclaimer:** This is an internal engineering & SEO audit score reflecting observed technical/content readiness—it is **not** an official Google SEO score, PageRank metric, or ranking probability. Categories requiring unavailable third-party tools (Backlinks, real-user CWV/Lighthouse) are scored conservatively on observed evidence and explicitly noted as partially **Not Evaluated**.

---

## Scorecard Summary

| Category | Max Score | Score | Status / Assessment Summary |
|---|---:|---:|---|
| Technical SEO | 15 | **12** | HTTPS, canonical `www`, apex `308`, Next.js SSR/SSG, custom 404/error pages pass. Deducted for uncommitted local changes, duplicate `<h1>` in `HeroSection`, and `?category=` internal links in `HorizontalCategoryShowcase`. |
| Crawling and indexing | 10 | **8** | Live `robots.txt` & `sitemap.xml` (`38` live / `44` local) return `200`, zero `noindex` on public pages, `site:` indexed. Deducted because full GSC **Pages (Indexing)** report is unavailable and latest 6 routes are undeployed. |
| On-page SEO | 10 | **7** | Unique titles/descriptions across all 44 pages, clean breadcrumbs, obsolete `meta keywords` removed locally. Deducted for generic homepage `<h1>` (`Quality Materials. Trusted Solutions.`), undeployed metadata fixes, and unoptimized image filenames. |
| Local SEO | 20 | **11** | Consistent NAP, verified map pin (`23.0253414, 73.0816991`), Justdial listing (~5.0), `Kapadvanj`/`Kapadwanj` copy added locally. Deducted for missing exact opening hours, real storefront photos, GBP Insights verification, and Gujarat-wide "Murlidhar Hardware" brand collision. |
| Keyword targeting | 10 | **7** | Strong category structure + GSC-targeted veneer/kitchen/carpentry guides created locally. Deducted because homepage showcase links bypass SEO category URLs and national thickness/3-way board comparisons are incomplete. |
| Content quality | 10 | **6** | Good 14-guide knowledge base with comparison tables; **weakened** by `"Representative showroom offering"` placeholder product copy and reused stock images across 14 product pages. |
| Backlinks and authority | 10 | **2** *(Partial — Not Evaluated)* | Only 1 directory citation (`justdial.com`) observed in live search; no IndiaMART or manufacturer dealer backlinks observed. Full Ahrefs/Semrush/GSC Links data **Not Evaluated**. |
| Performance | 5 | **3** *(Partial — Not Evaluated)* | Fast cached HTML (`0.22s` TTFB), `next/image` AVIF/WebP. Deducted for `1.5s` `InitialLoader` splash, heavy client JS (`GSAP`, `Lenis`, `Motion`, canvas), and `583K–859K` source JPEGs. Lab Lighthouse & CrUX **Not Evaluated**. |
| Structured data | 5 | **4** | Validated `HardwareStore`/`HomeAndConstructionBusiness`, `WebSite`, `AboutPage`, `ContactPage`, `CollectionPage`/`ItemList`, `Product`, `Article`, `BreadcrumbList`, `FAQPage`. Deducted 1 pt for missing `openingHoursSpecification`, `email`, `sameAs`, and undeployed local schema upgrades. |
| AI search readiness | 5 | **4** | Already grounded in Google search summaries; `OAI-SearchBot` allowed & `llms.txt` + comparison tables created locally. Deducted 1 pt because latest updates are undeployed and brand collision with Nadiad/Ahmedabad stores persists. |
| **Total** | **100** | **64** | **Strong technical foundation; biggest ranking upside lies in deploying local fixes, fixing homepage internal links/H1, GBP completeness, authentic photos/reviews, and local/brand citations.** |
