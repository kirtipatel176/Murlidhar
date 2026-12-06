import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/whatsapp";

const SELECTION_POINTS = [
  {
    title: "Verified Material Grades",
    detail:
      "Compare BWP marine plywood (IS 710), BWR interior plywood, MR commercial grades, MDF, and HDHMR boards side by side.",
  },
  {
    title: "Laminates & Hardware Pairing",
    detail:
      "Match 1mm and 0.8mm decorative laminates with concealed soft-close hinges, telescopic channels, handles, and wood adhesives.",
  },
  {
    title: "Transparent Local Guidance",
    detail:
      "Get honest room-by-room material advice and direct WhatsApp sheet estimates for projects in Kapadvanj (Kapadwanj) and Kheda district.",
  },
];

const GUIDE_LINKS = [
  {
    label: "Kitchen Cabinet Materials: Veneer vs Laminate",
    href: "/guides/is-veneer-suitable-for-kitchen-cabinets-india",
  },
  {
    label: "BWP vs BWR vs MR Plywood Comparison",
    href: "/guides/bwp-vs-bwr-vs-mr-plywood-guide",
  },
  {
    label: "How to Choose a Hardware Shop in Kapadvanj",
    href: "/guides/how-to-choose-hardware-plywood-shop-kapadvanj",
  },
];

export function LocalDiscoverySection() {
  return (
    <section
      aria-labelledby="kapadvanj-local-guide-heading"
      className="py-14 sm:py-20 bg-[#f7f7f7] border-t border-[#e5e7eb]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#121317]/50">
              Kapadvanj &amp; Kheda Showroom Guide
            </p>
            <h2
              id="kapadvanj-local-guide-heading"
              className="text-3xl sm:text-4xl sm:leading-[1.12] font-[450] tracking-[-0.025em] text-[#121317]"
            >
              Looking for a Reliable Hardware and Plywood Shop in Kapadvanj?
            </h2>
            <p className="text-[16px] leading-[26px] text-[#121317]/70">
              Whether you are planning a modular kitchen, bedroom wardrobe, or
              commercial interior in Kapadvanj (also searched as Kapadwanj),
              Kathlal, Mahudha, Thasra, Nadiad, or Dakor, visiting{" "}
              <strong className="font-[500] text-[#121317]">
                Murlidhar Ply &amp; Hardware
              </strong>{" "}
              at {BUSINESS_INFO.address} lets you inspect core layers, surface
              finishes, and furniture hardware fittings under one roof.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/products/plywood"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#ffffff] border border-[#e5e7eb] hover:border-[#121317]/40 px-4 py-2 text-xs font-medium text-[#121317] transition-colors"
              >
                <span>Plywood &amp; Boards</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/products/laminates"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#ffffff] border border-[#e5e7eb] hover:border-[#121317]/40 px-4 py-2 text-xs font-medium text-[#121317] transition-colors"
              >
                <span>Decorative Laminates</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/products/furniture-fittings"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#ffffff] border border-[#e5e7eb] hover:border-[#121317]/40 px-4 py-2 text-xs font-medium text-[#121317] transition-colors"
              >
                <span>Furniture Fittings</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/products/hardware"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#ffffff] border border-[#e5e7eb] hover:border-[#121317]/40 px-4 py-2 text-xs font-medium text-[#121317] transition-colors"
              >
                <span>Door &amp; Cabinet Hardware</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 gap-4">
            {SELECTION_POINTS.map((point) => (
              <div
                key={point.title}
                className="rounded-xl border border-[#e5e7eb] bg-[#ffffff] p-5 flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#121317] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-[500] text-[#121317]">
                    {point.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#121317]/65 leading-relaxed">
                    {point.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Helpful Buying Guides Strip */}
        <div className="pt-6 border-t border-[#e5e7eb] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#121317]/55">
            <MapPin className="w-3.5 h-3.5" />
            <span>Material Buying Guides</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {GUIDE_LINKS.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="inline-flex items-center gap-1.5 text-sm font-[450] text-[#121317] hover:opacity-70 transition-opacity underline underline-offset-4"
              >
                <span>{guide.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
