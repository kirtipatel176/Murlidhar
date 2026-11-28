import React from "react";
import Link from "next/link";
import { CheckCircle2, Layers, MessageCircle, ShieldCheck } from "lucide-react";
import { BrandsShowcaseClient } from "@/components/brands/BrandsShowcaseClient";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { createPageMetadata } from "@/lib/metadata";
import { buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export const metadata = createPageMetadata({
  title: "Brands & Material Collections in Kapadvanj",
  description:
    "Explore the curated plywood, laminate, HDHMR, hardware, and adhesive product ranges stocked at Murlidhar Ply & Hardware in Kapadvanj, Gujarat.",
  path: "/brands",
  keywords: [
    "Plywood dealers Kapadvanj",
    "Laminates shop Kapadvanj",
    "Hardware shop in Kapadvanj",
  ],
});

const SOURCING_TOPICS = [
  {
    number: "01",
    title: "Genuine Branded Grades",
    description:
      "Every sheet, laminate, and hinge is sourced through authorized distribution channels with authentic grade markings—no mixed or unbranded substitutes.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Matched Core & Surface Pairing",
    description:
      "Compare BWP plywood, HDHMR, and MDF cores alongside 1mm and 1.25mm laminates and matching soft-close hardware under one roof in Kapadvanj.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Ready Stock & Shade Ordering",
    description:
      "Popular grades and fast-moving hardware are stocked for same-day pickup, while specific laminate shade codes can be arranged on order.",
    icon: CheckCircle2,
  },
];

export default function BrandsPage() {
  return (
    <div className="pt-20 pb-16 sm:pt-24 lg:pt-32 lg:pb-24 bg-[#ffffff]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Brands & Collections", href: "/brands" },
          ]}
          className="mb-8"
        />

        {/* Editorial Hero Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 pb-10 border-b border-[#e5e7eb]">
          <div className="lg:col-span-8">
            <span className="inline-block bg-[#f7f7f7] border border-[#e5e7eb]/80 rounded-full px-3 py-1 text-xs font-medium text-[#121317] mb-4">
              Material Collections · Kapadvanj
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] lg:leading-[62px] font-[450] text-[#121317] tracking-[-0.73px]">
              Curated Brands Stocked at Murlidhar
            </h1>
            <p className="mt-4 text-[17.5px] leading-[26px] text-[#121317]/70 max-w-2xl">
              We carry dependable plywood, decorative laminate, engineered
              board, adhesive, and architectural hardware collections. Filter by
              material topic below or message our Kapadvanj showroom to confirm
              live stock.
            </p>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="bg-[#f7f7f7] border border-[#e5e7eb]/80 rounded-lg p-4">
              <p className="text-2xl font-[450] text-[#121317]">08+</p>
              <p className="mt-1 text-xs text-[#121317]/65">
                Core Architectural Brands
              </p>
            </div>
            <div className="bg-[#f7f7f7] border border-[#e5e7eb]/80 rounded-lg p-4">
              <p className="text-2xl font-[450] text-[#121317]">04</p>
              <p className="mt-1 text-xs text-[#121317]/65">
                Material &amp; Hardware Topics
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Topic Filter & Grouped Brand Cards */}
        <BrandsShowcaseClient />

        {/* Material Sourcing & Selection Topics */}
        <section className="mt-20 pt-14 border-t border-[#e5e7eb]">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#121317]/50 mb-2">
              Sourcing Standards
            </p>
            <h2 className="text-3xl sm:text-4xl font-[450] text-[#121317] tracking-[-0.02em]">
              How We Stock &amp; Recommend Brands
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SOURCING_TOPICS.map((topic) => {
              const Icon = topic.icon;
              return (
                <div
                  key={topic.number}
                  className="bg-[#f7f7f7]/70 border border-[#e5e7eb] rounded-xl p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-block bg-[#ffffff] border border-[#e5e7eb] rounded-full px-2.5 py-1 font-mono text-xs text-[#121317]">
                      {topic.number}
                    </span>
                    <Icon className="w-5 h-5 text-[#121317]/60" />
                  </div>
                  <h3 className="text-lg font-[500] text-[#121317]">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-[#121317]/70 leading-relaxed">
                    {topic.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Showroom CTA Banner */}
        <div className="mt-14 bg-[#f7f7f7] border border-[#e5e7eb] rounded-xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-[450] text-[#121317]">
              Looking for a specific brand or shade code?
            </h3>
            <p className="mt-2 text-sm text-[#121317]/70 max-w-xl">
              Share your requirement or carpenter bill of materials with our
              team and we will confirm stock, thickness, and lead times directly.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={buildGeneralEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] rounded-full px-5 h-[47px] text-sm font-[500] text-[#121317] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </a>
            <Link
              href="/contact"
              className="bg-[#121317] text-[#ffffff] rounded-full px-6 h-[47px] inline-flex items-center justify-center text-sm font-[500] hover:bg-[#121317]/90 transition-colors"
            >
              Contact Showroom
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
