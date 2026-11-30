"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ChevronRight,
  Layers,
  MapPin,
  MessageCircle,
  Package,
} from "lucide-react";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { MurlidharLogo } from "@/components/common/MurlidharLogo";
import { buildGeneralEnquiryUrl } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger);

const OrbitalParticleField = dynamic(
  () =>
    import("@/components/animations/OrbitalParticleField").then(
      (mod) => mod.OrbitalParticleField
    ),
  { ssr: false }
);

const LINE_ONE = ["Quality", "Materials."];
const LINE_TWO = ["Trusted", "Solutions."];

const MOBILE_FEATURES = [
  {
    icon: Layers,
    label: "Quality Materials",
  },
  {
    icon: Package,
    label: "Wide Product Range",
  },
  {
    icon: MapPin,
    label: "Kapadvanj, Gujarat",
  },
];

export function HeroSection() {
  const mobileSectionRef = useRef<HTMLDivElement>(null);
  const mediaWrapperRef = useRef<HTMLDivElement>(null);
  const mediaImageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!mediaWrapperRef.current || !mediaImageRef.current) return;

      gsap.fromTo(
        mediaWrapperRef.current,
        {
          scale: 0.92,
          y: 20,
          clipPath: "inset(8% 4% 8% 4% round 20px)",
        },
        {
          scale: 1,
          y: 0,
          clipPath: "inset(0% 0% 0% 0% round 20px)",
          duration: 0.95,
          delay: 0.3,
          ease: "power3.out",
        }
      );

      gsap.to(mediaImageRef.current, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: mediaWrapperRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: mobileSectionRef }
  );

  return (
    <>
      {/* =========================================================
          MOBILE-ONLY APPLE-INSPIRED HERO (< 768px)
      ========================================================= */}
      <section
        ref={mobileSectionRef}
        className="md:hidden relative bg-[#ffffff] pt-12 overflow-x-clip"
      >
        {/* Slim Clickable Announcement Bar */}
        <motion.div
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#f5f5f7] border-b border-[#e5e7eb]/70"
        >
          <Link
            href="/products"
            className="group px-4 py-2.5 flex items-center justify-center gap-1.5 text-center text-[11.5px] leading-snug text-[#121317]/80 active:text-[#121317]"
          >
            <span>
              Explore plywood, laminates &amp; hardware at{" "}
              <strong className="font-medium text-[#121317]">
                Murlidhar, Kapadvanj
              </strong>
            </span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#121317]/60 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <div className="px-5 pt-8 pb-10">
          <div className="text-center flex flex-col items-center">
            {/* Small Category Label */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#121317]/55 mb-2.5"
            >
              PLYWOOD &bull; LAMINATES &bull; HARDWARE
            </motion.p>

            {/* Centered Bold Product-Launch Headline */}
            <h1 className="text-[2.35rem] leading-[1.06] font-[600] tracking-[-0.03em] text-[#121317]">
              <span className="block">
                {LINE_ONE.map((word, index) => (
                  <span
                    key={word}
                    className="inline-block overflow-hidden mx-[0.1em] align-bottom"
                  >
                    <motion.span
                      className="inline-block"
                      initial={{ y: "105%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.12 + index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>
              <span className="block mt-0.5">
                {LINE_TWO.map((word, index) => (
                  <span
                    key={word}
                    className="inline-block overflow-hidden mx-[0.1em] align-bottom"
                  >
                    <motion.span
                      className="inline-block"
                      initial={{ y: "105%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.26 + index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            {/* Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 text-[15px] leading-[22px] text-[#121317]/65 max-w-[340px]"
            >
              Your destination for plywood, laminates and quality hardware
              products in Kapadvanj, Gujarat.
            </motion.p>

            {/* Prominent Touch-Friendly CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 w-full flex flex-col gap-2.5"
            >
              <motion.div whileTap={{ scale: 0.98 }}>
                <Link
                  href="/products"
                  className="group w-full inline-flex items-center justify-center gap-2 bg-[#121317] text-[#ffffff] rounded-full px-6 h-[48px] text-[15px] font-[500] transition-colors"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>

              <motion.div whileTap={{ scale: 0.98 }}>
                <a
                  href={buildGeneralEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#f5f5f7] text-[#121317] rounded-full px-6 h-[48px] text-[15px] font-[500] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
                  <span>WhatsApp Enquiry</span>
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* Large Architectural Product Photography */}
          <div className="mt-7">
            <div
              ref={mediaWrapperRef}
              className="relative w-full aspect-[4/3] overflow-hidden rounded-[20px] bg-[#f5f5f7]"
            >
              <div
                ref={mediaImageRef}
                className="relative w-full h-[112%] -top-[6%]"
              >
                <Image
                  src="/images/hero-interior.jpg"
                  alt="Architectural plywood sheets, wood grains, and laminated panels at Murlidhar Ply & Hardware"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* 3-Column Minimal Line-Icon Feature Strip (No Cards) */}
          <div className="mt-7 pt-6 border-t border-[#e5e7eb]/70 grid grid-cols-3 gap-2 text-center">
            {MOBILE_FEATURES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col items-center gap-1.5 px-1"
                >
                  <Icon
                    className="w-[18px] h-[18px] text-[#121317]/75"
                    strokeWidth={1.5}
                  />
                  <span className="text-[11px] font-[500] leading-tight text-[#121317]/80">
                    {item.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          TABLET & DESKTOP HERO (>= 768px) — UNCHANGED
      ========================================================= */}
      <section className="hidden md:flex relative min-h-screen items-center justify-center bg-[#ffffff] pt-24 pb-16 px-8 lg:px-12 overflow-hidden">
        <OrbitalParticleField />

        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.68)_38%,rgba(255,255,255,0)_72%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl w-full mx-auto text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <MurlidharLogo />
          </motion.div>

          <h1 className="text-6xl lg:text-[74px] lg:leading-[82px] font-[450] tracking-[-0.02em] text-[#121317]">
            <span className="block">
              {LINE_ONE.map((word, index) => (
                <span
                  key={word}
                  className="inline-block overflow-hidden mx-[0.14em] align-bottom"
                >
                  <motion.span
                    className="inline-block"
                    initial={{ y: "108%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.14 + index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
            <span className="block mt-1">
              {LINE_TWO.map((word, index) => (
                <span
                  key={word}
                  className="inline-block overflow-hidden mx-[0.14em] align-bottom"
                >
                  <motion.span
                    className="inline-block"
                    initial={{ y: "108%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.3 + index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[17.5px] leading-[25.38px] text-[#121317]/70 max-w-xl"
          >
            Your destination for plywood, laminates and quality hardware products
            in Kapadvanj, Gujarat.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <MagneticButton>
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2.5 bg-[#121317] text-[#ffffff] hover:bg-[#121317]/90 rounded-full px-6 h-[47px] text-[17.5px] font-[450] transition-colors"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <a
                href={buildGeneralEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#f7f7f7] hover:bg-[#e5e7eb]/70 border border-[#e5e7eb] text-[#121317] rounded-full px-6 h-[47px] text-[17.5px] font-[450] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </section>
    </>
  );
}
