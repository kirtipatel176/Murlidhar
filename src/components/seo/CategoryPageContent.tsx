import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { CategorySeoContent } from "@/types/seo";
import { PRODUCTS } from "@/data/products";
import { GUIDE_ARTICLES } from "@/data/articles";
import { ProductCard } from "@/components/products/ProductCard";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildCollectionPageJsonLd,
  buildFaqJsonLd,
} from "@/lib/structured-data";
import { BUSINESS_INFO, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

interface CategoryPageContentProps {
  category: CategorySeoContent;
}

export function CategoryPageContent({ category }: CategoryPageContentProps) {
  const categoryProducts = PRODUCTS.filter((product) =>
    category.matchedCategorySlugs.includes(product.category)
  );
  const categoryGuides = GUIDE_ARTICLES.filter(
    (guide) => guide.relatedCategoryHref === `/products/${category.slug}`
  ).slice(0, 3);

  const path = `/products/${category.slug}`;

  return (
    <div className="pt-20 pb-16 sm:pt-24 lg:pt-32 lg:pb-24 bg-[#ffffff]">
      <JsonLd
        data={[
          buildCollectionPageJsonLd(
            category.h1,
            category.metaDescription,
            path,
            categoryProducts.map((p) => ({
              name: p.name,
              path: `/products/${p.slug}`,
            }))
          ),
          buildFaqJsonLd(category.faqs),
        ]}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-14">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: category.name, href: path },
          ]}
        />

        {/* Hero Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block bg-[#f7f7f7] rounded-full px-3 py-1 text-xs font-medium text-[#121317]">
              {category.badge}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] lg:leading-[58px] font-[450] text-[#121317] tracking-[-0.73px]">
              {category.h1}
            </h1>
            <p className="text-base sm:text-[17.5px] leading-[26px] text-[#121317]/75">
              {category.intro}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#121317]/70">
              {category.localContext}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
              <a
                href={buildGeneralEnquiryUrl(
                  `${category.name} price and stock enquiry in Kapadvanj`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#121317] text-[#ffffff] hover:bg-[#121317]/90 rounded-full px-6 h-[48px] sm:h-[47px] text-[15px] sm:text-base font-[450] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp for {category.name} Price</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] text-[#121317] rounded-full px-6 h-[48px] sm:h-[47px] text-[15px] sm:text-base font-[450] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#e5e7eb] bg-[#f7f7f7]">
              <Image
                src={category.image}
                alt={category.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Highlights Grid */}
        <section className="pt-10 border-t border-[#e5e7eb]">
          <h2 className="text-2xl sm:text-3xl font-[450] tracking-[-0.5px] text-[#121317] mb-6">
            What We Stock in {category.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {category.highlights.map((item) => (
              <div
                key={item.title}
                className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg p-6 space-y-2.5"
              >
                <h3 className="text-lg font-[450] text-[#121317]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#121317]/70 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Products in Category */}
        {categoryProducts.length > 0 && (
          <section className="pt-10 border-t border-[#e5e7eb]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-block bg-[#f7f7f7] rounded-full px-3 py-1 text-xs font-medium text-[#121317] mb-2">
                  Representative Stock
                </span>
                <h2 className="text-2xl sm:text-3xl font-[450] tracking-[-0.5px] text-[#121317]">
                  Popular {category.name} Options
                </h2>
              </div>
              <Link
                href={`/products?category=${category.matchedCategorySlugs[0]}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#121317] hover:opacity-70 transition-opacity"
              >
                <span>Filter in full catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          </section>
        )}

        {/* Applications + FAQs */}
        <section className="pt-10 border-t border-[#e5e7eb] grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl font-[450] text-[#121317]">
              Common Applications
            </h2>
            <p className="text-sm text-[#121317]/70 leading-relaxed">
              Homeowners, carpenters, and interior contractors across Kapadvanj,
              Kathlal, Mahudha, Thasra, Nadiad, and Dakor use our{" "}
              {category.name.toLowerCase()} range for:
            </p>
            <ul className="space-y-2 pt-1">
              {category.applications.map((app) => (
                <li
                  key={app}
                  className="flex items-center gap-2.5 text-sm text-[#121317]/80"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#121317]" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-6 border-t border-[#e5e7eb] space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[#121317]/60">
                <MapPin className="w-4 h-4" />
                <span>Visit Our Kapadvanj Showroom</span>
              </div>
              <p className="text-sm text-[#121317]/80">{BUSINESS_INFO.address}</p>
              <a
                href={BUSINESS_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-medium text-[#121317] underline underline-offset-4 hover:opacity-70"
              >
                Get Directions on Google Maps
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-[450] text-[#121317]">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {category.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-[#f7f7f7] border border-[#e5e7eb] rounded-lg p-5 space-y-2"
                >
                  <h3 className="text-base font-medium text-[#121317]">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-[#121317]/75 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Categories & Buying Guides */}
        <section className="pt-10 border-t border-[#e5e7eb] space-y-8">
          {categoryGuides.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-[450] text-[#121317]">
                {category.name} Buying Guides
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {categoryGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/guides/${guide.slug}`}
                    className="rounded-lg border border-[#e5e7eb] bg-[#ffffff] hover:border-[#b7bfd9] p-5 space-y-1.5 transition-colors"
                  >
                    <span className="text-xs font-mono text-[#121317]/55">
                      {guide.readingTime}
                    </span>
                    <h3 className="text-base font-[500] text-[#121317] leading-snug">
                      {guide.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-xl font-[450] text-[#121317] mb-4">
              Explore Related Material Categories
            </h2>
            <div className="flex flex-wrap gap-3">
              {category.relatedCategories.map((rel) => (
                <Link
                  key={rel.href}
                  href={rel.href}
                  className="inline-flex items-center gap-2 bg-[#f7f7f7] hover:bg-[#e5e7eb]/70 border border-[#e5e7eb] rounded-full px-5 py-2.5 text-sm font-medium text-[#121317] transition-colors"
                >
                  <span>{rel.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
