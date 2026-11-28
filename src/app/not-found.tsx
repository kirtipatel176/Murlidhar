import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Compass,
  Layers,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CATEGORY_SEO_LIST } from "@/data/category-seo";
import { BUSINESS_INFO, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

const QUICK_DESTINATIONS = [
  {
    title: "Explore Products",
    description: "Browse plywood, laminates, hardware, fittings, and tools.",
    href: "/products",
    icon: Layers,
  },
  {
    title: "Website Sitemap",
    description: "See every page, category, and buying guide in one place.",
    href: "/sitemap",
    icon: Compass,
  },
  {
    title: "Material Guides",
    description: "Read practical tips on grades, thicknesses, and hardware.",
    href: "/guides",
    icon: BookOpen,
  },
];

export default function NotFound() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-[#ffffff] min-h-[80vh] flex items-center">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12 w-full space-y-12">
        {/* Warm, Reassuring Header */}
        <div className="text-center space-y-5 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 bg-[#f7f7f7] border border-[#e5e7eb] rounded-full px-3.5 py-1.5 font-mono text-xs text-[#121317]/80">
            404 · Page Moved or Unavailable
          </span>

          <h1 className="text-3xl sm:text-5xl font-[450] text-[#121317] tracking-[-0.73px] leading-tight">
            This page isn&apos;t here, but everything else is.
          </h1>

          <p className="text-base text-[#121317]/70 leading-relaxed">
            The link you followed may have been updated or mistyped. You can
            head back home, jump straight into our material categories, or
            message our Kapadvanj showroom directly.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#121317] text-[#ffffff] rounded-full px-6 h-[47px] text-sm sm:text-base font-[450] hover:bg-[#121317]/90 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <a
              href={buildGeneralEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] text-[#121317] rounded-full px-6 h-[47px] text-sm sm:text-base font-[450] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Showroom</span>
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] text-[#121317] rounded-full px-6 h-[47px] text-sm sm:text-base font-[450] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Store</span>
            </a>
          </div>
        </div>

        {/* Helpful Destination Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {QUICK_DESTINATIONS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-xl border border-[#e5e7eb] bg-[#ffffff] p-5 hover:border-[#121317]/35 hover:bg-[#f7f7f7]/60 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f7f7f7] text-[#121317]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#121317]/40 group-hover:text-[#121317] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <h2 className="text-base font-[500] text-[#121317]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#121317]/65 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Quick Material Category Pills */}
        <div className="rounded-xl border border-[#e5e7eb] bg-[#f7f7f7]/70 p-6 text-center space-y-4">
          <p className="text-xs font-medium uppercase tracking-wider text-[#121317]/55">
            Or jump straight to a material category
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORY_SEO_LIST.map((category) => (
              <Link
                key={category.slug}
                href={`/products/${category.slug}`}
                className="rounded-full border border-[#e5e7eb] bg-[#ffffff] px-4 py-2 text-sm text-[#121317] hover:border-[#121317]/40 hover:bg-[#121317] hover:text-[#ffffff] transition-colors"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
