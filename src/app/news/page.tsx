import type { Metadata } from "next";
import { SITE_META } from "@/data/site";
import { NewsExplorerClient } from "@/components/news/NewsExplorerClient";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "News & Insights | Latest News & Events from Laistung",
  description:
    "Stay updated with the latest news and events from Laistung. Discover project milestones, engineering developments, and community updates.",
  alternates: { canonical: `${SITE_META.url}/news` },
};

export default function NewsPage() {
  return (
    <div className="bg-black text-white pt-24 lg:pt-28">
      <section className="py-14 lg:py-20 border-b border-white/10 blueprint-grid-dark">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <Reveal>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              News &amp; Events
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Recent News &amp; Events
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl">
              We keep you updated with the latest happenings, achievements, and
              upcoming events within our community.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <NewsExplorerClient />
        </div>
      </section>
    </div>
  );
}
