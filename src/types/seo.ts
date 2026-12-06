export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface PageMetadataInput {
  title: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noIndex?: boolean;
}

export interface CategorySeoContent {
  slug:
    | "plywood"
    | "laminates"
    | "hardware"
    | "furniture-fittings"
    | "adhesives"
    | "tools";
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  badge: string;
  intro: string;
  localContext: string;
  image: string;
  imageAlt: string;
  matchedCategorySlugs: string[];
  highlights: {
    title: string;
    detail: string;
  }[];
  applications: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedCategories: {
    label: string;
    href: string;
  }[];
  keywords: string[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readingTime: string;
  publishedAt: string;
  updatedAt: string;
  excerpt: string;
  coverImage: string;
  coverImageAlt: string;
  keywords: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    table?: {
      headers: string[];
      rows: string[][];
    };
  }[];
  localTip: string;
  relatedCategoryHref: string;
  relatedCategoryLabel: string;
}
