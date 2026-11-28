"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { RevealText } from "@/components/animations/RevealText";
import { cn } from "@/lib/utils";

const APPLICATIONS = [
  {
    id: "kitchens",
    title: "Modular Kitchens",
    subtitle: "BWP Marine Ply · HDHMR · Soft-Close Hinges",
    description:
      "Moisture-resilient carcasses with calibrated shutters and silent hydraulic hardware.",
    image: "/images/cat-mdf-hdhmr.jpg",
    href: "/products?category=hdhmr",
  },
  {
    id: "wardrobes",
    title: "Wardrobes & Bedrooms",
    subtitle: "Calibrated Plywood · Matte Laminates · Profile Handles",
    description:
      "Warp-resistant panels finished in warm laminates with tactile architectural pulls.",
    image: "/images/cat-laminates.jpg",
    href: "/products?category=laminates",
  },
  {
    id: "living",
    title: "Living Spaces & Panelling",
    subtitle: "Architectural Veneers · Fluted MDF · Concealed Hardware",
    description:
      "Statement TV consoles, fluted wall features, and custom timber joinery.",
    image: "/images/hero-interior.jpg",
    href: "/products?category=plywood",
  },
  {
    id: "commercial",
    title: "Commercial & Site Millwork",
    subtitle: "Heavy-Duty Hardware · Fasteners · Adhesives",
    description:
      "Architectural door levers, mortise locks, channels, and bulk site fasteners.",
    image: "/images/cat-hardware.jpg",
    href: "/products?category=hardware",
  },
];

export function ApplicationsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = APPLICATIONS[activeIndex];

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-[#f7f7f7] border-t border-[#e5e7eb]/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-8 sm:mb-12">
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#121317]/50 mb-3">
            Applications
          </p>
          <RevealText
            text="Engineered for every room."
            className="text-3xl sm:text-5xl sm:leading-[1.08] font-[450] tracking-[-0.025em] text-[#121317]"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Interactive Editorial List */}
          <div className="lg:col-span-5 divide-y divide-[#e5e7eb]">
            {APPLICATIONS.map((app, index) => {
              const isActive = index === activeIndex;
              return (
                <div key={app.id} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="app-active-bar"
                      className="absolute left-0 top-4 bottom-4 w-[2px] rounded-full bg-[#121317]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "w-full text-left py-5 pl-5 pr-2 transition-opacity duration-200 flex items-start justify-between gap-4",
                      isActive ? "opacity-100" : "opacity-55 hover:opacity-85"
                    )}
                  >
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#121317]/55">
                        {app.subtitle}
                      </p>
                      <h3 className="mt-1.5 text-xl sm:text-[22px] font-[500] tracking-[-0.015em] text-[#121317]">
                        {app.title}
                      </h3>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden pt-2 text-[14.5px] leading-[22px] text-[#121317]/65 max-w-md"
                          >
                            {app.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Crossfading Architectural Preview (shown above list on mobile for immediate feedback) */}
          <div className="order-first lg:order-last lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-[#121317] shadow-[0_24px_60px_-18px_rgba(18,19,23,0.2)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121317]/75 via-[#121317]/10 to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-5 sm:left-5 sm:right-5 flex items-center justify-between gap-3 rounded-xl sm:rounded-2xl bg-[#ffffff]/12 backdrop-blur-xl border border-[#ffffff]/20 px-4 py-3 sm:px-5 sm:py-3.5 text-[#ffffff]">
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.12em] text-[#ffffff]/70">
                        Recommended Range
                      </p>
                      <span className="block truncate text-base sm:text-lg font-[500] tracking-[-0.01em]">
                        {current.title}
                      </span>
                    </div>
                    <Link
                      href={current.href}
                      className="group inline-flex items-center gap-1.5 rounded-full bg-[#ffffff] text-[#121317] hover:bg-[#ffffff]/90 px-3.5 py-2 sm:px-4 text-xs font-medium transition-colors shrink-0"
                    >
                      <span>Explore</span>
                      <span className="hidden sm:inline">range</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
