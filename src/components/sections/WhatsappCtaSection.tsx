import React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { BUSINESS_INFO, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export function WhatsappCtaSection() {
  return (
    <section className="py-10 sm:py-12 lg:py-20 bg-[#ffffff] px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl rounded-2xl sm:rounded-3xl bg-[#121317] text-[#ffffff] px-5 py-12 sm:px-12 sm:py-20 text-center relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_60%)]"
        />

        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#ffffff]/55">
            Direct Material Enquiry
          </p>
          <h2 className="mt-4 text-3xl sm:text-5xl sm:leading-[1.08] font-[450] tracking-[-0.025em] text-[#ffffff]">
            Planning a build in Kapadvanj?
          </h2>
          <p className="mt-4 text-base sm:text-[17px] leading-[26px] text-[#ffffff]/70">
            Share your sheet list or hardware schedule on WhatsApp for fast
            availability and guidance.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3">
            <MagneticButton className="w-full sm:w-auto">
              <a
                href={buildGeneralEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#ffffff] hover:bg-[#ffffff]/90 text-[#121317] rounded-full px-6 h-[48px] sm:h-[46px] text-[15px] font-[500] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#34A853]" />
                <span>Enquire on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#ffffff]/20 bg-[#ffffff]/10 hover:bg-[#ffffff]/15 text-[#ffffff] rounded-full px-6 h-[48px] sm:h-[46px] text-[15px] font-[450] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-4 h-[44px] sm:h-[46px] text-[15px] text-[#ffffff]/75 hover:text-[#ffffff] transition-colors"
            >
              Open enquiry form
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
