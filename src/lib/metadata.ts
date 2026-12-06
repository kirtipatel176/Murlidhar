import type { Metadata } from "next";
import { PageMetadataInput } from "@/types/seo";
import {
  DEFAULT_OG_IMAGE,
  SEO_BUSINESS,
  getAbsoluteAssetUrl,
  getCanonicalUrl,
} from "@/lib/seo";

export function createPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = `${SEO_BUSINESS.name} — Plywood, Laminates & Hardware in Kapadvanj`,
  type = "website",
  noIndex = false,
}: PageMetadataInput): Metadata {
  const canonical = getCanonicalUrl(path);
  const ogImageUrl = getAbsoluteAssetUrl(image);
  const resolvedTitle = absoluteTitle ?? `${title} | ${SEO_BUSINESS.name}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title: resolvedTitle,
      description,
      url: canonical,
      type,
      locale: "en_IN",
      siteName: SEO_BUSINESS.name,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [ogImageUrl],
    },
  };
}
