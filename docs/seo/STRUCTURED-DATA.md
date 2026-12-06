# Structured Data & Schema Architecture — Murlidhar Ply & Hardware

All JSON-LD blocks are rendered server-side via `src/components/seo/JsonLd.tsx` and builders in `src/lib/structured-data.ts`. Entity identifiers (`@id`) consistently resolve to `https://www.murlidharplyhardware.in`.

## 1. Implemented Schema Types

| Schema Type | Location | Entity `@id` / Role | Verified Fields Included |
|---|---|---|---|
| `HardwareStore` & `HomeAndConstructionBusiness` | `RootLayout` (`LocalBusinessSchema`) | `https://www.murlidharplyhardware.in/#organization` | `name`, `alternateName`, `url`, `logo`, `image`, `description`, `telephone`, `address`, `geo`, `areaServed` (with `Kapadwanj` `alternateName`), `hasMap`, `contactPoint` |
| `WebSite` | `RootLayout` (`LocalBusinessSchema`) | `https://www.murlidharplyhardware.in/#website` | `url`, `name`, `inLanguage: "en-IN"`, `publisher` referencing `#organization` |
| `AboutPage` | `/about` | `https://www.murlidharplyhardware.in/about` | `name`, `description`, `url`, `about` referencing `#organization`, `isPartOf` referencing `#website` |
| `ContactPage` | `/contact` | `https://www.murlidharplyhardware.in/contact` | `name`, `description`, `url`, `mainEntity` referencing `#organization`, `isPartOf` referencing `#website` |
| `CollectionPage` + `ItemList` | `/products`, `/products/[category]`, `/guides` | Page canonical URLs | `name`, `description`, `url`, `mainEntity` (`ItemList` of category products/guides), `isPartOf` referencing `#website` |
| `BreadcrumbList` | All interior pages via `Breadcrumbs.tsx` | Page-level hierarchy | Accurate `position`, `name`, and canonical `item` URLs |
| `Product` | `/products/[slug]` (14 product detail pages) | Product canonical URL | `sku`, `name`, `description`, `image`, `category`, `url`, `additionalProperty` (`PropertyValue` specs), `mainEntityOfPage` |
| `Article` | `/guides/[slug]` (14 buying guides) | Guide canonical URL | `headline`, `description`, `image`, `datePublished`, `dateModified`, `author`, `publisher`, `mainEntityOfPage` |
| `FAQPage` | `/` (`FaqSection`) & 6 category pages | Page-level FAQs | Only visible, factual Q&As rendered on the page |

## 2. Schema Integrity Guardrails

- **No invented commercial attributes:** No fake `AggregateRating`, `Review`, `price`, `availability`, or `openingHoursSpecification` fields are generated until verified values are supplied.
- **Validation tools:** Test production URLs with Google Rich Results Test (`https://search.google.com/test/rich-results`) and Schema.org Validator (`https://validator.schema.org/`).
