"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildGeneralEnquiryUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

const MATERIAL_LINKS = [
  { label: "All Products", href: "/products" },
  { label: "Plywood & Boards", href: "/products/plywood" },
  { label: "Decorative Laminates", href: "/products/laminates" },
  { label: "Architectural Hardware", href: "/products/hardware" },
  { label: "Furniture Fittings", href: "/products/furniture-fittings" },
  { label: "Wood Adhesives", href: "/products/adhesives" },
  { label: "Carpentry Tools", href: "/products/tools" },
];

const SHOWROOM_LINKS = [
  { label: "Home", href: "/" },
  { label: "Material Guides", href: "/guides" },
  { label: "Brands", href: "/brands" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "WhatsApp Enquiry", href: buildGeneralEnquiryUrl(), external: true },
  { label: "Directions (Maps)", href: BUSINESS_INFO.mapsQueryUrl, external: true },
];

const WORDMARK_LETTERS = "MURLIDHAR".split("");

export function Footer() {
  const pathname = usePathname();

  const handleSameRouteClick = (href: string) => {
    if (pathname === href) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative z-10 bg-[#ffffff] text-[#121317] border-t border-[#e5e7eb]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pt-14 lg:pt-20 pb-8">
        {/* Top Row: Editorial Tagline Left + Two Clean Columns Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-8">
          <div className="md:col-span-6 space-y-3">
            <Image
              src="/images/murlidhar-icon.jpg"
              alt="Murlidhar Ply & Hardware mark"
              width={40}
              height={28}
              className="h-7 w-auto object-contain mix-blend-multiply"
            />
            <p className="text-2xl sm:text-[28px] sm:leading-[34px] font-[450] tracking-[-0.02em] text-[#121317]">
              Quality materials, trusted solutions.
            </p>
            <p className="text-sm text-[#121317]/60 max-w-sm leading-relaxed">
              {BUSINESS_INFO.address} · Serving Kapadvanj, Kathlal, Mahudha,
              Thasra, Nadiad &amp; Dakor.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-medium text-[#121317]/55">Materials</h3>
            <ul className="space-y-2">
              {MATERIAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => handleSameRouteClick(link.href)}
                    className="text-sm font-normal text-[#121317] hover:opacity-60 transition-opacity"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-medium text-[#121317]/55">Showroom</h3>
            <ul className="space-y-2">
              {SHOWROOM_LINKS.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-normal text-[#121317] hover:opacity-60 transition-opacity"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => handleSameRouteClick(link.href)}
                      className="text-sm font-normal text-[#121317] hover:opacity-60 transition-opacity"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Giant Oversized Brand Wordmark */}
        <div className="mt-16 lg:mt-24 mb-10 lg:mb-14 select-none overflow-hidden">
          <div
            aria-label="Murlidhar"
            style={{ fontFamily: "var(--font-display)" }}
            className="flex items-baseline justify-between font-semibold text-[#121317] uppercase leading-[0.9] tracking-[0.04em] text-[clamp(2.4rem,10.8vw,9.2rem)]"
          >
            {WORDMARK_LETTERS.map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                initial={{ y: "20%", opacity: 0.2 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.03,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -8 }}
                className="inline-block transition-transform duration-200 cursor-default"
              >
                {char}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="pt-6 border-t border-[#e5e7eb] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#121317]/70">
            <span className="text-sm font-medium text-[#121317]">
              {BUSINESS_INFO.shortName}
            </span>
            <Link
              href="/about"
              onClick={() => handleSameRouteClick("/about")}
              className="hover:text-[#121317] transition-colors"
            >
              About Murlidhar
            </Link>
            <Link
              href="/products"
              onClick={() => handleSameRouteClick("/products")}
              className="hover:text-[#121317] transition-colors"
            >
              Catalogue
            </Link>
            <Link
              href="/services"
              onClick={() => handleSameRouteClick("/services")}
              className="hover:text-[#121317] transition-colors"
            >
              Services
            </Link>
            <Link
              href="/contact"
              onClick={() => handleSameRouteClick("/contact")}
              className="hover:text-[#121317] transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/sitemap"
              onClick={() => handleSameRouteClick("/sitemap")}
              className="hover:text-[#121317] transition-colors"
            >
              Sitemap
            </Link>
            <Link
              href="/privacy-policy"
              onClick={() => handleSameRouteClick("/privacy-policy")}
              className="hover:text-[#121317] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              onClick={() => handleSameRouteClick("/terms")}
              className="hover:text-[#121317] transition-colors"
            >
              Terms
            </Link>
            <span>&copy; {new Date().getFullYear()} Kapadvanj</span>
          </div>

          <div className="flex items-center gap-4 text-[#121317]/75">
            <a
              href={buildGeneralEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Enquiry"
              onClick={() => trackEvent("whatsapp_click", { source: "footer" })}
              className="hover:text-[#121317] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
              onClick={() => trackEvent("phone_click", { source: "footer" })}
              className="hover:text-[#121317] transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href={BUSINESS_INFO.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Google Maps"
              onClick={() => trackEvent("directions_click", { source: "footer" })}
              className="hover:text-[#121317] transition-colors"
            >
              <MapPin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
