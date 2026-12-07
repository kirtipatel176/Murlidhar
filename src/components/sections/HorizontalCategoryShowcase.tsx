"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SHOWCASE_CATEGORIES } from "@/data/categories";
import { RevealText } from "@/components/animations/RevealText";

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ROUTE_MAP: Record<string, string> = {
  plywood: "/products/plywood",
  laminates: "/products/laminates",
  hdhmr: "/products/plywood",
  hardware: "/products/hardware",
  hinges: "/products/furniture-fittings",
  screws: "/products/hardware",
  adhesives: "/products/adhesives",
  tools: "/products/tools",
  plumbing: "/products/tools",
};

export function HorizontalCategoryShowcase() {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        const container = containerRef.current;
        if (!track || !container) return;

        const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 96);

        gsap.to(track, {
          x: getScrollAmount,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            end: () => `+=${Math.abs(getScrollAmount())}`,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative bg-[#f7f7f7] border-y border-[#e5e7eb]/80 py-20 lg:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#121317]/50 mb-3">
            Material Collections
          </p>
          <RevealText
            text="Surfaces & Precision Hardware."
            className="text-3xl sm:text-5xl sm:leading-[1.08] font-[450] tracking-[-0.025em] text-[#121317]"
          />
        </div>
        <Link
          href="/products"
          className="group inline-flex items-center gap-2 text-[15px] font-[450] text-[#121317] hover:text-[#121317]/70 transition-colors shrink-0"
        >
          <span>View full catalogue</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Horizontal Editorial Track */}
      <div
        ref={trackRef}
        className="flex gap-5 px-5 sm:px-8 lg:px-12 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar"
      >
        {SHOWCASE_CATEGORIES.map((item) => (
          <Link
            key={item.index}
            href={CATEGORY_ROUTE_MAP[item.slug] ?? `/products?category=${item.slug}`}
            className="group relative snap-start shrink-0 w-[78vw] sm:w-[320px] lg:w-[345px] aspect-[4/5] rounded-3xl overflow-hidden bg-[#121317] shadow-[0_12px_32px_-12px_rgba(18,19,23,0.16)]"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 78vw, 345px"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
            />

            {/* Subtle editorial scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#121317]/85 via-[#121317]/20 to-transparent" />

            {/* Top Index Pill */}
            <span className="absolute top-4 left-4 rounded-full bg-[#ffffff]/15 backdrop-blur-md border border-[#ffffff]/25 px-3 py-1 font-mono text-[11px] text-[#ffffff]">
              {item.index}
            </span>

            {/* Bottom Content */}
            <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-[12px] font-mono uppercase tracking-[0.12em] text-[#ffffff]/70">
                  {item.subtitle}
                </p>
                <h3 className="mt-1 text-2xl font-[500] tracking-[-0.02em] text-[#ffffff]">
                  {item.title}
                </h3>
              </div>
              <span className="w-9 h-9 rounded-full bg-[#ffffff]/15 backdrop-blur-md border border-[#ffffff]/25 flex items-center justify-center shrink-0 text-[#ffffff] group-hover:bg-[#ffffff] group-hover:text-[#121317] transition-all duration-300">
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
