"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOMEPAGE_INDUSTRIES, INDUSTRIES } from "@/data/industries";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function IndustriesSection() {
  const [selectedSlug, setSelectedSlug] = useState(HOMEPAGE_INDUSTRIES[0].slug);
  const active =
    INDUSTRIES.find((ind) => ind.slug === selectedSlug) ?? HOMEPAGE_INDUSTRIES[0];

  return (
    <section className="bg-black text-white py-20 lg:py-28 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <Reveal>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold">
              Global Sector Expertise
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Industries We Serve
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-neutral-300 transition-colors"
            >
              <span>View All 8 Industries (incl. Metals &amp; Mining)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {HOMEPAGE_INDUSTRIES.map((ind, idx) => {
              const isSelected = ind.slug === active.slug;
              return (
                <button
                  key={ind.slug}
                  type="button"
                  onClick={() => setSelectedSlug(ind.slug)}
                  className={`group p-4 rounded-xl border text-left transition-all flex items-center justify-between gap-4 ${
                    isSelected
                      ? "bg-white text-black border-white shadow-lg"
                      : "bg-[#0a0a0a] text-white border-white/15 hover:border-white/40"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`text-xs font-mono ${
                        isSelected ? "text-neutral-600" : "text-neutral-500"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="font-bold text-sm sm:text-base">{ind.title}</div>
                      <p
                        className={`text-xs mt-0.5 line-clamp-1 ${
                          isSelected ? "text-neutral-700" : "text-neutral-400"
                        }`}
                      >
                        {ind.summary}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected
                        ? "text-black translate-x-0.5"
                        : "text-neutral-500 group-hover:translate-x-0.5"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Active Industry Card */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-white/15 bg-[#0a0a0a] text-white flex flex-col justify-between shadow-xl">
            <div className="relative h-64 sm:h-80 w-full">
              <Image
                src={active.heroImage}
                alt={active.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {active.standardsBadges.map((badge) => (
                    <span
                      key={badge}
                      className="px-2.5 py-0.5 rounded bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-mono text-white"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  {active.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                {active.summary}
              </p>

              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3">
                  Key Capabilities &amp; Equipment
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {active.expertiseItems.slice(0, 4).map((item) => (
                    <div
                      key={item.title}
                      className="p-2.5 rounded-lg bg-black border border-white/15 text-xs font-medium text-neutral-200"
                    >
                      {item.title}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-white/10">
                <Link
                  href={`/industries/${active.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-sm font-semibold transition-colors"
                >
                  <span>Explore More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/industries/metals-mining"
                  className="text-xs font-medium text-neutral-400 hover:text-white transition-colors"
                >
                  Also serving Metals &amp; Mining →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
