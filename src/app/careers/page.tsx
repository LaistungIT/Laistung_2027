import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { CAREERS_DATA } from "@/data/careers";
import { SITE_META } from "@/data/site";
import { CareersClient } from "@/components/careers/CareersClient";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Careers | Join the Laistung Team",
  description:
    "Explore engineering career opportunities at Laistung Solutions across Industrial Automation, PLC/SCADA, Robotics, Qualification & Validation, and Digitalization.",
  alternates: { canonical: `${SITE_META.url}/careers` },
};

export default function CareersPage() {
  return (
    <div className="bg-black text-white">
      {/* Hero */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden border-b border-white/10">
        <Image
          src={CAREERS_DATA.heroImage}
          alt="Careers at Laistung"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
          <Reveal>
            <span className="text-xs font-mono uppercase tracking-widest text-white">
              {CAREERS_DATA.bannerSubheading}
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Careers
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-neutral-200 max-w-2xl">
              {CAREERS_DATA.joinHeading} Share your details to{" "}
              <span className="text-neutral-300 font-semibold">
                {CAREERS_DATA.joinEmail}
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Life at Laistung & Career Growth */}
      <section className="py-16 lg:py-20 bg-black text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAREERS_DATA.lifeAtLaistung.map((item) => (
              <div
                key={item.title}
                className="p-7 rounded-2xl bg-[#0a0a0a] border border-white/15 space-y-3"
              >
                <h2 className="text-xl font-bold text-white">{item.title}</h2>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="p-7 sm:p-9 rounded-2xl bg-[#0a0a0a] text-white grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
                Career Growth
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold mt-2">
                Accelerate Your Automation Engineering Career
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-3">
              {CAREERS_DATA.careerGrowthPillars.map((pillar) => (
                <div key={pillar} className="flex items-start gap-2.5 text-sm text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <CareersClient />
        </div>
      </section>
    </div>
  );
}
