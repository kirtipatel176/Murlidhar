import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { RevealText } from "@/components/animations/RevealText";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { buildAboutPageJsonLd } from "@/lib/structured-data";
import { BUSINESS_INFO, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export const metadata = createPageMetadata({
  title: "About Murlidhar Ply & Hardware | Kapadvanj, Gujarat",
  description:
    "Learn about Murlidhar Ply & Hardware in Gayatri Society, Kapadvanj, Gujarat — serving Kapadvanj, Kathlal, Mahudha, Thasra, Nadiad, and Dakor with plywood, laminates, and hardware.",
  path: "/about",
  image: "/images/about-us.jpg",
  imageAlt: "Murlidhar Ply & Hardware showroom in Gayatri Society, Kapadvanj",
});

export default function AboutPage() {
  return (
    <div className="pt-20 pb-16 sm:pt-24 lg:pt-32 lg:pb-24 bg-[#ffffff]">
      <JsonLd data={buildAboutPageJsonLd()} />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-16">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about" },
          ]}
        />
        {/* Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block bg-[#f7f7f7] rounded-full px-3 py-1 text-xs font-medium text-[#121317]">
              About Murlidhar
            </span>
            <RevealText
              text="Quality Materials. Trusted Solutions in Kapadvanj."
              as="h1"
              className="text-4xl sm:text-5xl lg:text-[52px] lg:leading-[58px] font-[450] text-[#121317] tracking-[-0.73px]"
            />
            <p className="text-base text-[#121317]/75 leading-relaxed">
              Located in Gayatri Society, Kapadvanj,{" "}
              <strong className="font-medium text-[#121317]">
                Murlidhar Ply &amp; Hardware
              </strong>{" "}
              serves homeowners, interior designers, carpenters, and contractors
              with thoughtfully selected plywood, decorative laminates,
              engineered boards, and architectural hardware.
            </p>
            <p className="text-base text-[#121317]/75 leading-relaxed">
              Our focus is straightforward: help every customer choose the
              right core material and hardware fitting for their space—balancing
              durability, tactile finish, and practical site performance.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
              <Link
                href="/products"
                className="w-full sm:w-auto bg-[#121317] text-[#ffffff] rounded-full px-6 h-[48px] sm:h-[47px] inline-flex items-center justify-center text-[15px] sm:text-base font-[450] hover:bg-[#121317]/90 transition-colors"
              >
                Explore Products
              </Link>
              <a
                href={buildGeneralEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] rounded-full px-6 h-[48px] sm:h-[47px] text-[15px] sm:text-base font-[450] text-[#121317] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Store</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#e5e7eb] bg-[#f7f7f7]">
              <Image
                src="/images/about-us.jpg"
                alt="Murlidhar Ply & Hardware Showroom in Kapadvanj"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Commitment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-[#e5e7eb]">
          <div className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg p-6 space-y-3">
            <span className="inline-block bg-[#f7f7f7] rounded-full px-2.5 py-1 font-mono text-xs text-[#121317]">
              01 · Product Range
            </span>
            <h2 className="text-[20px] font-[450] text-[#121317]">
              Complete Interior Supply
            </h2>
            <p className="text-sm text-[#121317]/70 leading-relaxed">
              From BWP marine plywood, laminates, MDF, and HDHMR to hinges,
              handles, adhesives, screws, tools, and plumbing supplies.
            </p>
          </div>

          <div className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg p-6 space-y-3">
            <span className="inline-block bg-[#f7f7f7] rounded-full px-2.5 py-1 font-mono text-xs text-[#121317]">
              02 · Customer Commitment
            </span>
            <h2 className="text-[20px] font-[450] text-[#121317]">
              Transparent Guidance
            </h2>
            <p className="text-sm text-[#121317]/70 leading-relaxed">
              We guide homeowners and craftsmen toward materials that suit each
              application—without guesswork or unnecessary complexity.
            </p>
          </div>

          <div className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg p-6 space-y-3">
            <span className="inline-block bg-[#f7f7f7] rounded-full px-2.5 py-1 font-mono text-xs text-[#121317]">
              03 · Local Presence
            </span>
            <h2 className="text-[20px] font-[450] text-[#121317]">
              Kapadvanj &amp; Beyond
            </h2>
            <p className="text-sm text-[#121317]/70 leading-relaxed">
              Visit us at {BUSINESS_INFO.address} or call{" "}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="underline underline-offset-4 hover:opacity-70"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>

        {/* Store Location Banner */}
        <div className="bg-[#f7f7f7] border border-[#e5e7eb] rounded-lg p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-[#121317]/60">
              <MapPin className="w-4 h-4" />
              <span>Showroom Address</span>
            </div>
            <p className="text-xl sm:text-2xl font-[450] text-[#121317]">
              {BUSINESS_INFO.address}
            </p>
          </div>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 bg-[#121317] text-[#ffffff] rounded-full px-6 h-[47px] text-base font-[450] hover:bg-[#121317]/90 transition-colors shrink-0"
          >
            <Phone className="w-4 h-4" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
