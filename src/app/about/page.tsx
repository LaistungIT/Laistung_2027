import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  COMPANY_INTRO,
  COMPANY_STATS,
  JOURNEY_SECTION,
  SITE_META,
  VISION_MISSION,
  WHY_CHOOSE_US,
} from "@/data/site";
import { CLIENT_LOGOS } from "@/data/partners";
import { AnimatedCounter, MaskImageReveal, Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Know more about Laistung Solutions. Explore our mission, values, system integration capabilities, custom machine building, and Industry 4.0 expertise.",
  alternates: { canonical: `${SITE_META.url}/about` },
};

export default function AboutPage() {
  return (
    <div className="bg-black text-white">
      {/* Hero */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-white/10 blueprint-grid-dark">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <Reveal>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Company Profile
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              About Laistung
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-neutral-300 max-w-3xl leading-relaxed">
              {COMPANY_INTRO.paragraphs[2]}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Creating an Impact (Original /about sections) */}
      <section className="py-16 lg:py-24 bg-black text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <Reveal>
                <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                  {COMPANY_INTRO.eyebrow}
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
                  Creating an Impact
                </h2>
                <p className="mt-4 text-base text-neutral-300 leading-relaxed">
                  {COMPANY_INTRO.paragraphs[0]}
                </p>
                <p className="mt-4 text-base text-neutral-400 leading-relaxed">
                  {COMPANY_INTRO.paragraphs[1]}
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-6">
              <MaskImageReveal className="rounded-2xl overflow-hidden border border-white/15 bg-[#0a0a0a] shadow-xl">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/img/about/abt1.png"
                    alt="Laistung System Integration and Machine Building"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </MaskImageReveal>
            </div>
          </div>

          {/* About Us — System Integration, Robotics & Industry 4.0 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 lg:order-2 space-y-5">
              <Reveal>
                <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                  Capabilities &amp; Partnerships
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
                  About us
                </h2>
                {COMPANY_INTRO.aboutExpertiseParagraphs.map((p) => (
                  <p key={p} className="mt-4 text-base text-neutral-300 leading-relaxed">
                    {p}
                  </p>
                ))}
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:order-1">
              <MaskImageReveal className="rounded-2xl overflow-hidden border border-white/15 bg-[#0a0a0a] shadow-xl">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/img/about/abt2.png"
                    alt="Laistung Industry 4.0 and SMART Factory Automation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </MaskImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 lg:py-24 bg-black border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            {VISION_MISSION.heading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[VISION_MISSION.vision, VISION_MISSION.mission].map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-2xl border border-white/12 bg-[#0a0a0a] space-y-3"
              >
                <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                <p className="text-base text-neutral-300 leading-relaxed">
                  {item.statement}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Journey Timeline + Father of Laistung + Statistics */}
      <section className="py-16 lg:py-24 bg-[#050505] border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-white">
                {JOURNEY_SECTION.subtitle}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
                {JOURNEY_SECTION.title}
              </h2>
              <p className="mt-2 text-xs text-neutral-400 max-w-2xl">
                {JOURNEY_SECTION.founderNote}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY_STATS.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl overflow-hidden border border-white/10 bg-black p-6 space-y-3"
              >
                <div className="text-4xl font-extrabold font-display text-white">
                  <AnimatedCounter
                    target={stat.numericTarget}
                    suffix={stat.suffix}
                    fallbackText={stat.value}
                  />
                </div>
                <div className="text-xs font-mono uppercase text-neutral-300">
                  {stat.tag}
                </div>
                <h3 className="text-lg font-bold text-white">{stat.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us & Partners */}
      <section className="py-16 lg:py-24 bg-[#050505] text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-14">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8">
              Why Choose Us?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/15 space-y-2.5"
                >
                  <CheckCircle2 className="w-5 h-5 text-white" />
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-white/15 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Our Valued Partners
              </h2>
              <Link
                href="/clients"
                className="text-sm font-semibold text-white inline-flex items-center gap-1"
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {CLIENT_LOGOS.map((logo) => (
                <div
                  key={logo.id}
                  className="h-20 p-3 rounded-xl bg-white border border-white/20 flex items-center justify-center"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="max-h-10 max-w-full w-auto h-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
