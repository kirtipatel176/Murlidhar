import React, { Suspense } from "react";
import Link from "next/link";
import { ProductsCatalogueClient } from "@/components/products/ProductsCatalogueClient";
import { RevealText } from "@/components/animations/RevealText";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { buildCollectionPageJsonLd } from "@/lib/structured-data";
import { CATEGORY_SEO_LIST } from "@/data/category-seo";
import { PRODUCTS } from "@/data/products";

export const metadata = createPageMetadata({
  title: "Plywood, Laminates & Hardware Products in Kapadvanj",
  description:
    "Browse plywood, laminates, MDF, HDHMR, hinges, handles, screws, fasteners, adhesives, tools, and plumbing supplies at Murlidhar Ply & Hardware, Kapadvanj.",
  path: "/products",
  keywords: [
    "Plywood shop in Kapadvanj",
    "Hardware shop in Kapadvanj",
    "Laminates shop Kapadvanj",
    "Furniture fittings supplier Kapadvanj",
  ],
});

export default function ProductsPage() {
  return (
    <div className="pt-20 pb-16 sm:pt-24 lg:pt-28 lg:pb-24 bg-[#ffffff]">
      <JsonLd
        data={buildCollectionPageJsonLd(
          "Plywood, Laminates & Architectural Hardware",
          "Browse plywood, laminates, MDF, HDHMR, hinges, handles, screws, fasteners, adhesives, tools, and plumbing supplies at Murlidhar Ply & Hardware, Kapadvanj.",
          "/products",
          PRODUCTS.map((p) => ({ name: p.name, path: `/products/${p.slug}` }))
        )}
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
          ]}
          className="mb-5 sm:mb-6"
        />

        <div className="max-w-3xl mb-8 sm:mb-10">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#121317]/50 mb-2.5 sm:mb-3">
            Material Catalogue
          </p>
          <RevealText
            text="Plywood, Laminates & Architectural Hardware"
            as="h1"
            className="text-3xl sm:text-5xl lg:text-[56px] lg:leading-[60px] font-[550] text-[#121317] tracking-[-0.03em]"
          />
          <p className="mt-3 sm:mt-4 text-[15px] sm:text-[17.5px] leading-[24px] sm:leading-[26px] text-[#121317]/65">
            Explore our curated plywood, laminate, and hardware collections.
            Select any item to view specifications or enquire directly on
            WhatsApp for Kapadvanj stock and pricing.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="py-12 text-sm text-[#121317]/60">
              Loading catalogue...
            </div>
          }
        >
          <ProductsCatalogueClient />
        </Suspense>

        {/* Category Quick Links Footer Strip */}
        <div className="mt-16 pt-8 border-t border-[#e5e7eb]/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#121317]/60">
          <span className="font-mono uppercase tracking-[0.12em] text-[#121317]/45">
            Kapadvanj Guides:
          </span>
          {CATEGORY_SEO_LIST.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products/${cat.slug}`}
              className="hover:text-[#121317] transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
