import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { HorizontalCategoryShowcase } from "@/components/sections/HorizontalCategoryShowcase";
import { FeaturedProductsSection } from "@/components/sections/FeaturedProductsSection";
import { TrustedBrandsSection } from "@/components/sections/TrustedBrandsSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ApplicationsSection } from "@/components/sections/ApplicationsSection";
import { ShowroomSection } from "@/components/sections/ShowroomSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { WhatsappCtaSection } from "@/components/sections/WhatsappCtaSection";
import { createPageMetadata } from "@/lib/metadata";
import { KEYWORD_GROUPS } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Home",
  absoluteTitle:
    "Murlidhar Ply & Hardware | Plywood & Hardware Shop in Kapadvanj",
  description:
    "Looking for plywood, laminates and hardware in Kapadvanj? Explore Murlidhar Ply & Hardware for product information and enquiries. Call or WhatsApp us today.",
  path: "/",
  keywords: [
    ...KEYWORD_GROUPS.primaryLocal,
    ...KEYWORD_GROUPS.transactional,
    ...KEYWORD_GROUPS.regional,
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HorizontalCategoryShowcase />
      <TrustedBrandsSection />
      <FeaturedProductsSection />
      <WhyChooseSection />
      <ApplicationsSection />
      <ShowroomSection />
      <FaqSection />
      <WhatsappCtaSection />
    </>
  );
}
