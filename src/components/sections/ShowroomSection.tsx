"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/whatsapp";
import { RevealText } from "@/components/animations/RevealText";

gsap.registerPlugin(ScrollTrigger);

export function ShowroomSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!imageRef.current || !sectionRef.current) return;

      gsap.fromTo(
        imageRef.current,
        { clipPath: "inset(6% 3% 6% 3% round 24px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-14 sm:py-20 lg:py-28 bg-[#ffffff]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div
              ref={imageRef}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-[#f7f7f7] shadow-[0_24px_60px_-18px_rgba(18,19,23,0.16)]"
            >
              <Image
                src="/images/about-us.jpg"
                alt="Murlidhar Ply & Hardware showroom in Kapadvanj"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-sm rounded-xl sm:rounded-2xl bg-[#ffffff]/88 backdrop-blur-xl border border-[#ffffff]/60 px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-start gap-2 text-xs text-[#121317]">
                <MapPin className="w-4 h-4 text-[#121317] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{BUSINESS_INFO.address}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#121317]/50">
              Visit Our Showroom
            </p>
            <RevealText
              text="See the grain. Feel the hardware."
              className="text-3xl sm:text-5xl sm:leading-[1.08] font-[450] tracking-[-0.025em] text-[#121317]"
            />
            <p className="text-[16px] leading-[26px] text-[#121317]/65">
              Compare laminate textures, inspect plywood core layers, and test
              hinges and handles firsthand at our Kapadvanj showroom.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
              <a
                href={BUSINESS_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 bg-[#121317] hover:bg-[#121317]/90 text-[#ffffff] rounded-full px-6 h-[48px] sm:h-[46px] text-[15px] font-[450] transition-colors"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link
                href="/about"
                className="inline-flex items-center justify-center border border-[#e5e7eb] bg-[#f7f7f7] hover:bg-[#e5e7eb]/70 rounded-full px-6 h-[48px] sm:h-[46px] text-[15px] font-[450] text-[#121317] transition-colors"
              >
                <span>About Murlidhar</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
