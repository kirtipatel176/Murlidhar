import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/products";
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
      </div>
    </div>
  );
}
