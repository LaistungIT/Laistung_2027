"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { COMPANY_STATS, JOURNEY_SECTION } from "@/data/site";
import { CLIENT_LOGOS, MAIN_BRAND_LOGOS } from "@/data/partners";
import { AnimatedCounter } from "@/components/motion/MotionPrimitives";

const SIDE_LABELS: Record<string, string> = {
  clients: "Satisfied Clients",
  employees: "Employees",
  countries: "Global Presence",
  industry4: "Industrial 4.0",
  projects: "Projects Delivered",
  experience: "Years of Presence",
};

const TIMELINE_MEDIA: Record<string, string> = {
  clients: "/img/home/news-commissioning.jpg",
  employees: "/img/home/careers-team.jpg",
  countries: "/img/home/global-projects.jpg",
  industry4: "/img/home/vision-robotics.jpg",
  projects: "/img/home/industries-overview.jpg",
  experience: "/img/home/turnkey-integration.jpg",
};

export function HomeJourneyTimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const lastActiveRef = useRef(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let rafId = 0;

    const updateTimeline = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;
      const viewportCenter = vh * 0.5;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (containerRef.current) {
        const cRect = containerRef.current.getBoundingClientRect();
        const rawProgress = (vh * 0.55 - cRect.top) / Math.max(cRect.height, 1);
        const progress = Math.max(0, Math.min(1, rawProgress));
        if (progressFillRef.current) {
          progressFillRef.current.style.transform = `scaleY(${progress.toFixed(4)})`;
        }
        if (ballRef.current) {
          ballRef.current.style.top = `${(progress * 100).toFixed(2)}%`;
        }
      }

      let closestIdx = 0;
      let closestDist = Infinity;
      const sharpZone = Math.max(vh * 0.14, 110);
      const blurRange = Math.max(vh * 0.28, 220);

      itemRefs.current.forEach((rowEl, idx) => {
        if (!rowEl) return;
        const rect = rowEl.getBoundingClientRect();
        const rowCenter = rect.top + rect.height / 2;
        const dist = Math.abs(rowCenter - viewportCenter);

        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }

        const btn = cardButtonRefs.current[idx];
        const label = labelRefs.current[idx];
        const focus = reducedMotion
          ? 1
          : Math.max(0, Math.min(1, 1 - Math.max(0, dist - sharpZone) / blurRange));

        if (btn) {
          if (reducedMotion) {
            btn.style.removeProperty("--card-blur");
            btn.style.removeProperty("--card-opacity");
            btn.style.removeProperty("--card-scale");
          } else {
            btn.style.setProperty("--card-blur", `${((1 - focus) * 7).toFixed(2)}px`);
            btn.style.setProperty("--card-opacity", (0.25 + focus * 0.75).toFixed(3));
            btn.style.setProperty("--card-scale", (0.92 + focus * 0.08).toFixed(4));
          }
        }

        if (label) {
          if (reducedMotion) {
            label.style.removeProperty("--label-blur");
            label.style.removeProperty("--label-opacity");
            label.style.removeProperty("--label-scale");
          } else {
            label.style.setProperty("--label-blur", `${((1 - focus) * 4.5).toFixed(2)}px`);
            label.style.setProperty("--label-opacity", (0.15 + focus * 0.85).toFixed(3));
            label.style.setProperty("--label-scale", (0.93 + focus * 0.07).toFixed(4));
          }
        }
      });

      if (closestIdx !== lastActiveRef.current) {
        lastActiveRef.current = closestIdx;
        setActiveIndex(closestIdx);
      }
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateTimeline);
    };

    updateTimeline();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && document.body) {
      ro = new ResizeObserver(scheduleUpdate);
      ro.observe(document.body);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      ro?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (modalIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalIndex(null);
      if (e.key === "ArrowRight")
        setModalIndex((i) => (i === null ? 0 : (i + 1) % COMPANY_STATS.length));
      if (e.key === "ArrowLeft")
        setModalIndex((i) =>
          i === null
            ? 0
            : (i - 1 + COMPANY_STATS.length) % COMPANY_STATS.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalIndex]);

  const activeModalStat =
    modalIndex !== null ? COMPANY_STATS[modalIndex] : null;

  return (
    <div className="bg-black text-white">
      {/* OUR JOURNEY SO FAR — SCROLL TIMELINE (REF: WWW.LAISTUNG.COM) */}
      <section
        ref={sectionRef}
        className="py-20 lg:py-28 border-t border-white/10 bg-[#050505]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Header matching original */}
          <div className="text-center space-y-2 mb-16">
            <p className="text-xs font-mono uppercase tracking-[0.26em] text-neutral-400">
              {JOURNEY_SECTION.subtitle}
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              {JOURNEY_SECTION.title}
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl mx-auto pt-2">
              Scroll through our milestones or click any milestone card for full details.
            </p>
          </div>

          {/* Alternating Center-Spine Scroll Timeline */}
          <div ref={containerRef} className="relative py-6">
            {/* Vertical Center Line + Scrubbed Progress Fill + Moving Scroll Ball */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-white/15"
            >
              <div
                ref={progressFillRef}
                className="w-full h-full bg-white origin-top"
              />
              <div
                ref={ballRef}
                style={{ top: "0%" }}
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.95)] border-2 border-black"
              />
            </div>

            <div className="space-y-14 md:space-y-24">
              {COMPANY_STATS.map((stat, idx) => {
                const isEven = idx % 2 === 1;
                const isActive = idx === activeIndex;
                const sideLabel = SIDE_LABELS[stat.id] ?? stat.tag;
                const mediaSrc = TIMELINE_MEDIA[stat.id] ?? stat.image;

                return (
                  <div
                    key={stat.id}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center"
                  >
                    {/* Timeline Card (Highlights in focus on screen, smoothly blurs when away) */}
                    <div
                      className={
                        isEven ? "md:order-2 md:pl-4" : "md:order-1 md:pr-4"
                      }
                    >
                      <button
                        ref={(el) => {
                          cardButtonRefs.current[idx] = el;
                        }}
                        type="button"
                        onClick={() => setModalIndex(idx)}
                        className={`scroll-focus-card group w-full text-left rounded-2xl overflow-hidden border bg-black transition-[border-color,box-shadow,filter,opacity,transform] duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-white ${
                          isActive
                            ? "border-white shadow-[0_0_45px_rgba(255,255,255,0.2)]"
                            : "border-white/15 hover:border-white/60"
                        }`}
                      >
                        <div className="relative h-48 sm:h-56 w-full overflow-hidden">
                          <Image
                            src={mediaSrc}
                            alt={stat.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 500px"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                          <span className="absolute top-3 right-3 p-2 rounded-full bg-black/75 border border-white/25 text-white opacity-80 group-hover:opacity-100 group-hover:bg-white group-hover:text-black transition-all">
                            <Expand className="w-3.5 h-3.5" />
                          </span>
                        </div>

                        <div className="p-6 flex items-end justify-between gap-4">
                          <div>
                            <div className="text-4xl sm:text-5xl font-extrabold font-display text-white">
                              <AnimatedCounter
                                target={stat.numericTarget}
                                suffix={stat.suffix}
                                fallbackText={stat.value}
                              />
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-neutral-200 mt-1">
                              {stat.title}
                            </h3>
                          </div>
                          <span className="shrink-0 text-xs font-mono uppercase tracking-wider text-neutral-400 group-hover:text-white inline-flex items-center gap-1">
                            Details <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </button>
                    </div>

                    {/* Opposite Side Large Active Label (matching .timeline-item:before) */}
                    <div
                      ref={(el) => {
                        labelRefs.current[idx] = el;
                      }}
                      className={`scroll-focus-label hidden md:flex items-center transition-[filter,opacity,transform] duration-200 ease-out ${
                        isEven
                          ? "md:order-1 justify-end text-right pr-6"
                          : "md:order-2 justify-start text-left pl-6"
                      }`}
                    >
                      <div
                        className={`py-2 ${
                          isEven
                            ? "border-r-4 border-white pr-5"
                            : "border-l-4 border-white pl-5"
                        }`}
                      >
                        <div className="text-xs font-mono uppercase tracking-widest text-neutral-500">
                          0{idx + 1} / MILESTONE
                        </div>
                        <div className="text-2xl lg:text-3xl font-bold tracking-wide text-white mt-1">
                          {sideLabel}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Original "Are you already convinced of [Laistung] -> Get Started" */}
          <div className="mt-20 pt-10 border-t border-white/10 text-center space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              {JOURNEY_SECTION.ctaPrompt}
            </h2>
            <div className="flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/logo/logo.svg"
                alt="Laistung"
                className="h-7 w-auto object-contain"
              />
            </div>
            <div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-sm font-semibold transition-colors"
              >
                <span>{JOURNEY_SECTION.ctaButton}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VALUED PARTNERS STRIP */}
      <section className="py-16 bg-black border-t border-white/10 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              Trusted Globally
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
              Our Valued Partners
            </h2>
          </div>
          <Link
            href="/clients"
            className="text-xs sm:text-sm font-semibold text-white hover:text-neutral-300 inline-flex items-center gap-1.5"
          >
            <span>View All Clients &amp; Brands</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="relative w-full overflow-hidden py-2">
          <div className="animate-marquee flex items-center gap-6 sm:gap-10">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, i) => (
              <div
                key={`${logo.id}-${i}`}
                className="shrink-0 w-36 sm:w-44 h-16 px-4 py-2.5 rounded-xl bg-white border border-white/20 flex items-center justify-center"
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

        <div className="relative w-full overflow-hidden py-2 mt-2">
          <div className="animate-marquee-reverse flex items-center gap-6 sm:gap-10">
            {[...MAIN_BRAND_LOGOS, ...MAIN_BRAND_LOGOS].map((logo, i) => (
              <div
                key={`${logo.id}-${i}`}
                className="shrink-0 w-32 sm:w-40 h-14 px-4 py-2 rounded-xl bg-white border border-white/20 flex items-center justify-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-9 max-w-full w-auto h-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Milestone Detail Modal */}
      <AnimatePresence>
        {activeModalStat && modalIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setModalIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl border border-white/20 bg-[#0a0a0a] text-white overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalIndex(null)}
                aria-label="Close milestone modal"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/80 border border-white/20 text-white hover:bg-white hover:text-black transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-56 sm:h-64 w-full">
                <Image
                  src={TIMELINE_MEDIA[activeModalStat.id] ?? activeModalStat.image}
                  alt={activeModalStat.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/40 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex items-baseline gap-3">
                  <span className="text-4xl sm:text-5xl font-extrabold font-display text-white">
                    {activeModalStat.value}
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-white text-black text-xs font-mono font-semibold">
                    {activeModalStat.tag}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <h3 className="text-2xl font-bold text-white">
                  {activeModalStat.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                  {activeModalStat.description}
                </p>

                <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setModalIndex(
                          (modalIndex - 1 + COMPANY_STATS.length) %
                            COMPANY_STATS.length
                        )
                      }
                      className="p-2 rounded-lg border border-white/20 hover:bg-white/10 text-white"
                      aria-label="Previous milestone"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-mono text-neutral-400">
                      {modalIndex + 1} / {COMPANY_STATS.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setModalIndex((modalIndex + 1) % COMPANY_STATS.length)
                      }
                      className="p-2 rounded-lg border border-white/20 hover:bg-white/10 text-white"
                      aria-label="Next milestone"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-xs font-semibold transition-colors"
                  >
                    <span>Explore Full Company Journey</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
