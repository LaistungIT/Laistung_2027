"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY_INTRO } from "@/data/site";
import { MaskImageReveal, Reveal } from "@/components/motion/MotionPrimitives";

export function CompanyIntroSection() {
  const [activeStage, setActiveStage] = useState(0);
  const current = COMPANY_INTRO.lifecycleStages[activeStage];

  return (
    <section
      id="company-intro"
      className="relative bg-black text-white py-20 lg:py-28 border-t border-white/10 blueprint-grid-dark overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Original Company Copy */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-mono font-semibold uppercase tracking-widest">
                {COMPANY_INTRO.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-tight text-white">
                {COMPANY_INTRO.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
                {COMPANY_INTRO.paragraphs[0]}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="text-base text-neutral-400 leading-relaxed">
                {COMPANY_INTRO.paragraphs[1]}
              </p>
            </Reveal>

            <Reveal delay={0.24} className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm bg-white text-black hover:bg-neutral-200 transition-colors"
              >
                <span>About Laistung</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm text-white bg-black border border-white/25 hover:bg-white/10 transition-colors"
              >
                <span>Request Turnkey Consultation</span>
              </Link>
            </Reveal>
          </div>

          {/* Right Visual + Interactive 8-Stage Lifecycle */}
          <div className="lg:col-span-6 space-y-6">
            <MaskImageReveal className="rounded-2xl border border-white/15 bg-[#0a0a0a]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/img/images/automation.jpg"
                  alt="Laistung Industrial Automation & System Integration Engineering"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-300">
                      Turnkey Execution
                    </p>
                    <p className="text-base sm:text-lg font-bold">
                      Design Concept to Commissioning &amp; Lifecycle Support
                    </p>
                  </div>
                </div>
              </div>
            </MaskImageReveal>

            {/* Interactive 8-Stage Engineering Pipeline */}
            <Reveal delay={0.15}>
              <div className="bg-[#0a0a0a] rounded-2xl border border-white/15 p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-mono uppercase tracking-wider text-neutral-400 font-semibold">
                    End-to-End Turnkey Lifecycle
                  </h3>
                  <span className="text-xs font-mono text-white font-semibold">
                    Stage {current.step} / 08
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
                  {COMPANY_INTRO.lifecycleStages.map((stage, idx) => {
                    const active = idx === activeStage;
                    return (
                      <button
                        key={stage.step}
                        type="button"
                        onClick={() => setActiveStage(idx)}
                        className={`px-3 py-2.5 rounded-lg text-left border transition-all ${
                          active
                            ? "bg-white text-black border-white"
                            : "bg-black text-neutral-300 border-white/15 hover:border-white/40"
                        }`}
                      >
                        <div className="text-[10px] font-mono opacity-70">{stage.step}</div>
                        <div className="text-xs font-semibold leading-snug mt-0.5">
                          {stage.title}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 rounded-xl bg-black border border-white/15 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-white shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {current.step}. {current.title}
                    </h4>
                    <p className="text-sm text-neutral-400 mt-1">{current.detail}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
