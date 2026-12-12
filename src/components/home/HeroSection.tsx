"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowDown, ArrowRight, Layers, RotateCw, Sparkles } from "lucide-react";
import { HERO_CONTENT } from "@/data/site";
import type { PlantFocusView } from "@/components/three/HeroAutomationScene";

const HeroAutomationScene = dynamic(
  () => import("@/components/three/HeroAutomationScene"),
  { ssr: false }
);

const PLANT_VIEWS: { id: PlantFocusView; label: string }[] = [
  { id: "overview", label: "Full Automation Line" },
  { id: "gas-line", label: "Gas & Process Line" },
  { id: "scada-display", label: "SCADA Display & PLC" },
  { id: "robot-cell", label: "Robot Cell & Conveyor" },
];

export function HeroSection() {
  const [view, setView] = useState<PlantFocusView>("overview");

  return (
    <section className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-black pt-24 lg:pt-28 pb-10 border-b border-white/10">
      {/* Crisp Pure Black Architectural Grid Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-black blueprint-grid-dark opacity-70 pointer-events-none"
      />

      {/* Main Static Content Grid (No Hero Entrance/Scroll Animation) */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 w-full my-auto py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-full border border-white/20 bg-white/[0.04]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/logo/logo.svg"
                alt="Laistung"
                className="h-3.5 w-auto object-contain"
              />
              <span className="h-3.5 w-[1px] bg-white/25" />
              <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-300">
                Turnkey Automation • Industry 4.0
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-white">
              Redefining Efficiency Through{" "}
              <span className="text-neutral-400">
                Advanced Industrial Automation.
              </span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-neutral-300 max-w-2xl leading-relaxed">
              {HERO_CONTENT.supportingText}
            </p>

            {/* Dual Monochrome CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/services"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg font-semibold text-sm sm:text-base bg-white text-black hover:bg-neutral-200 transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>Explore Our Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg font-semibold text-sm sm:text-base text-white bg-black hover:bg-white/10 border border-white/30 transition-colors"
              >
                <Layers className="w-4 h-4 text-neutral-300" />
                <span>View Our Projects</span>
              </Link>
            </div>

            {/* Original 4 Hero Pillars */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {HERO_CONTENT.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="p-3 rounded-xl bg-white/[0.03] border border-white/15"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={pillar.icon}
                        alt={pillar.label}
                        className="w-4 h-4 object-contain brightness-0 invert"
                      />
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white leading-tight">
                      {pillar.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 3D Gas Automation Line + SCADA Display + Robot Cell */}
          <div className="lg:col-span-6 relative flex flex-col rounded-2xl border border-white/15 bg-[#060606] overflow-hidden">
            <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-400">
              <span className="text-white uppercase tracking-wider">
                3D Gas Line • SCADA Display • Robot Cell
              </span>
              <span className="inline-flex items-center gap-1.5">
                <RotateCw className="w-3 h-3" />
                Drag to Orbit 360°
              </span>
            </div>

            <div className="h-[340px] sm:h-[420px] lg:h-[460px] w-full">
              <HeroAutomationScene view={view} />
            </div>

            {/* Subsystem Camera Focus Controls */}
            <div className="px-4 py-3 border-t border-white/10 bg-black flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                Inspect Zone:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {PLANT_VIEWS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setView(item.id)}
                    className={`px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                      view === item.id
                        ? "bg-white text-black font-semibold"
                        : "bg-white/5 text-neutral-300 border border-white/15 hover:bg-white/15"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 w-full flex items-center justify-between text-xs text-neutral-400">
        <span className="font-mono uppercase tracking-widest hidden sm:inline">
          100+ Projects • 4+ Countries • 15+ Years Experience
        </span>
        <a
          href="#company-intro"
          className="mx-auto sm:mx-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/10 text-white transition-colors"
        >
          <span>Explore Capabilities</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
}
