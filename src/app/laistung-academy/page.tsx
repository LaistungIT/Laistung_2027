import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, ExternalLink, GraduationCap, MapPin } from "lucide-react";
import {
  COGNIDEL_PARTNER,
  EXPERIENCE_CENTER,
  LAISTUNG_ACADEMY,
} from "@/data/experienceCenter";
import { SITE_META } from "@/data/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Laistung Academy | Cognidel Academy Industrial Automation Training",
  description:
    "Welcome to Laistung Academy & Cognidel Academy — empowering engineers with Smart Factory Automation diplomas (PGDSFA, ADSFA, DSFA, CSFA) alongside the NU–LAISTUNG Industry 4.0 Experience Centre in Oman.",
  alternates: { canonical: `${SITE_META.url}/laistung-academy` },
};

export default function LaistungAcademyPage() {
  return (
    <div className="bg-black text-white pt-24 lg:pt-28">
      {/* Header */}
      <section className="py-16 lg:py-24 border-b border-white/10 blueprint-grid-dark">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-300">
              <GraduationCap className="w-4 h-4" />
              Training &amp; Education Subsidiary
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              {LAISTUNG_ACADEMY.title}
            </h1>
            <p className="mt-4 text-xl text-neutral-300 max-w-2xl">
              {LAISTUNG_ACADEMY.subtitle}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Core Academy Narrative & Cognidel Partner Link Card */}
      <section className="py-16 lg:py-24 bg-black text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-3xl font-bold text-white">
                Welcome to Laistung Academy
              </h2>
              {LAISTUNG_ACADEMY.paragraphs.map((p) => (
                <p key={p} className="text-base text-neutral-300 leading-relaxed">
                  {p}
                </p>
              ))}
              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href={LAISTUNG_ACADEMY.cognidelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-black hover:bg-neutral-200 text-sm font-semibold transition-colors"
                >
                  <span>Explore Cognidel Academy</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <Link
                  href="/experience-center"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-black border border-white/25 text-white text-sm font-semibold hover:border-white transition-colors"
                >
                  <span>NU–LAISTUNG Oman Experience Centre</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-10 rounded-2xl bg-[#0a0a0a] text-white border border-white/15 flex flex-col items-center text-center space-y-6">
              <a
                href={LAISTUNG_ACADEMY.cognidelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-black border border-white/20 hover:border-white transition-colors"
                title="Visit Cognidel Academy (cognidel.com)"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={LAISTUNG_ACADEMY.cognidelLogo}
                  alt="Cognidel Academy"
                  className="h-12 w-auto object-contain"
                />
              </a>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Cognidel Academy is Laistung&apos;s specialized partner subsidiary
                dedicated exclusively to hands-on industrial automation engineering training
                across PLC, SCADA, HMI, VFD, Servo, Robotics &amp; Industry 4.0.
              </p>
              <div className="grid grid-cols-2 gap-3 w-full text-left">
                {COGNIDEL_PARTNER.stats.map((st) => (
                  <div
                    key={st.value}
                    className="p-3 rounded-xl bg-black border border-white/10"
                  >
                    <div className="text-lg font-extrabold font-display text-white">
                      {st.value}
                    </div>
                    <div className="text-[11px] text-neutral-400">{st.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Cognidel Academy Smart Factory Diploma Programs */}
          <div className="space-y-6 pt-8 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                  Partner Curricula (cognidel.com)
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  Smart Factory Automation Programs &amp; Add-On Modules
                </h2>
              </div>
              <Link
                href="/services/training"
                className="text-xs sm:text-sm font-semibold text-neutral-200 hover:text-white inline-flex items-center gap-1.5"
              >
                <span>View Corporate &amp; Equipment Qualification Training</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {COGNIDEL_PARTNER.programs.map((prog) => (
                <div
                  key={prog.code}
                  className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/15 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded bg-white text-black text-xs font-mono font-bold">
                        {prog.code}
                      </span>
                      <span className="text-xs font-mono text-neutral-400">
                        {prog.duration}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">
                      {prog.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {prog.topics.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-black border border-white/10 text-[11px] font-mono text-neutral-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ul className="pt-3 border-t border-white/10 space-y-1.5">
                    {prog.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs text-neutral-300"
                      >
                        <Award className="w-3.5 h-3.5 text-white shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 mr-2">
                Focused Add-On Modules:
              </span>
              {COGNIDEL_PARTNER.addonModules.map((mod) => (
                <span
                  key={mod}
                  className="px-3 py-1 rounded-full bg-black border border-white/15 text-xs text-neutral-200"
                >
                  {mod}
                </span>
              ))}
            </div>
          </div>

          {/* Bridge to National University Oman Collaboration */}
          <div className="p-8 rounded-2xl border border-white/20 bg-[#0a0a0a] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={EXPERIENCE_CENTER.nuLogo}
                    alt="National University Oman"
                    className="h-6 w-auto object-contain"
                  />
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-neutral-400">
                  <MapPin className="w-3.5 h-3.5" />
                  {EXPERIENCE_CENTER.campusLocation}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white">
                {EXPERIENCE_CENTER.title}
              </h3>
              <p className="text-sm text-neutral-300 max-w-2xl">
                {EXPERIENCE_CENTER.collaboration.description}
              </p>
            </div>
            <Link
              href="/experience-center"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-black hover:bg-neutral-200 text-sm font-semibold transition-colors"
            >
              <span>Explore Oman Experience Centre</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
