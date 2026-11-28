"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  MessageCircle,
  Phone,
  Search,
  X,
} from "lucide-react";
import { MurlidharLogo } from "@/components/common/MurlidharLogo";
import { GlobalSearchModal } from "@/components/common/GlobalSearchModal";
import { BUSINESS_INFO, buildGeneralEnquiryUrl } from "@/lib/whatsapp";
import { CATEGORIES } from "@/data/categories";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products", hasDropdown: true },
  { label: "Brands", href: "/brands" },
  { label: "Services", href: "/services" },
  { label: "Guides", href: "/guides" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setProductsOpen(false);
        setMobileOpen(false);
        setSearchOpen((prev) => !prev);
        return;
      }
      if (e.key === "Escape") {
        setProductsOpen(false);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openProductsMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setProductsOpen(true);
  };

  const scheduleCloseProductsMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setProductsOpen(false);
    }, 130);
  };

  return (
    <>
      <motion.header
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onMouseLeave={scheduleCloseProductsMenu}
        className={cn(
          "fixed top-0 left-0 right-0 z-40 border-b transition-colors duration-300",
          scrolled || productsOpen
            ? "bg-[#ffffff]/92 backdrop-blur-2xl backdrop-saturate-150 border-[#121317]/[0.08]"
            : "bg-[#ffffff]/78 backdrop-blur-xl backdrop-saturate-150 border-[#121317]/[0.04]"
        )}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-12 lg:h-[52px] flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link
            href="/"
            aria-label="Murlidhar Ply & Hardware Home"
            className="shrink-0 flex items-center"
          >
            <MurlidharLogo compact />
          </Link>

          {/* Desktop Navigation — Apple-style minimal centered links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    onMouseEnter={openProductsMenu}
                  >
                    <Link
                      href={item.href}
                      aria-expanded={productsOpen}
                      onClick={() => setProductsOpen(false)}
                      className={cn(
                        "inline-flex items-center gap-1 py-2 text-[12.5px] tracking-[-0.01em] transition-colors duration-200",
                        isActive || productsOpen
                          ? "text-[#121317] font-medium"
                          : "text-[#121317]/70 hover:text-[#121317] font-normal"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "w-3 h-3 opacity-60 transition-transform duration-200",
                          productsOpen && "rotate-180"
                        )}
                      />
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setProductsOpen(false)}
                  className={cn(
                    "py-2 text-[12.5px] tracking-[-0.01em] transition-colors duration-200",
                    isActive
                      ? "text-[#121317] font-medium"
                      : "text-[#121317]/70 hover:text-[#121317] font-normal"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Utilities — Search Pill + Phone + Enquire */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setProductsOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Search products and guides"
              aria-expanded={searchOpen}
              className="inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-[#f5f5f7]/80 hover:bg-[#f5f5f7] hover:border-[#121317]/20 px-3 h-8 text-[12px] text-[#121317]/65 hover:text-[#121317] transition-all cursor-pointer"
            >
              <Search className="w-[13.5px] h-[13.5px]" strokeWidth={1.85} />
              <span>Search</span>
              <kbd className="hidden xl:inline-block rounded bg-[#ffffff] border border-[#e5e7eb] px-1.5 py-0.5 text-[10px] font-mono text-[#121317]/50 leading-none">
                ⌘K
              </kbd>
            </button>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[#121317]/70 hover:text-[#121317] hover:bg-[#121317]/[0.05] transition-colors"
              aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
              title={BUSINESS_INFO.phoneDisplay}
            >
              <Phone className="w-[15px] h-[15px]" strokeWidth={1.75} />
            </a>
            <a
              href={buildGeneralEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 bg-[#121317] text-[#ffffff] hover:bg-[#121317]/88 rounded-full px-3.5 h-7 text-[12px] font-medium transition-colors ml-0.5"
            >
              <span>Enquire</span>
            </a>
          </div>

          {/* Mobile Right Actions: Search, Phone, Hamburger */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Search products and guides"
              aria-expanded={searchOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#121317]/80 hover:text-[#121317] hover:bg-[#f5f5f7] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </button>
            <a
              href={BUSINESS_INFO.phoneHref}
              aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#121317]/80 hover:text-[#121317] hover:bg-[#f5f5f7] transition-colors"
            >
              <Phone className="w-[18px] h-[18px]" strokeWidth={1.75} />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#121317] hover:bg-[#f5f5f7] transition-colors"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                >
                  <X className="w-5 h-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu className="w-5 h-5" />
                </motion.span>
              )}
            </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Apple-style Full-Width Frosted Glass Products Flyout */}
        <AnimatePresence>
          {productsOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={openProductsMenu}
              onMouseLeave={scheduleCloseProductsMenu}
              className="hidden lg:block border-t border-[#121317]/[0.06] bg-[#ffffff]/96 backdrop-blur-2xl"
            >
              <div className="mx-auto max-w-6xl px-8 py-8 grid grid-cols-12 gap-8">
                <div className="col-span-4 space-y-2.5">
                  <p className="text-[11px] font-medium text-[#121317]/45">
                    Explore Materials
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {CATEGORIES.slice(0, 6).map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/products?category=${cat.slug}`}
                        onClick={() => setProductsOpen(false)}
                        className="text-[19px] font-[500] tracking-[-0.02em] text-[#121317]/85 hover:text-[#121317] transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="col-span-4 space-y-2.5">
                  <p className="text-[11px] font-medium text-[#121317]/45">
                    Hardware &amp; Utility
                  </p>
                  <div className="flex flex-col gap-2">
                    {CATEGORIES.slice(6).map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/products?category=${cat.slug}`}
                        onClick={() => setProductsOpen(false)}
                        className="text-[13.5px] font-medium text-[#121317]/75 hover:text-[#121317] transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="col-span-4 space-y-2.5">
                  <p className="text-[11px] font-medium text-[#121317]/45">
                    Quick Links
                  </p>
                  <div className="flex flex-col gap-2.5">
                    <Link
                      href="/products"
                      onClick={() => setProductsOpen(false)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#121317] hover:opacity-70 transition-opacity"
                    >
                      <span>View All Products</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={buildGeneralEnquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#121317]/75 hover:text-[#121317] transition-colors"
                    >
                      <span>Ask for Rates on WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-[13px] font-mono text-[#121317]/60 hover:text-[#121317] transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Full-screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 bg-[#ffffff]/95 backdrop-blur-2xl pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 + idx * 0.04,
                      duration: 0.32,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="border-b border-[#e5e7eb]/80"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex-1 flex items-center gap-3 py-4 text-2xl font-[450] tracking-tight transition-colors",
                          isActive ? "text-[#121317]" : "text-[#121317]/65"
                        )}
                      >
                        {isActive && (
                          <span className="w-2 h-2 rounded-full bg-[#121317]" />
                        )}
                        <span>{item.label}</span>
                      </Link>
                      {item.hasDropdown ? (
                        <button
                          type="button"
                          onClick={() => setMobileProductsOpen((p) => !p)}
                          aria-label="Toggle product categories"
                          aria-expanded={mobileProductsOpen}
                          className="p-2 rounded-full hover:bg-[#f7f7f7] text-[#121317]/70"
                        >
                          <ChevronDown
                            className={cn(
                              "w-5 h-5 transition-transform duration-200",
                              mobileProductsOpen && "rotate-180"
                            )}
                          />
                        </button>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          aria-label={`Go to ${item.label}`}
                          className="p-2 text-[#121317]/40"
                        >
                          <ArrowUpRight className="w-5 h-5" />
                        </Link>
                      )}
                    </div>

                    {item.hasDropdown && (
                      <AnimatePresence initial={false}>
                        {mobileProductsOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="pb-4 flex flex-wrap gap-2">
                              {CATEGORIES.map((cat) => (
                                <Link
                                  key={cat.id}
                                  href={`/products?category=${cat.slug}`}
                                  onClick={() => setMobileOpen(false)}
                                  className="rounded-full bg-[#f7f7f7] hover:bg-[#121317] hover:text-[#ffffff] border border-[#e5e7eb] px-3.5 py-1.5 text-xs font-medium text-[#121317]/80 transition-colors"
                                >
                                  {cat.name}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.35 }}
              className="mt-8 rounded-2xl bg-[#f7f7f7] border border-[#e5e7eb] p-5 space-y-4"
            >
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#121317]/55">
                  Kapadvanj Showroom
                </p>
                <p className="text-sm text-[#121317]/80 leading-relaxed mt-1">
                  {BUSINESS_INFO.address}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={buildGeneralEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#121317] text-[#ffffff] rounded-full px-6 h-[45px] text-[15px] font-[450]"
                >
                  <MessageCircle className="w-4 h-4 text-[#34A853]" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 border border-[#e5e7eb] bg-[#ffffff] hover:bg-[#f7f7f7] text-[#121317] rounded-full px-6 h-[45px] text-[15px] font-[450]"
                >
                  <Phone className="w-4 h-4" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}
