"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap, Info, MapPin } from "lucide-react";
import { EXPERIENCE_CENTER } from "@/data/experienceCenter";
import { PROJECTS } from "@/data/projects";
import { MaskImageReveal, Reveal } from "@/components/motion/MotionPrimitives";

export function ExperienceAndProjectsSection() {
  const [activeZone, setActiveZone] = useState(0);
  const currentZone = EXPERIENCE_CENTER.labZones[activeZone];
  const featuredProjects = PROJECTS.slice(0, 6);

  return (
    <div className="bg-black text-white">
      {/* LAISTUNG EXPERIENCE CENTER — NATIONAL UNIVERSITY */}
      <section className="py-20 lg:py-28 border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid-dark opacity-50 pointer-events-none" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-mono uppercase tracking-widest text-white">
                <GraduationCap className="w-4 h-4" />
                <span>Laistung × {EXPERIENCE_CENTER.partnerName}</span>
              </div>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                {EXPERIENCE_CENTER.title}
              </h2>
              <p className="mt-3 text-lg sm:text-xl text-neutral-300 max-w-2xl">
                {EXPERIENCE_CENTER.subheading}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <Link
                href="/experience-center"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-sm font-semibold transition-all"
              >
                <span>Explore Experience Center</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7">
              <MaskImageReveal className="rounded-2xl border border-white/15 bg-[#0a0a0a] h-full flex flex-col">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={EXPERIENCE_CENTER.heroImage}
                    alt="Conceptual architectural render of Laistung Experience Center at National University"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
                  <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded bg-black/85 border border-white/25 text-[10px] font-mono uppercase tracking-wider text-neutral-200 inline-flex items-center gap-1.5">
                      <Info className="w-3 h-3" />
                      Illustrative Conceptual Render — Official National University Photos Pending
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono text-neutral-300">
                        INDUSTRY-ACADEMIA INNOVATION HUB
                      </p>
                      <p className="text-base sm:text-lg font-bold text-white">
                        Automation, Robotics, PLC/SCADA &amp; Industry 4.0 Demonstrations
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-3 text-sm text-neutral-300 leading-relaxed">
                  <p>{EXPERIENCE_CENTER.introduction.paragraphs[0]}</p>
                  <p className="text-neutral-400">
                    {EXPERIENCE_CENTER.introduction.paragraphs[1]}
                  </p>
                </div>
              </MaskImageReveal>
            </div>

            {/* Interactive 4-Zone Facility Showcase */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4 bg-[#0a0a0a] rounded-2xl border border-white/15 p-6">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-4">
                  Interactive Facility Zones
                </h3>
                <div className="grid grid-cols-2 gap-2.5 mb-5">
                  {EXPERIENCE_CENTER.labZones.map((zone, idx) => {
                    const active = idx === activeZone;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setActiveZone(idx)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          active
                            ? "bg-white text-black border-white"
                            : "bg-black border-white/15 text-neutral-300 hover:border-white/40"
                        }`}
                      >
                        <div className="text-[10px] font-mono opacity-70">{zone.code}</div>
                        <div className="text-xs font-bold mt-0.5 line-clamp-2">
                          {zone.title}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="p-5 rounded-xl bg-black border border-white/15 space-y-3">
                  <div className="text-xs font-mono text-neutral-400">
                    {currentZone.subtitle}
                  </div>
                  <h4 className="text-lg font-bold text-white">
                    {currentZone.title}
                  </h4>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {currentZone.description}
                  </p>
                  <ul className="space-y-1.5 pt-2">
                    {currentZone.equipmentHighlights.map((eq) => (
                      <li
                        key={eq}
                        className="text-xs text-neutral-400 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        <span>{eq}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-neutral-400">Workshops &amp; Student Engagement</span>
                <Link
                  href="/experience-center#enquiry"
                  className="font-semibold text-white hover:text-neutral-300"
                >
                  Schedule Facility Visit →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SHOWCASE */}
      <section className="py-20 lg:py-28 bg-[#050505] text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <Reveal>
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold">
                Proven Global Delivery
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Featured Engineering Projects
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-black hover:bg-neutral-200 text-sm font-semibold transition-colors"
              >
                <span>Explore Full Projects Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.06}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group h-full flex flex-col rounded-2xl overflow-hidden bg-black border border-white/15 hover:border-white transition-all"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-[#0a0a0a]">
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider ${
                          project.isAuthenticPhotography
                            ? "bg-white text-black font-semibold"
                            : "bg-black/80 text-neutral-200 border border-white/30"
                        }`}
                      >
                        {project.isAuthenticPhotography
                          ? "Authentic Site Reference"
                          : "Structured Template"}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 flex items-center gap-1.5 text-xs text-neutral-200">
                      <MapPin className="w-3.5 h-3.5 text-white" />
                      <span>{project.location}</span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider">
                        {project.categories[0]}
                      </div>
                      <h3 className="text-lg font-bold text-white mt-1 group-hover:text-neutral-200 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-neutral-400 mt-2 line-clamp-3 leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white">
                      <span>View Project Details</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
