"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { cn } from "@/lib/utils";

export function ProductsCatalogueClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";
  const initialQuery = searchParams.get("q") ?? "";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Apple-style Borderless Search & Filter Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#121317]/45 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search plywood, laminates, hinges, adhesives..."
              aria-label="Search products"
              className="w-full bg-[#f5f5f7] border border-transparent focus:bg-[#ffffff] focus:border-[#121317]/20 focus:outline-none rounded-full pl-11 pr-9 py-2.5 text-base sm:text-[15px] text-[#121317] placeholder:text-[#121317]/45 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#121317]/50 hover:text-[#121317]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <span className="text-xs font-mono text-[#121317]/50 self-start sm:self-auto">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "material" : "materials"}
          </span>
        </div>

        {/* Clean Horizontal Pill Strip */}
        <div className="-mx-5 px-5 sm:mx-0 sm:px-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 sm:py-1.5 text-xs font-medium transition-colors duration-200",
              selectedCategory === "all"
                ? "bg-[#121317] text-[#ffffff]"
                : "bg-[#f5f5f7] text-[#121317]/75 hover:text-[#121317] hover:bg-[#e5e7eb]/70"
            )}
          >
            All Materials
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 sm:py-1.5 text-xs font-medium transition-colors duration-200",
                  active
                    ? "bg-[#121317] text-[#ffffff]"
                    : "bg-[#f5f5f7] text-[#121317]/75 hover:text-[#121317] hover:bg-[#e5e7eb]/70"
                )}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      <AnimatePresence mode="popLayout">
        {filteredProducts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-6"
          >
            {filteredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg p-12 text-center space-y-4"
          >
            <p className="text-xl font-[450] text-[#121317]">
              No matching materials found
            </p>
            <p className="text-sm text-[#121317]/70 max-w-md mx-auto">
              Try clearing your search or selecting another category. You can
              also message us directly on WhatsApp for specific sizes or brands.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="bg-[#121317] text-[#ffffff] rounded-full px-6 h-[42px] text-sm font-[450]"
            >
              Reset filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
