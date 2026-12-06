import React from "react";
import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/common/ContactForm";
import { RevealText } from "@/components/animations/RevealText";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { buildContactPageJsonLd } from "@/lib/structured-data";
import { BUSINESS_INFO, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export const metadata = createPageMetadata({
  title: "Contact Murlidhar Ply & Hardware | Gayatri Society, Kapadvanj",
  description:
    `Contact Murlidhar Ply & Hardware at 23GJ+4MP, Gayatri Society, Kapadvanj, Gujarat 387620. Call ${BUSINESS_INFO.phoneDisplay} or send a direct WhatsApp material enquiry.`,
  path: "/contact",
  keywords: [
    "Murlidhar Ply & Hardware contact",
    "Plywood shop in Kapadvanj",
    "Hardware shop in Kapadvanj",
  ],
});

export default function ContactPage() {
  return (
    <div className="pt-20 pb-16 sm:pt-24 lg:pt-32 lg:pb-24 bg-[#ffffff]">
      <JsonLd data={buildContactPageJsonLd()} />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Contact Us", href: "/contact" },
          ]}
          className="mb-8"
        />
        <div className="max-w-3xl mb-12">
          <span className="inline-block bg-[#f7f7f7] rounded-full px-3 py-1 text-xs font-medium text-[#121317] mb-3">
            Get In Touch
          </span>
          <RevealText
            text="Visit Our Showroom or Enquire via WhatsApp"
            as="h1"
            className="text-4xl sm:text-5xl lg:text-[56px] lg:leading-[62px] font-[450] text-[#121317] tracking-[-0.73px]"
          />
          <p className="mt-4 text-[17.5px] leading-[25.38px] text-[#121317]/70">
            Reach out for plywood sheets, decorative laminates, HDHMR, or
            architectural hardware enquiries in Kapadvanj.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Details & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg p-6 space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#121317]/70 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-[#121317]/60">
                    Store Address
                  </p>
                  <p className="mt-1 text-sm text-[#121317] leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                  <a
                    href={BUSINESS_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#121317] underline underline-offset-4 hover:opacity-70"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#e5e7eb]">
                <Phone className="w-5 h-5 text-[#121317]/70 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-[#121317]/60">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1 block font-mono text-base text-[#121317] hover:opacity-70"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <a
                    href={buildGeneralEnquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#121317] underline underline-offset-4 hover:opacity-70"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Start Direct WhatsApp Chat</span>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#e5e7eb]">
                <Clock className="w-5 h-5 text-[#121317]/70 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-[#121317]/60">
                    Business Hours
                  </p>
                  <p className="mt-1 text-sm text-[#121317]/80">
                    Monday – Saturday · Morning to Evening
                  </p>
                  <p className="text-xs text-[#121317]/60 mt-0.5">
                    Call ahead on {BUSINESS_INFO.phoneDisplay} for Sunday or bulk site visits.
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="bg-[#f7f7f7] border border-[#e5e7eb] rounded-lg overflow-hidden aspect-[4/3]">
              <iframe
                title="Murlidhar Ply & Hardware Location Map"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
