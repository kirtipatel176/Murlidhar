# Technical SEO, Crawling & Performance Audit

**Audit Date:** December 6, 2026  
**Framework:** Next.js `16.4.6` (App Router, React `19.3.0`, Webpack production build)  
**Production Host:** Vercel (`https://www.murlidharplyhardware.in/`)

---

## 1. Live Production Verification (`2026-12-06`)

| Endpoint / Check | Live Result | Notes |
|---|---|---|
| `https://www.murlidharplyhardware.in/` | `HTTP/2 200` (`ttfb=0.22s` cached, `2.21s` cold; `169KB` HTML) | `<link rel="canonical" href="https://www.murlidharplyhardware.in"/>`, `<meta name="robots" content="index, follow"/>` |
| `https://murlidharplyhardware.in/` (apex) | `HTTP/2 308` -> `https://www.murlidharplyhardware.in/` | Redirect working at edge (`server: Vercel`) |
| `http://www.murlidharplyhardware.in/` | `HTTP/1.0 308` -> `https://www.murlidharplyhardware.in/` | HTTP -> HTTPS working |
| `/robots.txt` | `HTTP/2 200` | Currently live with `*` Allow `/` & `Sitemap: https://www.murlidharplyhardware.in/sitemap.xml` |
| `/sitemap.xml` | `HTTP/2 200` | Live serves `38` URLs; local workspace build has `44` URLs ready to deploy |
| Core public routes (`/products`, `/products/plywood`, `/laminates`, `/hardware`, `/brands`, `/services`, `/guides`, `/about`, `/contact`, `/sitemap`) | All `HTTP/2 200` (`ttfb=0.47s–0.83s`) | No 5xx/4xx errors |

---

## 2. Technical & Performance Issues Found in Codebase

| Severity | Issue Description | Affected URLs / Scope | Evidence & Source File | Potential SEO / CWV Impact | Recommended Fix | Effort |
|---|---|---|---|---|---|---|
| **P0** | **Uncommitted local SEO updates not yet deployed** | `/privacy-policy`, `/terms`, 4 new guides, `Kapadwanj` copy, `llms.txt` | `git status` shows 21 modified + 6 untracked dirs/files | Live `sitemap.xml` still has 38 URLs instead of 44; live site lacks `Kapadwanj` alternate spelling & GSC veneer/tools guides | Deploy after user authorization | Low |
| **P1** | **Homepage `HorizontalCategoryShowcase` & `ApplicationsSection` link to parameterized `/products?category=...` instead of SEO category routes** | `/` -> `/products?category=plywood` etc. | `src/components/sections/HorizontalCategoryShowcase.tsx:82`, `src/components/sections/ApplicationsSection.tsx:19,28,37,46` | Dilutes internal link equity away from `/products/plywood`, `/products/laminates`, `/products/hardware`, `/products/furniture-fittings`; encourages crawl of `?category=` variants | Map category links cleanly to `/products/plywood`, `/products/laminates`, `/products/hardware` (keep `?category=` only for sub-types without dedicated pages like `hdhmr`) | Low |
| **P1** | **Duplicate `<h1>` elements on Homepage & `opacity: 0` initial state** | `/` | `src/components/sections/HeroSection.tsx:135,296` + `RevealText.tsx:29` | Renders two `<h1>` tags in DOM (mobile + desktop); hero text initializes at `opacity: 0, y: 108%` delaying LCP text visibility until hydration/animation finishes | Consolidate to one responsive `<h1>` with descriptive SEO-friendly copy or keep immediate `opacity: 1` on `<h1>` | Medium |
| **P1** | **1.5s `InitialLoader` full-screen splash overlay on first session visit** | All entry pages | `src/components/animations/InitialLoader.tsx:29-50` (`fixed inset-0 z-[100]`, 1500ms timeout) | Masks LCP element behind a white overlay for ~1.5s–2.1s on first client visit (lab LCP penalty on Lighthouse!) | Shorten duration (`600ms`), disable on non-home routes, or make optional while preserving brand feel | Low |
| **P1** | **Excessive `"use client"` & GSAP/Motion bundle weight on Homepage** | `/` & shared layout | `SmoothScrollProvider.tsx` (Lenis), `Navbar.tsx`, `WhyChooseSection.tsx`, `ShowroomSection.tsx`, `FaqSection.tsx`, `Footer.tsx` | Increases hydration JS / Total Blocking Time (TBT) and INP risk on mid-range mobile devices | Keep animations where essential (`HeroSection`, `HorizontalCategoryShowcase`, `ApplicationsSection`) and convert static text/grid sections (`WhyChooseSection`, `ShowroomSection`) to Server Components or CSS animations | Medium |
| **P2** | **Uncompressed / generic-named source JPEGs** | Sitewide images | `public/images/`: `cat-hardware.jpg` (859K), `hero-interior.jpg` (734K), `cat-laminates.jpg` (691K), `cat-adhesives-tools.jpg` (680K), `cat-plywood.jpg` (678K), `cat-mdf-hdhmr.jpg` (583K) | Even with `next/image` AVIF/WebP optimization, generic shared images weaken Google Images uniqueness and source compression | Replace with authentic compressed `.webp` showroom & product images with descriptive filenames | Medium |
| **P2** | **Google Fonts cold fetch & external Google Maps iframe weight** | `/contact` & global | `src/app/layout.tsx` (3 font families: Jakarta, JetBrains Mono, Orbitron) & `src/app/contact/page.tsx:114` | 3 font families add CSS/font payload; `/contact` iframe loads `maps.google.com` eagerly inside layout (`loading="lazy"` is set, which is good) | Keep `loading="lazy"` on map iframe; verify Orbitron is only loaded if needed for the footer wordmark | Low |
| **P2** | **Root `murlidharplyhardware.in` DNS legacy resolver caching** | `murlidharplyhardware.in` | Local DNS returned `2.57.91.91` earlier while `8.8.8.8`/`1.1.1.1`/`ns1.dns-parking.com` return `216.198.79.1` | May still show `Invalid Configuration` in Vercel Domains until refreshed | Confirm single `A` record (`216.198.79.1` or `76.76.21.21` per Vercel UI) and click **Refresh** in Vercel Domains | Low (Manual) |

---

## 3. Core Web Vitals Assessment (Codebase vs. Field/Lab Tools)

- **Real-User Field Data (CrUX / GSC CWV):** **Not Evaluated** (insufficient site traffic/no CrUX API export).
- **Lab Measurements (Lighthouse Mobile/Desktop):** **Not Evaluated** (no headless Chrome Lighthouse run executed on live production).
- **Observed Server Timing (`curl`, `2026-12-06`):**
  - Cached `/` TTFB: **`0.22s`** (Fast, well below `0.8s` guideline).
  - Cold edge `/` TTFB: **`2.21s`** (likely Vercel cold serverless/proxy invocation — acceptable when warm, watch edge caching).
  - Subpage TTFBs (`/products`, `/guides`, `/about`, `/contact`): **`0.47s – 0.83s`**.
- **CWV Risk Summary:**
  - **LCP Risk (Medium):** Driven by `InitialLoader.tsx` (`1500ms` full-screen overlay) and `HeroSection.tsx` (`opacity: 0` initial text/image clip animation).
  - **CLS Risk (Low):** Explicit `aspect-[4/3]` / `aspect-[16/10]` containers and `width`/`height` on `next/image` keep layout shifts minimal.
  - **INP Risk (Low-Medium):** Lenis smooth scroll + GSAP ScrollTrigger + Motion hydration on lower-end Android mobile phones.
