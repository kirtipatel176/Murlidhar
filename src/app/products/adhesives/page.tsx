import React from "react";
import { CATEGORY_SEO_DATA } from "@/data/category-seo";
import { createPageMetadata } from "@/lib/metadata";
import { CategoryPageContent } from "@/components/seo/CategoryPageContent";

const category = CATEGORY_SEO_DATA.adhesives;

export const metadata = createPageMetadata({
  title: category.metaTitle,
  description: category.metaDescription,
  path: `/products/${category.slug}`,
  keywords: category.keywords,
  image: category.image,
  imageAlt: category.imageAlt,
});

export default function AdhesivesCategoryPage() {
  return <CategoryPageContent category={category} />;
}
