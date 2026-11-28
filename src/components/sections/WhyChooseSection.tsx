"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Compass, Layers, ShieldCheck, Truck } from "lucide-react";
import { RevealText } from "@/components/animations/RevealText";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    number: "01",
    title: "Curated Material Selection",
    description:
      "Every sheet, laminate, and hinge is vetted for structural consistency and finish longevity.",
    icon: Layers,
    featured: true,
  },
  {
    number: "02",
    title: "Honest Technical Guidance",
    description:
      "Clear advice on BWP vs. BWR grades, HDHMR density, and load-rated hardware.",
    icon: Compass,
    featured: false,
  },
  {
    number: "03",
    title: "Complete Project Supply",
    description:
      "Boards, laminates, concealed hinges, screws, and adhesives under one roof.",
    icon: ShieldCheck,
    featured: false,
  },
  {
    number: "04",
    title: "Dependable Site Support",
    description:
      "Coordinated dispatch and fast WhatsApp assistance for homeowners and contractors.",
    icon: Truck,
    featured: true,
  },
];

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".why-pillar", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-[#ffffff]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-14">
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#121317]/50 mb-3">
            Why Murlidhar
          </p>
          <RevealText
            text="Clarity, craft, and dependable supply."
            className="text-3xl sm:text-5xl sm:leading-[1.08] font-[450] tracking-[-0.025em] text-[#121317]"
          />
        </div>

        {/* Apple-style Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            const isDark = index === 0;
            const colSpan =
              index === 0 || index === 3 ? "md:col-span-7" : "md:col-span-5";

            return (
              <div
                key={pillar.number}
                className={`why-pillar ${colSpan} rounded-3xl p-7 sm:p-9 flex flex-col justify-between min-h-[230px] transition-transform duration-300 hover:-translate-y-0.5 ${
                  isDark
                    ? "bg-[#121317] text-[#ffffff]"
                    : "bg-[#f7f7f7] text-[#121317] border border-[#e5e7eb]/80"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs tracking-[0.14em] ${
                      isDark ? "text-[#ffffff]/55" : "text-[#121317]/45"
                    }`}
                  >
                    {pillar.number}
                  </span>
                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isDark
                        ? "bg-[#ffffff]/10 text-[#ffffff]"
                        : "bg-[#ffffff] border border-[#e5e7eb] text-[#121317]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                </div>

                <div className="mt-10 max-w-lg">
                  <h3 className="text-2xl sm:text-[26px] leading-[1.2] font-[500] tracking-[-0.02em]">
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[15px] leading-[23px] ${
                      isDark ? "text-[#ffffff]/70" : "text-[#121317]/65"
                    }`}
                  >
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
