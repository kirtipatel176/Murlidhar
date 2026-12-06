"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Check, MessageCircle, Phone } from "lucide-react";
import { Product } from "@/types";
import { BUSINESS_INFO, buildProductEnquiryUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { cn } from "@/lib/utils";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [activeImage, setActiveImage] = useState(0);
  const images = product.gallery.length > 0 ? product.gallery : [product.image];

  return (
    <div className="space-y-8">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm text-[#121317] underline underline-offset-4 hover:opacity-70 transition-opacity"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to products</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#e5e7eb] bg-[#f7f7f7]">
            <AnimatePresence mode="wait">
              <motion.div
                key={images[activeImage]}
                initial={{ opacity: 0.4, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-full"
              >
                <Image
                  src={images[activeImage]}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={cn(
                    "relative shrink-0 w-20 sm:w-24 aspect-[4/3] overflow-hidden rounded-md border transition-all",
                    activeImage === idx
                      ? "border-[#121317] ring-1 ring-[#121317]"
                      : "border-[#e5e7eb] opacity-70 hover:opacity-100"
                  )}
                >
                  <Image
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="inline-block bg-[#f7f7f7] rounded-full px-3 py-1 text-xs font-medium text-[#121317]">
              {product.categoryLabel}
            </span>
            <h1 className="mt-4 text-3xl sm:text-[42px] sm:leading-[46px] font-[450] tracking-[-0.73px] text-[#121317]">
              {product.name}
            </h1>
            <p className="mt-4 text-base text-[#121317]/75 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Specifications */}
          <div className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg p-5 space-y-3">
            <h2 className="text-xs font-medium text-[#121317]/60">
              Representative Specifications
            </h2>
            <dl className="divide-y divide-[#e5e7eb]">
              {product.specifications.map((spec) => (
                <div
                  key={spec.label}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                >
                  <dt className="text-xs font-medium text-[#121317]/65">
                    {spec.label}
                  </dt>
                  <dd className="text-xs font-mono text-[#121317]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Applications */}
          <div className="space-y-3">
            <h2 className="text-xs font-medium text-[#121317]/60">
              Common Applications
            </h2>
            <ul className="flex flex-wrap gap-2">
              {product.applications.map((app) => (
                <li
                  key={app}
                  className="inline-flex items-center gap-1.5 bg-[#f7f7f7] rounded-full px-3 py-1.5 text-xs font-medium text-[#121317]"
                >
                  <Check className="w-3.5 h-3.5 text-[#121317]/70" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Enquiry CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <MagneticButton className="w-full sm:w-auto flex-1">
              <a
                href={buildProductEnquiryUrl(product.name)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("product_enquiry", {
                    category: product.categoryLabel,
                    product_slug: product.slug,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 bg-[#121317] text-[#ffffff] hover:bg-[#121317]/90 rounded-full px-6 h-[48px] sm:h-[47px] text-[15px] sm:text-[16px] font-[450] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire on WhatsApp</span>
              </a>
            </MagneticButton>

            <a
              href={BUSINESS_INFO.phoneHref}
              onClick={() =>
                trackEvent("phone_click", {
                  source: "product_detail",
                  product_slug: product.slug,
                })
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] text-[#121317] rounded-full px-6 h-[48px] sm:h-[47px] text-[15px] sm:text-[16px] font-[450] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Store</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
