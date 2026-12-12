"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, Cpu, Headphones, ShieldCheck, Sliders, ArrowRight } from "lucide-react";
import {
  COMPANY_STATS,
  JOURNEY_SECTION,
  VISION_MISSION,
  WHY_CHOOSE_US,
} from "@/data/site";
import { AnimatedCounter, Reveal } from "@/components/motion/MotionPrimitives";

const ICON_MAP = {
  Award,
  Sliders,
  Cpu,
  ShieldCheck,
  Headphones,
};

export function WhyVisionStatsSection() {
  const [activeWhy, setActiveWhy] = useState(0);

  return (
    <div className="bg-black text-white">
      {/* VISION & MISSION */}
      <section className="py-20 lg:py-28 border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid-dark opacity-50 pointer-events-none" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
          <Reveal className="max-w-3xl mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              Corporate Purpose
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              {VISION_MISSION.heading}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[VISION_MISSION.vision, VISION_MISSION.mission].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.1}>
                <div className="h-full p-8 sm:p-10 rounded-2xl border border-white/15 bg-[#0a0a0a] hover:border-white/50 transition-all space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-white text-black flex items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.icon}
                        alt={item.title}
                        className="w-6 h-6 object-contain brightness-0"
                      />
                    </div>
                    <span className="text-xs font-mono text-neutral-500">
                      0{idx + 1} / GUIDING PRINCIPLE
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                  <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
                    {item.statement}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMPANY STATISTICS & OUR JOURNEY SO FAR */}
      <section className="py-20 lg:py-28 bg-[#050505] border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <Reveal>
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-neutral-400">
                {JOURNEY_SECTION.subtitle}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                {JOURNEY_SECTION.title}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-sm text-neutral-400 max-w-md">
                Verified milestones across global industrial automation, custom machine
                building, and critical infrastructure commissioning.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY_STATS.map((stat, idx) => (
              <Reveal key={stat.id} delay={idx * 0.06}>
                <div className="group h-full rounded-2xl overflow-hidden border border-white/15 bg-black hover:border-white/50 transition-all flex flex-col">
                  <div className="relative h-44 w-full overflow-hidden">
                    <Image
                      src={stat.image}
                      alt={stat.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                    <div className="absolute bottom-3 left-5 right-5 flex items-baseline justify-between">
                      <div className="text-4xl sm:text-5xl font-extrabold font-display text-white">
                        <AnimatedCounter
                          target={stat.numericTarget}
                          suffix={stat.suffix}
                          fallbackText={stat.value}
                        />
                      </div>
                      <span className="px-2.5 py-0.5 rounded bg-white text-black text-[11px] font-mono font-semibold">
                        {stat.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 space-y-2">
                    <h3 className="text-lg font-bold text-white">{stat.title}</h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      {stat.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Original "Are you already convinced of [Laistung] -> Get Started" Banner */}
          <Reveal delay={0.15} className="mt-14">
            <div className="p-8 sm:p-10 rounded-2xl border border-white/20 bg-[#0a0a0a] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <span className="text-xl sm:text-2xl font-bold text-white">
                  {JOURNEY_SECTION.ctaPrompt}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/img/logo/logo.svg"
                  alt="Laistung"
                  className="h-6 w-auto object-contain"
                />
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-sm font-semibold transition-all"
              >
                <span>{JOURNEY_SECTION.ctaButton}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY CHOOSE LAISTUNG? (5 PRINCIPLES) */}
      <section className="py-20 lg:py-28 bg-black text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold">
              Engineering Advantage
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Why Choose Us!
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {WHY_CHOOSE_US.map((item, idx) => {
              const IconComp = ICON_MAP[item.iconName];
              const isActive = idx === activeWhy;
              return (
                <button
                  key={item.title}
                  type="button"
                  onMouseEnter={() => setActiveWhy(idx)}
                  onClick={() => setActiveWhy(idx)}
                  className={`text-left p-6 rounded-2xl border transition-all flex flex-col justify-between gap-5 ${
                    isActive
                      ? "bg-white text-black border-white shadow-xl -translate-y-1"
                      : "bg-[#0a0a0a] text-white border-white/15 hover:border-white/45"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                        isActive
                          ? "bg-black text-white"
                          : "bg-white/10 text-white border border-white/15"
                      }`}
                    >
                      <IconComp className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-mono opacity-50">0{idx + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p
                      className={`text-sm mt-2 leading-relaxed ${
                        isActive ? "text-neutral-700" : "text-neutral-400"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
