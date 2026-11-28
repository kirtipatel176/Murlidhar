import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { RevealText } from "@/components/animations/RevealText";

export function FeaturedProductsSection() {
  const featured = PRODUCTS.filter((p) => p.isFeatured);

  return (
    <section className="py-20 lg:py-28 bg-[#ffffff]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#121317]/50 mb-3">
              Curated Selection
            </p>
            <RevealText
              text="Materials built to endure."
              className="text-3xl sm:text-5xl sm:leading-[1.08] font-[450] tracking-[-0.025em] text-[#121317]"
            />
            <p className="mt-3 text-base sm:text-[17px] leading-[26px] text-[#121317]/65 max-w-xl">
              Calibrated plywood, decorative laminates, and precision hardware ready for site dispatch.
            </p>
          </div>

          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-[#f7f7f7] hover:bg-[#121317] hover:text-[#ffffff] hover:border-[#121317] px-5 h-[44px] text-[15px] font-[450] text-[#121317] transition-colors shrink-0 self-start md:self-auto"
          >
            <span>Explore catalogue</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {featured.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
