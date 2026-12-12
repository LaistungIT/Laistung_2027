import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SITE_META } from "@/data/site";

export const metadata: Metadata = {
  title: "Industries | Our Diverse Industry Solutions",
  description:
    "At Laistung, we specialize in industries like Pharma & Life Science, Food & Beverages, Oil & Gas, Automotive, Robotics, Material Handling, Power & Energy, and Metals & Mining.",
  alternates: { canonical: `${SITE_META.url}/industries` },
};

export default function IndustriesPage() {
  return (
    <div className="bg-black text-white pt-24 lg:pt-28">
      {/* Hero */}
      <section className="relative py-16 lg:py-24 border-b border-white/10 blueprint-grid-dark">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <Reveal>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Sector Specialization
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Our Industries
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-3xl leading-relaxed">
              Delivering turnkey industrial automation, custom machine building, process
              engineering, and regulatory validation across eight mission-critical global
              sectors.
            </p>
          </Reveal>
        </div>
      </section>

      {/* All 8 Industries Grid */}
      <section className="py-16 lg:py-24 bg-black text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {INDUSTRIES.map((ind, idx) => (
            <Reveal key={ind.slug} delay={idx * 0.05}>
              <Link
                href={`/industries/${ind.slug}`}
                className="group h-full flex flex-col rounded-2xl overflow-hidden bg-[#0a0a0a] border border-white/15 hover:border-white shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative h-64 w-full overflow-hidden bg-[#0a0a0a]">
                  <Image
                    src={ind.heroImage}
                    alt={ind.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <div className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ind.icon}
                      alt=""
                      className="w-5 h-5 object-contain brightness-0 invert"
                    />
                  </div>
                  <div className="absolute bottom-4 left-5 right-5">
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {ind.standardsBadges.map((b) => (
                        <span
                          key={b}
                          className="px-2 py-0.5 rounded bg-white/15 backdrop-blur-md text-[10px] font-mono text-white"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-2xl font-bold text-white">{ind.title}</h2>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <p className="text-sm sm:text-base text-neutral-300 font-medium">
                      {ind.summary}
                    </p>
                    <p className="text-sm text-neutral-400 line-clamp-3 leading-relaxed">
                      {ind.hereWeDoBody}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2">
                    {ind.expertiseItems.slice(0, 4).map((item) => (
                      <div
                        key={item.title}
                        className="px-3 py-2 rounded-lg bg-black border border-white/15 text-xs font-medium text-neutral-300 truncate"
                      >
                        {item.title}
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white group-hover:text-white">
                    <span>Explore {ind.shortTitle} Solutions</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
