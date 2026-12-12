import type { Metadata } from "next";
import Image from "next/image";
import { SITE_META } from "@/data/site";
import { ProjectsPortfolioClient } from "@/components/projects/ProjectsPortfolioClient";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Projects | Engineering Innovation Delivered in the Real World",
  description:
    "Explore Laistung's industrial automation, PLC & SCADA, airport fuel & ground lighting, process engineering, and digital transformation project case studies.",
  alternates: { canonical: `${SITE_META.url}/projects` },
};

export default function ProjectsPage() {
  return (
    <div className="bg-black text-white">
      {/* Immersive Full-Width Hero */}
      <section className="relative min-h-[58vh] flex items-end pt-28 pb-16 overflow-hidden border-b border-white/10">
        <Image
          src="/img/gallery/fuel-farm-muscat1.jpg"
          alt="Muscat Airport Fuel Farm Automation Project"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/50" />
        <div className="absolute inset-0 blueprint-grid-dark opacity-50" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10 w-full">
          <Reveal>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Global Portfolio &amp; Case Studies
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl">
              Engineering Innovation.{" "}
              <span className="laistung-gradient-text">
                Delivered in the Real World.
              </span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-3xl leading-relaxed">
              Verified international automation deployments alongside structured
              enterprise case-study templates—clearly distinguishing authentic site
              photography and published facts from editable client-approval slots.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <ProjectsPortfolioClient />
        </div>
      </section>
    </div>
  );
}
