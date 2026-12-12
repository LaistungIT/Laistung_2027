import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, GraduationCap, Info } from "lucide-react";
import { EXPERIENCE_CENTER, LAISTUNG_ACADEMY } from "@/data/experienceCenter";
import { SITE_META } from "@/data/site";
import { ExperienceCenterClient } from "@/components/experience/ExperienceCenterClient";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Laistung Experience Center × National University",
  description:
    "Laistung Experience Center at National University — Bridging Industrial Technology, Engineering Education and Real-World Innovation across PLC, SCADA, Robotics, and Industry 4.0.",
  alternates: { canonical: `${SITE_META.url}/experience-center` },
};

export default function ExperienceCenterPage() {
  return (
    <div className="bg-black text-white">
      {/* Hero */}
      <section className="relative min-h-[68vh] flex items-end pt-28 pb-16 overflow-hidden border-b border-white/10">
        <Image
          src={EXPERIENCE_CENTER.heroImage}
          alt="Conceptual architectural render of Laistung Experience Center at National University"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/45" />
        <div className="absolute inset-0 blueprint-grid-dark opacity-50" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10 w-full space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/25 text-xs font-mono uppercase tracking-widest text-neutral-300">
              <GraduationCap className="w-4 h-4" />
              <span>Laistung × {EXPERIENCE_CENTER.partnerName}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/25 text-[11px] font-mono text-neutral-200">
              <Info className="w-3.5 h-3.5" />
              Conceptual Render Visual — Official Facility Photography Pending
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl">
            {EXPERIENCE_CENTER.title}
          </h1>
          <p className="text-lg sm:text-2xl text-neutral-200 max-w-3xl leading-relaxed">
            {EXPERIENCE_CENTER.subheading}
          </p>
        </div>
      </section>

      {/* Sections 1, 2, 3: Intro, Collaboration, Vision & Objectives */}
      <section className="py-16 lg:py-24 bg-black text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <Reveal>
                <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                  01 • Introduction
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
                  {EXPERIENCE_CENTER.introduction.heading}
                </h2>
                {EXPERIENCE_CENTER.introduction.paragraphs.map((p) => (
                  <p key={p} className="mt-4 text-base text-neutral-300 leading-relaxed">
                    {p}
                  </p>
                ))}
              </Reveal>
            </div>

            <div className="lg:col-span-6 p-7 sm:p-9 rounded-2xl bg-[#0a0a0a] text-white border border-white/10 space-y-5">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
                02 • {EXPERIENCE_CENTER.collaboration.heading}
              </span>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                {EXPERIENCE_CENTER.collaboration.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {EXPERIENCE_CENTER.collaboration.pillars.map((pil) => (
                  <div
                    key={pil.title}
                    className="p-3.5 rounded-xl bg-white/5 border border-white/10"
                  >
                    <h3 className="text-xs font-bold text-white">{pil.title}</h3>
                    <p className="text-[11px] text-neutral-400 mt-1">{pil.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 03 • Vision & Objectives + Student/Industry Engagement (Sections 9-12) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 p-7 sm:p-8 rounded-2xl bg-[#0a0a0a] border border-white/15 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                03 • Vision &amp; Objectives
              </span>
              <p className="text-base font-semibold text-white leading-relaxed">
                {EXPERIENCE_CENTER.visionObjectives.vision}
              </p>
              <ul className="space-y-2.5 pt-2">
                {EXPERIENCE_CENTER.visionObjectives.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5 text-sm text-neutral-300">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EXPERIENCE_CENTER.studentIndustryEngagement.map((item, idx) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/15 space-y-2"
                >
                  <span className="text-[10px] font-mono text-neutral-300">
                    ENGAGEMENT 0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Lab Navigator, Gallery, Events, Enquiry Form */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-16">
          <ExperienceCenterClient />

          {/* Bridge to Laistung Academy */}
          <div className="p-8 rounded-2xl border border-white/15 bg-[#0a0a0a] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-300">
                Education Ecosystem
              </span>
              <h3 className="text-2xl font-bold text-white mt-1">
                {LAISTUNG_ACADEMY.title} &amp; Cognidel Academy
              </h3>
              <p className="text-sm text-neutral-300 mt-1 max-w-2xl">
                {LAISTUNG_ACADEMY.paragraphs[1]}
              </p>
            </div>
            <Link
              href="/laistung-academy"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-black text-sm font-semibold hover:bg-neutral-200 transition-colors"
            >
              <span>Visit Laistung Academy</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
