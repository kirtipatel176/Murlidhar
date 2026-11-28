import React from "react";
import Link from "next/link";
import {
  Compass,
  Hammer,
  Layers,
  MessageCircle,
  PackageCheck,
  Truck,
} from "lucide-react";
import { RevealText } from "@/components/animations/RevealText";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { createPageMetadata } from "@/lib/metadata";
import { buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export const metadata = createPageMetadata({
  title: "Plywood & Hardware Supply Services in Kapadvanj",
  description:
    "Product guidance, material selection assistance, bulk enquiries, delivery coordination across Kapadvanj, Kathlal, Mahudha, Thasra, Nadiad & Dakor, and carpenter support.",
  path: "/services",
  keywords: [
    "Plywood quotation Kapadvanj",
    "Carpenter hardware materials in Kapadvanj",
    "Building materials shop in Kapadvanj",
  ],
});

const SERVICES = [
  {
    number: "01",
    title: "Product Guidance",
    description:
      "Practical advice on choosing between BWP marine plywood, BWR commercial plywood, MDF, and HDHMR based on room moisture and load requirements.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Material Selection Assistance",
    description:
      "Compare laminate textures, woodgrains, and matching architectural handles and hinges together at our Kapadvanj showroom.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Bulk & Project Enquiries",
    description:
      "Structured material estimates and consolidated supply for full-home renovations, residential builds, and commercial interiors.",
    icon: PackageCheck,
  },
  {
    number: "04",
    title: "Delivery Coordination",
    description:
      "Convenient local delivery coordination across Kapadvanj and nearby areas—contact us to confirm dispatch schedules for your site.",
    icon: Truck,
  },
  {
    number: "05",
    title: "Carpenter & Contractor Support",
    description:
      "Dedicated support for carpenters and contractors with quick WhatsApp bill-of-material checks, screws, fasteners, and hardware refills.",
    icon: Hammer,
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-20 pb-16 sm:pt-24 lg:pt-32 lg:pb-24 bg-[#ffffff]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
          ]}
          className="mb-8"
        />
        <div className="max-w-3xl mb-12">
          <span className="inline-block bg-[#f7f7f7] rounded-full px-3 py-1 text-xs font-medium text-[#121317] mb-3">
            Customer &amp; Trade Support
          </span>
          <RevealText
            text="Guidance & Supply Services"
            as="h1"
            className="text-4xl sm:text-5xl lg:text-[56px] lg:leading-[62px] font-[450] text-[#121317] tracking-[-0.73px]"
          />
          <p className="mt-4 text-[17.5px] leading-[25.38px] text-[#121317]/70">
            Beyond stocking architectural materials, we assist homeowners,
            carpenters, and contractors in Kapadvanj with clear product
            recommendations and coordinated supply.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.number}
                className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg p-6 flex flex-col justify-between gap-6 hover:border-[#b7bfd9] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="bg-[#f7f7f7] rounded-full px-2.5 py-1 font-mono text-xs text-[#121317]">
                      {service.number}
                    </span>
                    <Icon className="w-5 h-5 text-[#121317]/70" />
                  </div>
                  <h2 className="text-[20px] font-[450] leading-[24px] text-[#121317]">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#121317]/70 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <a
                  href={buildGeneralEnquiryUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#121317] underline underline-offset-4 hover:opacity-70 transition-opacity"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire via WhatsApp</span>
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-14 bg-[#f7f7f7] border border-[#e5e7eb] rounded-lg p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-[450] text-[#121317]">
              Have a carpenter list ready?
            </h3>
            <p className="mt-2 text-sm text-[#121317]/70">
              Send your sheet counts or hardware list directly on WhatsApp or
              via our contact page.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildGeneralEnquiryUrl("Bulk / Carpenter Material List")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#121317] text-[#ffffff] rounded-full px-6 h-[47px] inline-flex items-center justify-center text-base font-[450] hover:bg-[#121317]/90 transition-colors"
            >
              WhatsApp List
            </a>
            <Link
              href="/contact"
              className="border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] rounded-full px-6 h-[47px] inline-flex items-center justify-center text-base font-[450] text-[#121317] transition-colors"
            >
              Contact Form
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
