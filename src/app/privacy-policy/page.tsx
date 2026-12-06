import React from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { createPageMetadata } from "@/lib/metadata";
import { BUSINESS_INFO } from "@/lib/whatsapp";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy for Murlidhar Ply & Hardware, Kapadvanj — how enquiry details, WhatsApp messages, and website analytics are handled.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-20 pb-16 sm:pt-24 lg:pt-32 lg:pb-24 bg-[#ffffff]">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Privacy Policy", href: "/privacy-policy" },
          ]}
        />

        <header className="space-y-3 border-b border-[#e5e7eb] pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#121317]/55">
            {BUSINESS_INFO.name} · Kapadvanj, Gujarat
          </p>
          <h1 className="text-3xl sm:text-4xl font-[450] text-[#121317] tracking-[-0.02em]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#121317]/65">
            Last updated: December 6, 2026
          </p>
        </header>

        <div className="space-y-8 text-base text-[#121317]/80 leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="text-xl font-[500] text-[#121317]">
              1. Information You Share Voluntarily
            </h2>
            <p>
              Our website is designed as an informational product and showroom
              catalogue for {BUSINESS_INFO.name} ({BUSINESS_INFO.address}). We do
              not require user accounts or online payments on this site.
            </p>
            <p>
              When you use our enquiry form or click a WhatsApp or phone link,
              the details you enter (such as your name, phone number, city, and
              material requirements) are used solely to respond to your product
              or quotation enquiry.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-[500] text-[#121317]">
              2. Third-Party Services
            </h2>
            <p>
              Clicking WhatsApp enquiry buttons opens WhatsApp, and clicking map
              links opens Google Maps. Your interactions inside WhatsApp or
              Google Maps are governed by their respective privacy policies.
            </p>
            <p>
              If privacy-safe website analytics are enabled to understand
              overall page traffic and enquiry button interactions, no personal
              names, phone numbers, or enquiry message contents are transmitted
              in analytics events.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-[500] text-[#121317]">
              3. Contact for Privacy Questions
            </h2>
            <p>
              For any questions about information shared during a showroom
              enquiry, please call{" "}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="underline underline-offset-4 text-[#121317]"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>{" "}
              or visit our{" "}
              <Link
                href="/contact"
                className="underline underline-offset-4 text-[#121317]"
              >
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
