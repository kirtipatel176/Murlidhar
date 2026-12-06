import React from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { createPageMetadata } from "@/lib/metadata";
import { BUSINESS_INFO } from "@/lib/whatsapp";

export const metadata = createPageMetadata({
  title: "Terms & Conditions",
  description:
    "Website terms and conditions for Murlidhar Ply & Hardware, Kapadvanj — representative product information, stock confirmation, and showroom enquiries.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="pt-20 pb-16 sm:pt-24 lg:pt-32 lg:pb-24 bg-[#ffffff]">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Terms & Conditions", href: "/terms" },
          ]}
        />

        <header className="space-y-3 border-b border-[#e5e7eb] pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#121317]/55">
            {BUSINESS_INFO.name} · Kapadvanj, Gujarat
          </p>
          <h1 className="text-3xl sm:text-4xl font-[450] text-[#121317] tracking-[-0.02em]">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-[#121317]/65">
            Last updated: December 6, 2026
          </p>
        </header>

        <div className="space-y-8 text-base text-[#121317]/80 leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="text-xl font-[500] text-[#121317]">
              1. Informational Product Catalogue
            </h2>
            <p>
              Material listings, thicknesses, finishes, and buying guides on{" "}
              {BUSINESS_INFO.name} are provided for general reference. Images
              and specifications are representative; exact laminate shades,
              woodgrains, sheet dimensions, and brand stock should be confirmed
              at our Kapadvanj showroom or over WhatsApp before ordering.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-[500] text-[#121317]">
              2. Pricing, Stock &amp; Delivery Confirmation
            </h2>
            <p>
              This website does not publish live pricing or process online
              orders. All quotations, stock availability, and delivery
              coordination for Kapadvanj and nearby areas are confirmed directly
              via phone ({BUSINESS_INFO.phoneDisplay}), WhatsApp, or in person
              at {BUSINESS_INFO.address}.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-[500] text-[#121317]">
              3. Brand Trademarks
            </h2>
            <p>
              Brand names, collections, and product marks referenced across the
              catalogue belong to their respective manufacturers and are
              displayed solely to describe stocked or sourceable architectural
              material lines.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-[500] text-[#121317]">
              4. Enquiries
            </h2>
            <p>
              Need clarity on a material specification? Visit our{" "}
              <Link
                href="/contact"
                className="underline underline-offset-4 text-[#121317]"
              >
                Contact page
              </Link>{" "}
              or call {BUSINESS_INFO.phoneDisplay}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
