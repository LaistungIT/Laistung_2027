"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  Expand,
  GraduationCap,
  Layers,
  Newspaper,
  Sparkles,
  X,
} from "lucide-react";
import {
  COMPANY_INTRO,
  OFFICE_LOCATIONS,
  VISION_MISSION,
  WHY_CHOOSE_US,
} from "@/data/site";
import { INDUSTRIES } from "@/data/industries";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { EXPERIENCE_CENTER } from "@/data/experienceCenter";
import { NEWS_ARTICLES } from "@/data/news";
import { CAREERS_DATA } from "@/data/careers";

interface HomeTopic {
  id: string;
  code: string;
  title: string;
  intro: string;
  image: string;
  href: string;
  ctaLabel: string;
  modalSubtitle: string;
  modalSummary: string;
  bullets: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const HOME_TOPICS: HomeTopic[] = [
  {
    id: "what-is-laistung",
    code: "01",
    title: "Turnkey System Integration",
    intro:
      "End-to-end engineering from conceptual design and custom machine building to commissioning and lifecycle support.",
    image: "/img/home/turnkey-integration.jpg",
    href: "/about",
    ctaLabel: "Explore About Us",
    modalSubtitle: "Creating an Impact — System Integration & Custom Machine Building",
    modalSummary: COMPANY_INTRO.paragraphs[0],
    bullets: COMPANY_INTRO.lifecycleStages.map(
      (s) => `${s.step}. ${s.title} — ${s.detail}`
    ),
    icon: Building2,
  },
  {
    id: "industries",
    code: "02",
    title: "Industries We Serve",
    intro:
      "Tailored automation across Pharma, Food & Beverage, Oil & Gas, Automotive, Robotics, Logistics, Energy & Mining.",
    image: "/img/home/industries-overview.jpg",
    href: "/industries",
    ctaLabel: "View All 8 Industries",
    modalSubtitle: "Global Industrial Sector Expertise",
    modalSummary:
      "Laistung delivers regulatory-compliant automation and engineering systems tailored to eight core industrial verticals.",
    bullets: INDUSTRIES.map((i) => `${i.title} — ${i.summary}`),
    icon: Compass,
  },
  {
    id: "services",
    code: "03",
    title: "Solutions & Services",
    intro:
      "Design Engineering, Industrial Automation, Qualification & Validation, Digitalization, System Engineering & Training.",
    image: "/img/home/automation-services.jpg",
    href: "/services",
    ctaLabel: "Explore All Services",
    modalSubtitle: "Multidisciplinary Engineering Capabilities",
    modalSummary:
      "Platform-independent engineering across Siemens, Allen-Bradley, SCADA, DCS, GAMP validation, and Industry 4.0 digitalization.",
    bullets: SERVICES.map((s) => `${s.title} — ${s.shortDescription}`),
    icon: Cpu,
  },
  {
    id: "projects",
    code: "04",
    title: "Global Engineering Projects",
    intro:
      "Proven delivery across Ain Dubai, Muscat & Salalah International Airports, and enterprise digital platforms.",
    image: "/img/home/global-projects.jpg",
    href: "/projects",
    ctaLabel: "View Projects Portfolio",
    modalSubtitle: "Real-World Industrial & Infrastructure Delivery",
    modalSummary:
      "Explore published automation case studies and structured digital transformation engagements delivered worldwide.",
    bullets: PROJECTS.slice(0, 6).map(
      (p) => `${p.title} (${p.location}) — ${p.shortDescription}`
    ),
    icon: Layers,
  },
  {
    id: "experience-center",
    code: "05",
    title: "Laistung Experience Center",
    intro:
      "Laistung × National University hub bridging industrial automation, robotics, PLC/SCADA, and engineering education.",
    image: "/img/home/experience-center.jpg",
    href: "/experience-center",
    ctaLabel: "Visit Experience Center",
    modalSubtitle: EXPERIENCE_CENTER.subheading,
    modalSummary: EXPERIENCE_CENTER.introduction.paragraphs[0],
    bullets: EXPERIENCE_CENTER.labZones.map(
      (z) => `${z.code}: ${z.title} — ${z.subtitle}`
    ),
    icon: GraduationCap,
  },
  {
    id: "vision-values",
    code: "06",
    title: "Vision, Mission & Why Laistung",
    intro:
      "Guided by Expertise, Customization, Innovation, Reliability, and Support for sustainable industrial growth.",
    image: "/img/home/vision-robotics.jpg",
    href: "/about",
    ctaLabel: "Read Our Principles",
    modalSubtitle: VISION_MISSION.heading,
    modalSummary: `${VISION_MISSION.vision.statement} ${VISION_MISSION.mission.statement}`,
    bullets: WHY_CHOOSE_US.map((w) => `${w.title} — ${w.description}`),
    icon: Sparkles,
  },
  {
    id: "news",
    code: "07",
    title: "Recent News & Events",
    intro:
      "Latest project updates from Ain Dubai, Muscat Airport Fuel & Lighting upgrades, and Salalah Airport commissioning.",
    image: "/img/home/news-commissioning.jpg",
    href: "/news",
    ctaLabel: "Read News & Insights",
    modalSubtitle: "Community Updates & Project Milestones",
    modalSummary:
      "Stay updated with the latest happenings, field achievements, and milestones across Laistung's global teams.",
    bullets: NEWS_ARTICLES.map((n) => `${n.title} (${n.location})`),
    icon: Newspaper,
  },
  {
    id: "careers-global",
    code: "08",
    title: "Careers & Global Offices",
    intro:
      "45+ specialists operating across the United Kingdom, UAE, Oman, and India—join the Laistung engineering family.",
    image: "/img/home/careers-team.jpg",
    href: "/careers",
    ctaLabel: "Explore Careers",
    modalSubtitle: "Global Footprint & Engineering Opportunities",
    modalSummary: `${CAREERS_DATA.joinHeading} Connect with our teams in the UK, UAE, Oman, and India.`,
    bullets: [
      ...OFFICE_LOCATIONS.map((o) => `${o.entity} — ${o.city} (${o.phone})`),
      ...CAREERS_DATA.openPositions.slice(0, 3).map(
        (role) => `Open Role: ${role.title} (${role.location})`
      ),
    ],
    icon: Briefcase,
  },
];

export function HomeShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [focusedMask, setFocusedMask] = useState<string>("0,1,2,3");
  const lastMaskRef = useRef<string>("0,1,2,3");
  const [selectedTopic, setSelectedTopic] = useState<HomeTopic | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let rafId = 0;

