"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { RevealText } from "@/components/animations/RevealText";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildFaqJsonLd } from "@/lib/structured-data";
import { BUSINESS_INFO } from "@/lib/whatsapp";

export interface HomeFaqItem {
  question: string;
  answer: string;
}

const HOME_FAQS: HomeFaqItem[] = [
  {
    question:
      "Which plywood grade should I choose — BWP, BWR, or HDHMR?",
    answer:
      "Use BWP (Boiling Water Proof, IS 710) marine-grade plywood for kitchens, vanities, and wet zones. BWR (Boiling Water Resistant) works well for wardrobes, beds, and living room furniture. For CNC-routed shutters and high-density moisture-resistant carcass work, HDHMR is a reliable alternative.",
  },
  {
    question:
      "Can I get plywood, laminates, hardware, and adhesives in one place?",
    answer:
      "Yes. At Murlidhar Ply & Hardware in Kapadvanj, we stock structural boards (plywood, MDF, HDHMR, blockboard), decorative laminates, soft-close hinges, drawer channels, door handles, screws, wood adhesives, and carpentry tools under one roof so your site schedule stays coordinated.",
  },
  {
    question:
      "How do I check current prices or stock availability?",
    answer:
      `Send your carpenter's sheet list, thickness requirements, or hardware schedule directly on WhatsApp (${BUSINESS_INFO.phoneDisplay}) or through our Contact page. We respond with current availability, brand options, and guidance.`,
  },
  {
    question:
      "Do you support bulk orders for contractors and interior projects?",
    answer:
      "Yes. We regularly supply homeowners, local carpenters, architects, and turnkey contractors with consistent batch stock, matching laminate sheets, and complete hardware sets for residential and commercial sites.",
  },
  {
    question: "Where can I buy plywood and furniture hardware in Kapadvanj?",
    answer:
      `Murlidhar Ply & Hardware is a showroom at 23GJ+4MP, Gayatri Society, Kapadvanj (Kapadwanj), Gujarat 387620, where homeowners, carpenters, and contractors can explore plywood, decorative laminates, HDHMR, furniture fittings, adhesives, and carpentry tools. Contact ${BUSINESS_INFO.phoneDisplay} to confirm product availability and pricing.`,
  },
  {
    question: "What is the best material for kitchen cabinets in India?",
    answer:
      "For Indian kitchens exposed to moisture, steam, and spills, BWP (IS 710) marine-grade plywood is widely used for sink and lower base carcasses, while HDHMR or BWR plywood works well for shutters and upper units—finished with 1mm high-pressure decorative laminates (HPL) and soft-close hydraulic hinges.",
  },
  {
    question: "Is veneer suitable for kitchen cabinets in India?",
    answer:
      "Natural wood veneer can look rich on dry display or dining-side cabinets when sealed with PU polish, but for heavy everyday Indian cooking near steam, heat, and oil splashes, 1mm decorative laminates or moisture-resistant HDHMR shutters are generally easier to clean and maintain.",
  },
  {
    question:
      "Which areas around Kapadvanj do you serve?",
    answer:
      "Our showroom is located at Gayatri Society, Kapadvanj (also spelled Kapadwanj), and we serve customers and project sites across Kapadvanj, Kathlal, Mahudha, Thasra, Nadiad, Dakor, and nearby areas in Kheda district.",
  },
  {
    question:
      "Can I inspect core layers, laminate textures, and hardware finishes before ordering?",
    answer:
      "Yes. Visiting our Kapadvanj showroom lets you compare 1mm laminate textures, check plywood core quality, and test soft-close hinges and handles firsthand before finalizing your order.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="py-16 sm:py-22 lg:py-28 bg-[#ffffff] border-t border-[#e5e7eb]"
    >
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#121317]/50">
              Frequently Asked Questions
            </p>
            <RevealText
              text="Answers before you order."
              className="text-3xl sm:text-5xl sm:leading-[1.08] font-[450] tracking-[-0.025em] text-[#121317]"
            />
            <p
              id="home-faq-heading"
              className="text-[16px] leading-[26px] text-[#121317]/65 max-w-md"
            >
              Quick clarity on plywood grades, laminate pairing, bulk project
              supply, and how we handle enquiries in Kapadvanj.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/guides"
                className="group inline-flex items-center gap-2 text-sm font-[500] text-[#121317] hover:opacity-75 transition-opacity"
              >
                <span>Explore material guides</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <span className="text-[#121317]/25" aria-hidden="true">
                /
              </span>
              <Link
                href="/products"
                className="text-sm font-[450] text-[#121317]/70 hover:text-[#121317] transition-colors"
              >
                Browse catalogue
              </Link>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-7 space-y-3">
            {HOME_FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `home-faq-panel-${index}`;
              const buttonId = `home-faq-button-${index}`;

              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? "bg-[#f7f7f7] border-[#121317]/15"
                      : "bg-[#ffffff] border-[#e5e7eb] hover:border-[#121317]/20"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(index)}
                      className="w-full flex items-start justify-between gap-4 text-left px-5 py-5 sm:px-6 sm:py-5 cursor-pointer"
                    >
                      <span className="text-base sm:text-[17px] leading-snug font-[500] text-[#121317]">
                        {faq.question}
                      </span>
                      <span
                        className={`shrink-0 mt-0.5 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-200 ${
                          isOpen
                            ? "bg-[#121317] border-[#121317] text-[#ffffff] rotate-45"
                            : "bg-[#f7f7f7] border-[#e5e7eb] text-[#121317]"
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 pb-5 sm:px-6 sm:pb-6 -mt-1"
                    >
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#121317]/75">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
