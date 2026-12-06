# Production Deployment, DNS, Analytics & Search Console Checklist

## 1. Registrar DNS & Vercel Domain Setup

- **Target Canonical Domain:** `https://www.murlidharplyhardware.in`
- **DNS Records at Registrar (Hostinger / `dns-parking.com`):**
  1. `www` (`CNAME`): `0f97da07bfa70e50.vercel-dns-017.com.` (ensure no conflicting `A` / `AAAA` record on `www`).
  2. `@` (`murlidharplyhardware.in`, `A` record): Keep **only** the Vercel-assigned IP (`216.198.79.1` or `76.76.21.21` as shown in Vercel Domains); remove any legacy IP (`2.57.91.91`) or conflicting `AAAA` record.
- **Vercel Dashboard (`Project Settings → Domains`):**
  1. Confirm `www.murlidharplyhardware.in` is assigned to **Production** (Valid Configuration).
  2. Set `murlidharplyhardware.in` to **Redirect to `www.murlidharplyhardware.in` (308)** and click **Refresh**.
  3. Confirm SSL certificates are valid for both domains.

## 2. Optional Environment Variables (Vercel)

No secrets are required to run the site. Add these **optional** `NEXT_PUBLIC_*` variables in **Vercel → Project Settings → Environment Variables** when ready:

```env
NEXT_PUBLIC_SITE_URL=https://www.murlidharplyhardware.in
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GSC_VERIFICATION=your-google-site-verification-token
NEXT_PUBLIC_BING_VERIFICATION=your-bing-msvalidate-token
```

*(Note: After adding `NEXT_PUBLIC_*` variables, trigger a Vercel redeploy so they are baked into the build.)*

## 3. Google Search Console & Bing Webmaster Setup

1. Open **Google Search Console** for the `https://www.murlidharplyhardware.in` (or Domain `murlidharplyhardware.in`) property.
2. Under **Sitemaps**, submit: `https://www.murlidharplyhardware.in/sitemap.xml`.
3. Under **URL Inspection**, test live URLs for `/`, `/products`, `/products/plywood`, `/products/laminates`, `/products/hardware`, `/guides`, `/about`, and `/contact`, then click **Request Indexing**.
4. Import/verify the property in **Bing Webmaster Tools** and submit `https://www.murlidharplyhardware.in/sitemap.xml`.

## 4. Pre- & Post-Deploy Verification

- [ ] `npm run lint` passes with 0 errors.
- [ ] `npm run build` succeeds with 0 TypeScript/build errors.
- [ ] `https://www.murlidharplyhardware.in/robots.txt` returns `HTTP 200` and allows Googlebot/Bingbot/OAI-SearchBot.
- [ ] `https://www.murlidharplyhardware.in/sitemap.xml` returns `HTTP 200` with canonical `www` URLs only.
- [ ] `https://murlidharplyhardware.in/` redirects `308` → `https://www.murlidharplyhardware.in/`.
- [ ] `/privacy-policy`, `/terms`, `/sitemap`, and `/404` (`not-found`) return expected statuses and render cleanly.
- [ ] Rich Results Test & Schema.org Validator report zero syntax/schema errors.
