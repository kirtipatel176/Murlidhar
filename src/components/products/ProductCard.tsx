"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Product } from "@/types";
import { buildProductEnquiryUrl } from "@/lib/whatsapp";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col"
    >
      {/* Image Stage */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#f7f7f7] border border-[#e5e7eb]/70">
        <Link
          href={`/products/${product.slug}`}
          className="block w-full h-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        </Link>

        {/* Frosted Category Pill */}
        <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-full bg-[#ffffff]/85 backdrop-blur-md border border-[#ffffff]/60 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.08em] text-[#121317]">
          {product.categoryLabel}
        </span>

        {/* Quick WhatsApp Pill on Hover */}
        <a
          href={buildProductEnquiryUrl(product.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#121317]/90 backdrop-blur-md text-[#ffffff] px-3.5 py-1.5 text-xs font-[450] opacity-100 sm:opacity-0 sm:translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#121317]"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#34A853]" />
          <span>Enquire</span>
        </a>
      </div>

      {/* Editorial Copy */}
      <div className="pt-4 px-1 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link href={`/products/${product.slug}`} className="group/title inline-flex items-center gap-1.5">
            <h3 className="text-[19px] leading-[25px] font-[500] tracking-[-0.015em] text-[#121317] group-hover/title:text-[#121317]/75 transition-colors">
              {product.name}
            </h3>
            <ArrowUpRight className="w-4 h-4 shrink-0 text-[#121317]/40 transition-transform duration-200 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 group-hover/title:text-[#121317]" />
          </Link>
          <p className="mt-1 text-[14px] leading-[21px] text-[#121317]/60 line-clamp-1">
            {product.shortDescription}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
