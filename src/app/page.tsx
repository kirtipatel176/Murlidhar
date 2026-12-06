import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { HorizontalCategoryShowcase } from "@/components/sections/HorizontalCategoryShowcase";
import { FeaturedProductsSection } from "@/components/sections/FeaturedProductsSection";
import { TrustedBrandsSection } from "@/components/sections/TrustedBrandsSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ApplicationsSection } from "@/components/sections/ApplicationsSection";
import { ShowroomSection } from "@/components/sections/ShowroomSection";
import { LocalDiscoverySection } from "@/components/sections/LocalDiscoverySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { WhatsappCtaSection } from "@/components/sections/WhatsappCtaSection";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Home",
  absoluteTitle:
    "Murlidhar Ply & Hardware | Plywood & Hardware in Kapadwanj",
  description:
    "Explore plywood, laminates, furniture fittings and kitchen hardware at Murlidhar Ply & Hardware in Kapadwanj, Gujarat. View products and visit our showroom.",
  path: "/",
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
      <LocalDiscoverySection />
      <FaqSection />
      <WhatsappCtaSection />
    </>
  );
}
