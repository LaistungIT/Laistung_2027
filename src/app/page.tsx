import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { CompanyIntroSection } from "@/components/home/CompanyIntroSection";
import { IndustrialStorytellingSection } from "@/components/home/IndustrialStorytellingSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyVisionStatsSection } from "@/components/home/WhyVisionStatsSection";
import { ExperienceAndProjectsSection } from "@/components/home/ExperienceAndProjectsSection";
import { PartnersNewsCareersSection } from "@/components/home/PartnersNewsCareersSection";
import { SITE_META } from "@/data/site";

export const metadata: Metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
  alternates: { canonical: SITE_META.url },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntroSection />
      <IndustrialStorytellingSection />
      <IndustriesSection />
      <ServicesSection />
      <WhyVisionStatsSection />
      <ExperienceAndProjectsSection />
      <PartnersNewsCareersSection />
    </>
  );
}
