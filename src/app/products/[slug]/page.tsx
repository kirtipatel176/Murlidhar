import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { GUIDE_ARTICLES } from "@/data/articles";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";
import { ProductCard } from "@/components/products/ProductCard";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { buildProductJsonLd } from "@/lib/structured-data";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return createPageMetadata({
    title: `${product.name} in Kapadvanj`,
    description: `${product.shortDescription} Available for enquiry at Murlidhar Ply & Hardware, Kapadvanj, Gujarat.`,
    path: `/products/${product.slug}`,
    image: product.image,
    imageAlt: `${product.name} at Murlidhar Ply & Hardware Kapadvanj`,
    keywords: [product.name, product.categoryLabel, "Kapadvanj"],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const related = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  )
    .concat(
      PRODUCTS.filter(
        (p) => p.slug !== product.slug && p.category !== product.category
      )
    )
    .slice(0, 3);

  const relatedGuides = GUIDE_ARTICLES.filter(
    (g) =>
      g.relatedCategoryHref.includes(product.category) ||
      g.title.toLowerCase().includes(product.categoryLabel.toLowerCase())
  ).slice(0, 3);

  const displayGuides =
    relatedGuides.length > 0 ? relatedGuides : GUIDE_ARTICLES.slice(0, 3);

  return (
    <div className="pt-20 pb-16 sm:pt-24 lg:pt-32 lg:pb-24 bg-[#ffffff]">
      <JsonLd data={buildProductJsonLd(product)} />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: product.name, href: `/products/${product.slug}` },
          ]}
          className="mb-8"
        />
        <ProductDetailClient product={product} />

        {related.length > 0 && (
          <section className="mt-20 pt-14 border-t border-[#e5e7eb]">
            <span className="inline-block bg-[#f7f7f7] rounded-full px-3 py-1 text-xs font-medium text-[#121317] mb-3">
              Related Materials
            </span>
            <h2 className="text-3xl sm:text-[36px] font-[450] tracking-[-0.73px] text-[#121317] mb-8">
              Explore Complementary Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((item, idx) => (
                <ProductCard key={item.id} product={item} index={idx} />
              ))}
            </div>
          </section>
        )}

        <section className="mt-16 pt-12 border-t border-[#e5e7eb]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-block bg-[#f7f7f7] rounded-full px-3 py-1 text-xs font-medium text-[#121317] mb-2">
                Helpful Resources
              </span>
              <h2 className="text-2xl sm:text-3xl font-[450] tracking-[-0.5px] text-[#121317]">
                Related Material Buying Guides
              </h2>
            </div>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#121317] hover:opacity-70 transition-opacity"
            >
              <span>All buying guides</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {displayGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="rounded-xl border border-[#e5e7eb] bg-[#ffffff] hover:border-[#b7bfd9] p-5 space-y-2 transition-colors"
              >
                <span className="text-xs font-mono text-[#121317]/55">
                  {guide.category} · {guide.readingTime}
                </span>
                <h3 className="text-base font-[500] text-[#121317] leading-snug">
                  {guide.title}
                </h3>
                <p className="text-xs text-[#121317]/65 line-clamp-2">
                  {guide.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
