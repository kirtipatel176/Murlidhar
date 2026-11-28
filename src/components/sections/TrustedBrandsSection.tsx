"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRANDS } from "@/data/brands";
import { RevealText } from "@/components/animations/RevealText";
import { BrandLogoMark } from "@/components/common/BrandLogoMark";

const MARQUEE_ITEMS = [...BRANDS, ...BRANDS];

export function TrustedBrandsSection() {
  return (
    <section className="py-16 lg:py-24 bg-[#f7f7f7] border-y border-[#e5e7eb]/80 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#121317]/50 mb-3">
              Partner Ranges
            </p>
            <RevealText
              text="Trusted architectural lines."
              className="text-3xl sm:text-5xl sm:leading-[1.08] font-[450] tracking-[-0.025em] text-[#121317]"
            />
          </div>
          <Link
            href="/brands"
            className="group inline-flex items-center gap-1.5 text-[15px] font-[450] text-[#121317] hover:text-[#121317]/70 transition-colors"
          >
            <span>Explore all brands</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      {/* Continuous Brand Logo Marquee */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Soft Edge Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#f7f7f7] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#f7f7f7] to-transparent"
        />

        <div className="flex flex-row flex-nowrap items-center w-max animate-brand-marquee">
          {MARQUEE_ITEMS.map((brand, idx) => (
            <Link
              key={`${brand.id}-${idx}`}
              href="/brands"
              aria-hidden={idx >= BRANDS.length}
              tabIndex={idx >= BRANDS.length ? -1 : undefined}
              className="group flex flex-col items-start gap-1 px-8 sm:px-12 shrink-0 opacity-85 hover:opacity-100 transition-all duration-300"
            >
              <BrandLogoMark
                brandId={brand.id}
                className="h-9 sm:h-10 w-auto transition-transform duration-300 group-hover:scale-105"
              />
              <span className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#121317]/45 pl-0.5">
                {brand.categories[0]}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
