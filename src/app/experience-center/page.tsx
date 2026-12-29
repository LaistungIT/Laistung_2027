import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  ExternalLink,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import {
  COGNIDEL_PARTNER,
  EXPERIENCE_CENTER,
  LAISTUNG_ACADEMY,
} from "@/data/experienceCenter";
import { SITE_META } from "@/data/site";
import { ExperienceCenterClient } from "@/components/experience/ExperienceCenterClient";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "NU–LAISTUNG Industry 4.0 Experience Centre × Cognidel Academy",
  description:
    "NU–LAISTUNG Industry 4.0 Experience Centre at National University of Science & Technology (Al Hail Campus, Muscat, Oman) in collaboration with Laistung Solutions LLC (Siemens Certified Integration Partner) and Cognidel Academy.",
  alternates: { canonical: `${SITE_META.url}/experience-center` },
};

export default function ExperienceCenterPage() {
  return (
    <div className="bg-black text-white">
      {/* Tri-Institutional Co-Branded Hero */}
      <section className="relative min-h-[76vh] flex items-end pt-28 pb-16 overflow-hidden border-b border-white/10">
        <Image
          src={EXPERIENCE_CENTER.heroImage}
          alt="Hands-on robotics and automation laboratory at the Experience Centre"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60" />
        <div className="absolute inset-0 blueprint-grid-dark opacity-50" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10 w-full space-y-8">
          {/* Co-Branded Trust Lockup: Laistung × National University Oman × Cognidel */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-black/80 backdrop-blur-md border border-white/15 w-fit">
            {/* Laistung Logo */}
            <div className="px-3 py-1.5 rounded-lg bg-white/[0.04] flex items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/logo/logo.svg"
                alt="Laistung Solutions"
                className="h-5 sm:h-6 w-auto object-contain"
              />
            </div>

            <span className="text-neutral-500 font-mono text-sm">×</span>

            {/* National University of Science & Technology (Oman) Logo */}
            <a
              href={EXPERIENCE_CENTER.nuWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-white flex items-center hover:opacity-90 transition-opacity"
              title="National University of Science & Technology, Oman"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={EXPERIENCE_CENTER.nuLogo}
                alt="National University of Science and Technology Oman"
                className="h-6 sm:h-7 w-auto object-contain"
              />
            </a>

            <span className="text-neutral-500 font-mono text-sm">×</span>

            {/* Cognidel Partner Company Logo linking to Cognidel site */}
            <a
              href={COGNIDEL_PARTNER.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-[#111111] border border-white/20 flex items-center gap-2 hover:border-white transition-colors"
              title="Visit Cognidel Academy — Industrial Automation Training Partner"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={COGNIDEL_PARTNER.logo}
                alt="Cognidel Academy"
                className="h-5 sm:h-6 w-auto object-contain"
              />
              <ExternalLink className="w-3 h-3 text-neutral-400" />
            </a>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-black text-xs font-mono font-semibold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                {EXPERIENCE_CENTER.campusLocation}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono text-neutral-200">
                <ShieldCheck className="w-3.5 h-3.5" />
                {EXPERIENCE_CENTER.siemensBadge}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl">
              {EXPERIENCE_CENTER.title}
            </h1>
            <p className="text-lg sm:text-2xl text-neutral-200 max-w-3xl leading-relaxed">
              {EXPERIENCE_CENTER.subheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#oman-programs"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-sm font-semibold transition-colors"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Explore Training Tracks &amp; Fees</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={EXPERIENCE_CENTER.brochurePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-black/70 border border-white/25 text-white hover:bg-white/10 text-sm font-semibold transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>NU–LAISTUNG Brochure (PDF)</span>
            </a>
            <Link
              href="/laistung-academy"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/20 text-neutral-200 hover:text-white hover:border-white text-sm font-semibold transition-colors"
            >
              <span>Laistung &amp; Cognidel Academy</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Sections 01 & 02: Oman Experience Centre Collaboration & Vision */}
      <section className="py-16 lg:py-24 bg-black text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <Reveal>
                <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                  01 • Oman Industry–Academia Hub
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

            <div className="lg:col-span-6 p-7 sm:p-9 rounded-2xl bg-[#0a0a0a] text-white border border-white/15 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                    02 • Strategic Collaboration
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">
                    {EXPERIENCE_CENTER.collaboration.heading}
                  </h3>
                </div>
                <a
                  href={EXPERIENCE_CENTER.nuWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white shrink-0 hover:opacity-90 transition-opacity"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={EXPERIENCE_CENTER.nuLogo}
                    alt="National University Oman"
                    className="h-6 w-auto object-contain"
                  />
                </a>
              </div>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                {EXPERIENCE_CENTER.collaboration.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {EXPERIENCE_CENTER.collaboration.pillars.map((pil) => (
                  <div
                    key={pil.title}
                    className="p-3.5 rounded-xl bg-black border border-white/10"
                  >
                    <h4 className="text-xs font-bold text-white">{pil.title}</h4>
                    <p className="text-[11px] text-neutral-400 mt-1">{pil.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 03 • Cognidel Partner Company Ecosystem (Logo Link + Diploma Programs) */}
          <div className="rounded-2xl border border-white/20 bg-[#0a0a0a] p-7 sm:p-10 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded bg-white text-black text-[11px] font-mono font-semibold uppercase">
                    03 • Training Partner Company
                  </span>
                  <span className="text-xs font-mono text-neutral-400">
                    {COGNIDEL_PARTNER.location}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Cognidel Academy × Laistung Training Ecosystem
                </h2>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                  {COGNIDEL_PARTNER.summary}
                </p>
              </div>

              {/* Clickable Cognidel Logo Card linking directly to Cognidel partner site */}
              <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4">
                <a
                  href={COGNIDEL_PARTNER.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-xl bg-black border border-white/25 hover:border-white transition-all flex items-center gap-4 group"
                  title="Visit Cognidel Academy (cognidel.com)"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={COGNIDEL_PARTNER.logo}
                    alt="Cognidel Academy"
                    className="h-9 sm:h-10 w-auto object-contain"
                  />
                  <ExternalLink className="w-4 h-4 text-neutral-400 group-hover:text-white shrink-0" />
                </a>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={COGNIDEL_PARTNER.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-black hover:bg-neutral-200 text-xs font-semibold transition-colors"
                  >
                    <span>Visit cognidel.com</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/laistung-academy"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-black border border-white/25 text-white hover:border-white text-xs font-semibold transition-colors"
                  >
                    <span>Laistung Academy Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Cognidel Key Highlights */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {COGNIDEL_PARTNER.stats.map((st) => (
                <div
                  key={st.value}
                  className="p-4 rounded-xl bg-black border border-white/10"
                >
                  <div className="text-xl sm:text-2xl font-extrabold font-display text-white">
                    {st.value}
                  </div>
                  <div className="text-xs text-neutral-400 mt-1">{st.label}</div>
                </div>
              ))}
            </div>

            {/* Cognidel Smart Factory Diploma & Certification Programs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {COGNIDEL_PARTNER.programs.map((prog) => (
                <div
                  key={prog.code}
                  className="p-5 rounded-xl bg-black border border-white/15 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-white text-black text-[11px] font-mono font-bold">
                        {prog.code}
                      </span>
                      <span className="text-xs font-mono text-neutral-400">
                        {prog.duration}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white leading-snug">
                      {prog.title}
                    </h3>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {prog.topics.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-neutral-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-white/10 space-y-1">
                    {prog.highlights.map((h) => (
                      <div
                        key={h}
                        className="flex items-center gap-1.5 text-[11px] text-neutral-300"
                      >
                        <Award className="w-3 h-3 text-white shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Cognidel Focused Add-On Modules */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 mr-2">
                Specialized Add-On Modules:
              </span>
              {COGNIDEL_PARTNER.addonModules.map((mod) => (
                <span
                  key={mod}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-xs text-neutral-200"
                >
                  {mod}
                </span>
              ))}
            </div>
          </div>

          {/* 04 • Vision & Objectives + Student/Industry Engagement */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 p-7 sm:p-8 rounded-2xl bg-[#0a0a0a] border border-white/15 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                04 • Vision &amp; Objectives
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
                  <span className="text-[10px] font-mono text-neutral-400">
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

      {/* Interactive Oman Curriculum Explorer, Lab Navigator, Gallery, Cohorts & Enquiry Form */}
      <section className="py-16 lg:py-24 border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-16">
          <ExperienceCenterClient />

          {/* Bridge to Laistung Academy */}
          <div className="p-8 rounded-2xl border border-white/15 bg-[#0a0a0a] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-300">
                Education &amp; Training Ecosystem
              </span>
              <h3 className="text-2xl font-bold text-white">
                {LAISTUNG_ACADEMY.title} &amp; Cognidel Academy
              </h3>
              <p className="text-sm text-neutral-300 max-w-2xl">
                {LAISTUNG_ACADEMY.paragraphs[1]}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={LAISTUNG_ACADEMY.cognidelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-black border border-white/25 text-white text-sm font-semibold hover:border-white transition-colors"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={LAISTUNG_ACADEMY.cognidelLogo}
                  alt="Cognidel"
                  className="h-4 w-auto object-contain"
                />
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/laistung-academy"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-black text-sm font-semibold hover:bg-neutral-200 transition-colors"
              >
                <span>Visit Laistung Academy</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
