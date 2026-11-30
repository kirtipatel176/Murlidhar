import { BreadcrumbItem, GuideArticle } from "@/types/seo";
import { Product } from "@/types";
import {
  SEO_BUSINESS,
  SERVICE_AREAS,
  SITE_URL,
  getAbsoluteAssetUrl,
  getCanonicalUrl,
} from "@/lib/seo";

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["HardwareStore", "HomeAndConstructionBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: SEO_BUSINESS.name,
    url: SITE_URL,
    logo: getAbsoluteAssetUrl(SEO_BUSINESS.logoPath),
    image: [
      getAbsoluteAssetUrl(SEO_BUSINESS.showroomImagePath),
      getAbsoluteAssetUrl("/images/hero-interior.jpg"),
    ],
    description:
      "Plywood, decorative laminates, MDF, HDHMR boards, furniture fittings, adhesives, carpentry tools, and architectural hardware retailer in Gayatri Society, Kapadvanj, Kheda, Gujarat.",
    telephone: SEO_BUSINESS.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: SEO_BUSINESS.streetAddress,
      addressLocality: SEO_BUSINESS.locality,
      addressRegion: SEO_BUSINESS.region,
      postalCode: SEO_BUSINESS.postalCode,
      addressCountry: SEO_BUSINESS.country,
    },
    areaServed: SERVICE_AREAS.map((area) => ({
      "@type": "City",
      name: `${area}, Gujarat`,
      ...(area === "Kapadvanj" ? { alternateName: "Kapadwanj" } : {}),
    })),
    geo: {
      "@type": "GeoCoordinates",
      latitude: 23.0253414,
      longitude: 73.0816991,
    },
    hasMap: SEO_BUSINESS.mapsQueryUrl,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SEO_BUSINESS.phoneDisplay,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Gujarati", "Hindi"],
    },
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: getCanonicalUrl(item.href),
    })),
  };
}

export function buildProductJsonLd(product: Product) {
  const productUrl = getCanonicalUrl(`/products/${product.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    sku: product.id,
    name: product.name,
    description: product.description,
    image: product.gallery.map((img) => getAbsoluteAssetUrl(img)),
    category: product.categoryLabel,
    url: productUrl,
    additionalProperty: product.specifications.map((spec) => ({
      "@type": "PropertyValue",
      name: spec.label,
      value: spec.value,
    })),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": productUrl,
    },
  };
}

export function buildCollectionPageJsonLd(
  name: string,
  description: string,
  path: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: getCanonicalUrl(path),
    isPartOf: {
      "@type": "WebSite",
      name: SEO_BUSINESS.name,
      url: SITE_URL,
    },
  };
}

export function buildArticleJsonLd(article: GuideArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: [getAbsoluteAssetUrl(article.coverImage)],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: SEO_BUSINESS.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SEO_BUSINESS.name,
      logo: {
        "@type": "ImageObject",
        url: getAbsoluteAssetUrl(SEO_BUSINESS.logoPath),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": getCanonicalUrl(`/guides/${article.slug}`),
    },
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SEO_BUSINESS.name,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildFaqJsonLd(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
