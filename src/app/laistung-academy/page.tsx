import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, GraduationCap } from "lucide-react";
import { LAISTUNG_ACADEMY } from "@/data/experienceCenter";
import { SITE_META } from "@/data/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Laistung Academy | Industrial Automation Training",
  description:
    "Welcome to Laistung Academy & Cognidel Academy — empowering individuals with practical industrial automation, PLC, HMI, and qualification skills.",
  alternates: { canonical: `${SITE_META.url}/laistung-academy` },
};

export default function LaistungAcademyPage() {
  return (
    <div className="bg-black text-white pt-24 lg:pt-28">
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

      <section className="py-16 lg:py-24 bg-black text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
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
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-black border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                <span>Visit National University Experience Center</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 p-10 rounded-2xl bg-[#0a0a0a] text-white border border-white/10 flex flex-col items-center text-center space-y-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={LAISTUNG_ACADEMY.cognidelLogo}
              alt="Cognidel Academy"
              className="h-14 w-auto object-contain"
            />
            <p className="text-sm text-neutral-300 leading-relaxed">
              Cognidel Academy is Laistung&apos;s specialized subsidiary dedicated
              exclusively to hands-on industrial automation engineering training.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