    const updateCardFocus = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;
      const viewportCenter = vh * 0.5;
      const sharpRadius = Math.max(vh * 0.22, 160);
      const blurBand = Math.max(vh * 0.26, 190);
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const activeIndices: number[] = [];

      cardButtonRefs.current.forEach((btn, idx) => {
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const dist = Math.abs(cardCenter - viewportCenter);
        const focus = reducedMotion
          ? 1
          : Math.max(0, Math.min(1, 1 - Math.max(0, dist - sharpRadius) / blurBand));

        if (focus >= 0.55) {
          activeIndices.push(idx);
        }

        if (reducedMotion) {
          btn.style.filter = "";
          btn.style.opacity = "";
          btn.style.transform = "";
          return;
        }

        const blurPx = ((1 - focus) * 6).toFixed(2);
        const opacity = (0.28 + focus * 0.72).toFixed(3);
        const scale = (0.94 + focus * 0.06).toFixed(4);

        btn.style.setProperty("--card-blur", `${blurPx}px`);
        btn.style.setProperty("--card-opacity", opacity);
        btn.style.setProperty("--card-scale", scale);
      });

      const nextMask = activeIndices.join(",");
      if (nextMask !== lastMaskRef.current) {
        lastMaskRef.current = nextMask;
        setFocusedMask(nextMask);
      }
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateCardFocus);
    };

    updateCardFocus();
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
    if (!selectedTopic) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedTopic(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedTopic]);

  return (
    <section
      ref={sectionRef}
      id="company-intro"
      className="bg-black text-white py-20 lg:py-28 border-t border-white/10 blueprint-grid-dark"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-14">
        {/* Clean "What is Laistung" Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="showcase-intro-el lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono uppercase tracking-widest text-neutral-200">
              What is Laistung
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              {COMPANY_INTRO.heading}
            </h2>
          </div>
          <div className="showcase-intro-el lg:col-span-5">
            <p className="text-base text-neutral-300 leading-relaxed">
              {COMPANY_INTRO.paragraphs[2]} Select any topic card below to open an
              interactive overview or jump straight to its full section.
            </p>
          </div>
        </div>

        {/* Concise Topic Cards with Full-Colour Images (Highlights on screen window, blurs when away) */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {HOME_TOPICS.map((topic, idx) => {
            const IconComp = topic.icon;
            const focusedSet = focusedMask.split(",");
            const isFocused = focusedSet.includes(String(idx));

            return (
              <button
                key={topic.id}
                ref={(el) => {
                  cardButtonRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`scroll-focus-card group w-full h-full text-left rounded-2xl overflow-hidden border bg-[#0a0a0a] hover:bg-[#111111] flex flex-col justify-between transition-[border-color,box-shadow,filter,opacity,transform] duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-white ${
                  isFocused
                    ? "border-white/75 shadow-[0_0_36px_rgba(255,255,255,0.16)] hover:border-white"
                    : "border-white/15 hover:border-white/70"
                }`}
              >
                <div>
                  <div className="relative h-40 sm:h-44 w-full overflow-hidden border-b border-white/10">
                    <Image
                      src={topic.image}
                      alt={topic.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/30 to-transparent" />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="w-9 h-9 rounded-lg bg-black/75 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors">
                        <IconComp className="w-4 h-4" />
                      </span>
                      <span className="px-2 py-0.5 rounded bg-black/75 border border-white/20 text-[11px] font-mono text-white">
                        {topic.code}
                      </span>
                    </div>
                    <span className="absolute bottom-2.5 right-3 p-1.5 rounded-full bg-black/75 border border-white/25 text-white opacity-80 group-hover:opacity-100 group-hover:bg-white group-hover:text-black transition-all">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="p-5 pb-4">
                    <h3 className="text-lg font-bold text-white leading-snug">
                      {topic.title}
                    </h3>
                    <p className="text-sm text-neutral-400 mt-2 leading-relaxed line-clamp-3">
                      {topic.intro}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-white/10 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-neutral-300 group-hover:text-white">
                  <span>Open Overview</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Topic Detail Modal */}
      <AnimatePresence>
        {selectedTopic && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedTopic(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-white/20 bg-[#0a0a0a] text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedTopic(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/80 border border-white/20 text-white hover:bg-white hover:text-black transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-52 sm:h-64 w-full overflow-hidden border-b border-white/15">
                <Image
                  src={selectedTopic.image}
                  alt={selectedTopic.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/45 to-transparent" />
                <div className="absolute bottom-4 left-6 right-14">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-300">
                    TOPIC {selectedTopic.code}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                    {selectedTopic.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                    {selectedTopic.modalSubtitle}
                  </div>
                  <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                    {selectedTopic.modalSummary}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                    Key Topics &amp; Highlights
                  </div>
                  <ul className="space-y-2">
                    {selectedTopic.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm text-neutral-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedTopic(null)}
                    className="px-4 py-2.5 rounded-lg border border-white/20 text-xs font-semibold text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    Close
                  </button>
                  <Link
                    href={selectedTopic.href}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>{selectedTopic.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
