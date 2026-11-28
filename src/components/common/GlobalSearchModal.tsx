"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Layers,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { GUIDE_ARTICLES } from "@/data/articles";
import { buildGeneralEnquiryUrl } from "@/lib/whatsapp";

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

const POPULAR_SEARCHES = [
  "BWP Marine Plywood",
  "1mm Laminate",
  "HDHMR",
  "Soft-Close Hinges",
  "Door Handles",
  "Wood Adhesive",
];

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;

    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const trimmed = query.trim().toLowerCase();

  const matchedProducts = useMemo(() => {
    if (!trimmed) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.categoryLabel.toLowerCase().includes(trimmed) ||
        p.shortDescription.toLowerCase().includes(trimmed) ||
        p.applications.some((a) => a.toLowerCase().includes(trimmed))
    ).slice(0, 5);
  }, [trimmed]);

  const matchedCategories = useMemo(() => {
    if (!trimmed) return CATEGORIES.slice(0, 6);
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(trimmed) ||
        c.description.toLowerCase().includes(trimmed)
    ).slice(0, 4);
  }, [trimmed]);

  const matchedGuides = useMemo(() => {
    if (!trimmed) return [];
    return GUIDE_ARTICLES.filter(
      (g) =>
        g.title.toLowerCase().includes(trimmed) ||
        g.excerpt.toLowerCase().includes(trimmed) ||
        g.category.toLowerCase().includes(trimmed)
    ).slice(0, 3);
  }, [trimmed]);

  const hasResults =
    matchedProducts.length > 0 ||
    matchedCategories.length > 0 ||
    matchedGuides.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = query.trim();
    onClose();
    if (target) {
      router.push(`/products?q=${encodeURIComponent(target)}`);
    } else {
      router.push("/products");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center px-4 pt-16 sm:pt-20 pb-6"
          role="dialog"
          aria-modal="true"
          aria-label="Search Murlidhar Ply & Hardware"
        >
          {/* Frosted Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#121317]/35 backdrop-blur-md"
          />

          {/* Search Panel */}
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl rounded-3xl bg-[#ffffff]/96 backdrop-blur-2xl border border-[#e5e7eb] shadow-[0_24px_70px_-15px_rgba(18,19,23,0.28)] overflow-hidden"
          >
            {/* Search Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-3 px-5 py-4 border-b border-[#e5e7eb]/80"
            >
              <Search
                className="w-5 h-5 text-[#121317]/50 shrink-0"
                strokeWidth={1.75}
              />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search plywood, laminates, HDHMR, hinges, guides..."
                aria-label="Search materials and guides"
                className="flex-1 bg-transparent text-base sm:text-[17px] text-[#121317] placeholder:text-[#121317]/40 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search query"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#f5f5f7] hover:bg-[#e5e7eb] text-[#121317]/70 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="hidden sm:inline-flex items-center rounded-full border border-[#e5e7eb] bg-[#f7f7f7] hover:bg-[#e5e7eb]/70 px-2.5 py-1 text-[11px] font-mono text-[#121317]/65 transition-colors"
              >
                ESC
              </button>
            </form>

            {/* Results Area */}
            <div className="max-h-[68vh] overflow-y-auto px-5 py-5 space-y-6">
              {!trimmed ? (
                <>
                  {/* Popular Quick Searches */}
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#121317]/45">
                      Popular Searches
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {POPULAR_SEARCHES.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setQuery(term)}
                          className="rounded-full bg-[#f5f5f7] hover:bg-[#121317] hover:text-[#ffffff] border border-[#e5e7eb]/80 px-3.5 py-1.5 text-xs font-medium text-[#121317]/80 transition-colors cursor-pointer"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quick Categories */}
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#121317]/45">
                      Browse Categories
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {matchedCategories.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/products?category=${cat.slug}`}
                          onClick={onClose}
                          className="group flex items-center justify-between rounded-2xl bg-[#f7f7f7]/70 hover:bg-[#f7f7f7] border border-[#e5e7eb]/60 px-4 py-3 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Layers className="w-4 h-4 text-[#121317]/50 shrink-0" />
                            <span className="text-sm font-medium text-[#121317] truncate">
                              {cat.name}
                            </span>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[#121317]/40 transition-transform duration-200 group-hover:translate-x-0.5 shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              ) : hasResults ? (
                <>
                  {/* Matched Products */}
                  {matchedProducts.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#121317]/45">
                        Materials &amp; Hardware
                      </p>
                      <div className="space-y-1.5">
                        {matchedProducts.map((product) => (
                          <Link
                            key={product.id}
                            href={`/products/${product.slug}`}
                            onClick={onClose}
                            className="group flex items-center justify-between gap-3 rounded-2xl hover:bg-[#f7f7f7] p-2.5 transition-colors"
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-[#f5f5f7] shrink-0">
                                <Image
                                  src={product.image}
                                  alt={product.name}
                                  fill
                                  sizes="44px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-[#121317] truncate">
                                  {product.name}
                                </p>
                                <p className="text-xs text-[#121317]/55 truncate">
                                  {product.categoryLabel}
                                </p>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#121317]/35 group-hover:text-[#121317] transition-colors shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Matched Categories */}
                  {matchedCategories.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#121317]/45">
                        Categories
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {matchedCategories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/products?category=${cat.slug}`}
                            onClick={onClose}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] hover:bg-[#121317] hover:text-[#ffffff] border border-[#e5e7eb] px-3.5 py-1.5 text-xs font-medium text-[#121317] transition-colors"
                          >
                            <span>{cat.name}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Matched Guides */}
                  {matchedGuides.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#121317]/45">
                        Buying Guides
                      </p>
                      <div className="space-y-1">
                        {matchedGuides.map((guide) => (
                          <Link
                            key={guide.slug}
                            href={`/guides/${guide.slug}`}
                            onClick={onClose}
                            className="group flex items-center justify-between gap-3 rounded-xl hover:bg-[#f7f7f7] px-3 py-2.5 transition-colors"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <BookOpen className="w-4 h-4 text-[#121317]/45 shrink-0" />
                              <span className="text-sm text-[#121317] truncate">
                                {guide.title}
                              </span>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-[#121317]/35 group-hover:text-[#121317] shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="py-6 text-center space-y-3">
                  <p className="text-sm font-medium text-[#121317]">
                    No exact match for &ldquo;{query.trim()}&rdquo;
                  </p>
                  <p className="text-xs text-[#121317]/60 max-w-sm mx-auto">
                    We stock many custom sizes, laminate codes, and hardware
                    items in our Kapadvanj showroom. Ask us directly on WhatsApp.
                  </p>
                  <div className="pt-1">
                    <a
                      href={buildGeneralEnquiryUrl(query.trim())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#121317] text-[#ffffff] px-5 py-2.5 text-xs font-medium hover:bg-[#121317]/90 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#34A853]" />
                      <span>Ask about &ldquo;{query.trim()}&rdquo; on WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Hint */}
            <div className="flex items-center justify-between px-5 py-3 bg-[#f7f7f7]/80 border-t border-[#e5e7eb]/70 text-[11px] text-[#121317]/55">
              <span>Press Enter to filter in full catalogue</span>
              <Link
                href={
                  trimmed
                    ? `/products?q=${encodeURIComponent(query.trim())}`
                    : "/products"
                }
                onClick={onClose}
                className="font-medium text-[#121317] hover:underline underline-offset-2"
              >
                View all materials →
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
