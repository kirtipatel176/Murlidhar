import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Layers,
  MapPin,
  MessageCircle,
  Package,
  Phone,
} from "lucide-react";
import { RevealText } from "@/components/animations/RevealText";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { GUIDE_ARTICLES } from "@/data/articles";
import { CATEGORY_SEO_LIST } from "@/data/category-seo";
import { PRODUCTS } from "@/data/products";
import { createPageMetadata } from "@/lib/metadata";
import { SERVICE_AREAS } from "@/lib/seo";
import { BUSINESS_INFO, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export const metadata = createPageMetadata({
  title: "Sitemap | Browse All Pages & Materials",
  description:
    "Explore the complete sitemap of Murlidhar Ply & Hardware in Kapadvanj — including all product categories, plywood & hardware items, material guides, and showroom pages.",
  path: "/sitemap",
  keywords: [
    "Murlidhar Ply & Hardware sitemap",
    "Plywood and hardware pages Kapadvanj",
  ],
});

const PRIMARY_PAGES = [
  {
    title: "Home",
    href: "/",
    description: "Showroom overview, featured materials, and trusted brands.",
  },
  {
    title: "All Products",
    href: "/products",
    description: "Complete catalogue of plywood, laminates, and hardware.",
  },
  {
    title: "Brands",
    href: "/brands",
    description: "Authorized and stocked plywood, laminate, and fitting brands.",
  },
  {
    title: "Services",
    href: "/services",
    description: "Material guidance, bulk site supply, and carpenter support.",
  },
  {
    title: "Material Guides",
    href: "/guides",
    description: "Practical buying guides for homeowners and carpenters.",
  },
  {
    title: "About Us",
    href: "/about",
    description: "Our Kapadvanj showroom story, values, and service areas.",
  },
  {
    title: "Contact",
    href: "/contact",
    description: "Showroom address, phone, WhatsApp, and enquiry form.",
  },
  {
    title: "Privacy Policy",
    href: "/privacy-policy",
    description: "How enquiry details and website analytics are handled.",
  },
  {
    title: "Terms & Conditions",
    href: "/terms",
    description: "Informational catalogue terms and stock confirmation.",
  },
];

export default function SitemapPage() {
  return (
    <div className="pt-20 pb-16 sm:pt-24 lg:pt-32 lg:pb-24 bg-[#ffffff]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-14">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Sitemap", href: "/sitemap" },
          ]}
        />

        {/* Editorial Header */}
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 bg-[#f7f7f7] rounded-full px-3 py-1 text-xs font-medium text-[#121317]">
            <Compass className="w-3.5 h-3.5" />
            <span>Site Directory</span>
          </span>
          <RevealText
            text="Website Sitemap"
            as="h1"
            className="text-4xl sm:text-5xl lg:text-[52px] lg:leading-[58px] font-[450] text-[#121317] tracking-[-0.73px]"
          />
          <p className="text-base text-[#121317]/70 leading-relaxed">
            Find every page, material category, product specification, and
            buying guide across Murlidhar Ply &amp; Hardware in one organized
            directory.
          </p>
        </div>

        {/* Section 1: Main Showroom Pages */}
        <section className="space-y-5 pt-8 border-t border-[#e5e7eb]">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f7f7f7] text-[#121317]">
                <Compass className="w-4 h-4" />
              </span>
              <h2 className="text-xl sm:text-2xl font-[450] text-[#121317] tracking-[-0.02em]">
                Showroom Pages
              </h2>
            </div>
            <span className="font-mono text-xs text-[#121317]/50">
              {PRIMARY_PAGES.length} pages
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRIMARY_PAGES.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="group rounded-lg border border-[#e5e7eb] bg-[#ffffff] p-5 hover:border-[#121317]/40 hover:bg-[#f7f7f7]/50 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-[500] text-[#121317]">
                      {page.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#121317]/40 group-hover:text-[#121317] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <p className="text-sm text-[#121317]/65 leading-relaxed">
                    {page.description}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#121317]/45">
                  {page.href}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 2: Product Categories */}
        <section className="space-y-5 pt-8 border-t border-[#e5e7eb]">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f7f7f7] text-[#121317]">
                <Layers className="w-4 h-4" />
              </span>
              <h2 className="text-xl sm:text-2xl font-[450] text-[#121317] tracking-[-0.02em]">
                Material Categories
              </h2>
            </div>
            <span className="font-mono text-xs text-[#121317]/50">
              {CATEGORY_SEO_LIST.length} categories
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORY_SEO_LIST.map((category) => (
              <Link
                key={category.slug}
                href={`/products/${category.slug}`}
                className="group rounded-lg border border-[#e5e7eb] bg-[#ffffff] p-5 hover:border-[#121317]/40 hover:bg-[#f7f7f7]/50 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-[500] text-[#121317]">
                      {category.name}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#121317]/40 group-hover:text-[#121317] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <p className="text-sm text-[#121317]/65 leading-relaxed line-clamp-2">
                    {category.intro}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#121317]/45">
                  /products/{category.slug}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 3: Products & Material Guides */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-[#e5e7eb]">
          {/* Products List */}
          <section className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f7f7f7] text-[#121317]">
                  <Package className="w-4 h-4" />
                </span>
                <h2 className="text-xl sm:text-2xl font-[450] text-[#121317] tracking-[-0.02em]">
                  Featured Catalogue Items
                </h2>
              </div>
              <span className="font-mono text-xs text-[#121317]/50">
                {PRODUCTS.length} items
              </span>
            </div>

            <div className="divide-y divide-[#e5e7eb] rounded-lg border border-[#e5e7eb] bg-[#ffffff]">
              {PRODUCTS.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-[#f7f7f7]/70 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-[500] text-[#121317] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#121317]/55">
                      {product.categoryLabel}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#121317]/40 group-hover:text-[#121317] transition-colors" />
                </Link>
              ))}
            </div>
          </section>

          {/* Guides List */}
          <section className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f7f7f7] text-[#121317]">
                  <BookOpen className="w-4 h-4" />
                </span>
                <h2 className="text-xl sm:text-2xl font-[450] text-[#121317] tracking-[-0.02em]">
                  Material Guides
                </h2>
              </div>
              <span className="font-mono text-xs text-[#121317]/50">
                {GUIDE_ARTICLES.length} guides
              </span>
            </div>

            <div className="divide-y divide-[#e5e7eb] rounded-lg border border-[#e5e7eb] bg-[#ffffff]">
              {GUIDE_ARTICLES.map((article) => (
                <Link
                  key={article.slug}
                  href={`/guides/${article.slug}`}
                  className="group flex items-start justify-between gap-4 px-5 py-4 hover:bg-[#f7f7f7]/70 transition-colors"
                >
                  <div className="space-y-1">
                    <span className="inline-block font-mono text-[11px] text-[#121317]/50">
                      {article.category} · {article.readingTime}
                    </span>
                    <p className="text-sm font-[500] text-[#121317] leading-snug">
                      {article.title}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-[#121317]/40 group-hover:text-[#121317] transition-colors" />
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Section 4: Direct Showroom Assistance */}
        <section className="rounded-xl border border-[#e5e7eb] bg-[#f7f7f7] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#121317]/60">
              Serving {SERVICE_AREAS.join(" · ")}
            </p>
            <h2 className="text-xl sm:text-2xl font-[450] text-[#121317]">
              Need help finding a specific sheet or hardware fitting?
            </h2>
            <p className="text-sm text-[#121317]/70 leading-relaxed">
              Visit {BUSINESS_INFO.name} at {BUSINESS_INFO.address} or reach us
              directly for current stock and rates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildGeneralEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#121317] text-[#ffffff] rounded-full px-5 h-[44px] text-sm font-[450] hover:bg-[#121317]/90 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#ffffff]/80 text-[#121317] rounded-full px-5 h-[44px] text-sm font-[450] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS_INFO.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#ffffff]/80 text-[#121317] rounded-full px-5 h-[44px] text-sm font-[450] transition-colors"
            >
              <MapPin className="w-4 h-4" />
              <span>Directions</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
