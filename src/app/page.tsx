import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeShowcaseSection } from "@/components/home/HomeShowcaseSection";
import { HomeJourneyTimelineSection } from "@/components/home/HomeJourneyTimelineSection";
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
      <HomeShowcaseSection />
      <HomeJourneyTimelineSection />
    </>
  );
}
