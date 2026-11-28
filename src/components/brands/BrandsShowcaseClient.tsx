"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BRANDS, BRAND_TOPICS } from "@/data/brands";
import { Brand, BrandTopic } from "@/types";
import { BrandLogoMark } from "@/components/common/BrandLogoMark";
import { buildGeneralEnquiryUrl } from "@/lib/whatsapp";

type TopicFilter = "all" | BrandTopic;

const TOPIC_DESCRIPTIONS: Record<BrandTopic, string> = {
  "plywood-boards":
    "Boiling waterproof marine plywood, calibrated commercial ply, HDHMR, and interior MDF for structural joinery.",
  laminates:
    "High-pressure 1mm, 0.8mm, and 1.25mm decorative laminates in woodgrains, matte solids, and tactile textures.",
  hardware:
    "Soft-close hydraulic hinges, telescopic drawer channels, and modular wardrobe fittings built for daily motion.",
  adhesives:
    "High-strength synthetic resin wood glues and waterproof bonding solutions trusted by carpenters on site.",
};

function BrandCard({ brand }: { brand: Brand }) {
  return (
    <article className="group bg-[#ffffff] border border-[#e5e7eb] rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#b7bfd9] transition-colors">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <BrandLogoMark
            brandId={brand.id}
            className="h-9 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="shrink-0 bg-[#f7f7f7] border border-[#e5e7eb]/80 rounded-full px-2.5 py-1 text-[10.5px] font-mono uppercase tracking-[0.08em] text-[#121317]/70">
            {brand.topicLabel}
          </span>
        </div>

        <div>
          <p className="text-[15px] font-[500] text-[#121317]">
            {brand.tagline}
          </p>
          <p className="mt-1 text-[11px] font-mono uppercase tracking-[0.12em] text-[#121317]/45">
            {brand.categories.join(" · ")}
          </p>
        </div>

        <p className="text-sm text-[#121317]/70 leading-relaxed">
          {brand.description}
        </p>

        <div className="space-y-2.5 pt-1">
          <div>
            <p className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#121317]/45 mb-1.5">
              Stocked Collections
            </p>
            <div className="flex flex-wrap gap-1.5">
              {brand.collections.map((collection) => (
                <span
                  key={collection}
                  className="bg-[#f7f7f7] text-[#121317]/80 rounded-md px-2.5 py-1 text-xs font-medium"
                >
                  {collection}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#121317]/45 mb-1">
              Best Used For
            </p>
            <p className="text-xs text-[#121317]/65">
              {brand.applications.join(" · ")}
            </p>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-[#e5e7eb]/80 flex flex-wrap items-center justify-between gap-3">
        <a
          href={buildGeneralEnquiryUrl(brand.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-[500] text-[#121317] hover:opacity-65 transition-opacity"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Check stock on WhatsApp</span>
        </a>

        <Link
          href={`/products/${brand.productCategorySlug}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#121317]/65 hover:text-[#121317] transition-colors"
        >
          <span>View range</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}

export function BrandsShowcaseClient() {
  const [activeTopic, setActiveTopic] = useState<TopicFilter>("all");

  const topicCounts = useMemo(() => {
    const counts: Record<TopicFilter, number> = {
      all: BRANDS.length,
      "plywood-boards": 0,
      laminates: 0,
      hardware: 0,
      adhesives: 0,
    };
    for (const brand of BRANDS) {
      counts[brand.topic] += 1;
    }
    return counts;
  }, []);

  const groupedSections = useMemo(() => {
    const topicsToShow = BRAND_TOPICS.filter((t) =>
      activeTopic === "all" ? t.id !== "all" : t.id === activeTopic
    ) as ReadonlyArray<{ id: BrandTopic; label: string }>;

    return topicsToShow.map((topic) => ({
      ...topic,
      description: TOPIC_DESCRIPTIONS[topic.id],
      brands: BRANDS.filter((b) => b.topic === topic.id),
    }));
  }, [activeTopic]);

  return (
    <div className="space-y-10">
      {/* Topic Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter brands by material topic"
        className="-mx-5 px-5 sm:mx-0 sm:px-0 flex sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-5 sm:pb-6 border-b border-[#e5e7eb]"
      >
        {BRAND_TOPICS.map((topic) => {
          const isActive = activeTopic === topic.id;
          return (
            <button
              key={topic.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTopic(topic.id)}
              className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-[450] transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#121317] text-[#ffffff]"
                  : "bg-[#f7f7f7] text-[#121317]/75 hover:bg-[#e5e7eb]/70 hover:text-[#121317]"
              }`}
            >
              <span>{topic.label}</span>
              <span
                className={`text-[11px] font-mono ${
                  isActive ? "text-[#ffffff]/70" : "text-[#121317]/45"
                }`}
              >
                {topicCounts[topic.id]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grouped Brand Sections */}
      <div className="space-y-14">
        {groupedSections.map((section) => (
          <section key={section.id} className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#121317]/45 mb-1">
                  Topic · {section.brands.length}{" "}
                  {section.brands.length === 1 ? "Brand" : "Brands"}
                </p>
                <h2 className="text-2xl sm:text-3xl font-[450] text-[#121317] tracking-[-0.02em]">
                  {section.label}
                </h2>
              </div>
              <p className="text-sm text-[#121317]/65 max-w-md">
                {section.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.brands.map((brand) => (
                <BrandCard key={brand.id} brand={brand} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
