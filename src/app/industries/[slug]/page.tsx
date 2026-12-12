import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { PROJECTS } from "@/data/projects";
import { SITE_META } from "@/data/site";
import { MaskImageReveal, ParallaxFrame, Reveal } from "@/components/motion/MotionPrimitives";

export async function generateStaticParams() {
  return INDUSTRIES.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRIES.find((i) => i.slug === slug);
  if (!industry) return { title: "Industry Not Found" };

  return {
    title: { absolute: industry.metaTitle },
    description: industry.metaDescription,
    alternates: { canonical: `${SITE_META.url}/industries/${industry.slug}` },
    openGraph: {
      title: industry.metaTitle,
      description: industry.metaDescription,
      images: [industry.heroImage],
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = INDUSTRIES.find((i) => i.slug === slug);
  if (!industry) notFound();

  const relatedProjects = PROJECTS.filter((p) =>
    industry.relatedProjectSlugs.includes(p.slug)
  );
  const otherIndustries = INDUSTRIES.filter((i) => i.slug !== industry.slug).slice(0, 4);

  return (
    <div className="bg-black text-white">
      {/* Immersive Industry Hero */}
      <section className="relative min-h-[68vh] flex items-end pt-28 pb-16 overflow-hidden">
        <ParallaxFrame speed={35} className="absolute inset-0 z-0">
          <div className="relative w-full h-[118%] -top-[9%]">
            <Image
              src={industry.heroImage}
              alt={industry.title}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-50"
            />
          </div>
        </ParallaxFrame>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-black/45 z-0" />
        <div className="absolute inset-0 blueprint-grid-dark opacity-50 z-0" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10 w-full">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-300 hover:text-white mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Industries</span>
          </Link>

          <div className="flex flex-wrap gap-2 mb-4">
            {industry.standardsBadges.map((b) => (
              <span
                key={b}
                className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-neutral-300"
              >
                {b}
              </span>
            ))}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl">
            {industry.title}
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-neutral-200 max-w-2xl leading-relaxed">
            {industry.summary}
          </p>
        </div>
      </section>

      {/* Here's What We Do (Light Architectural Section) */}
      <section className="py-16 lg:py-24 bg-black text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <Reveal>
              <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                Engineering Overview
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
                {industry.hereWeDoHeading}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
                {industry.hereWeDoBody}
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <MaskImageReveal className="rounded-2xl overflow-hidden border border-white/15 shadow-xl">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={industry.secondaryImage}
                  alt={`${industry.title} automation equipment`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </MaskImageReveal>
          </div>
        </div>
      </section>

      {/* Product Expertise Grid (8 Equipment & Systems) */}
      <section className="py-16 lg:py-24 bg-black border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <Reveal className="max-w-3xl mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Equipment &amp; Process Systems
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
              {industry.expertiseHeading}
            </h2>
            <p className="mt-4 text-base text-neutral-300 leading-relaxed">
              {industry.expertiseIntro}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {industry.expertiseItems.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="h-full p-6 rounded-2xl border border-white/10 bg-[#0a0a0a] hover:border-white transition-all flex flex-col justify-between gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.icon}
                      alt=""
                      className="w-5 h-5 object-contain brightness-0 invert"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-neutral-300">
                      SYSTEM 0{idx + 1}
                    </span>
                    <h3 className="text-base font-bold text-white mt-1">{item.title}</h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Standards & Closing Transformation */}
      <section className="py-16 lg:py-24 bg-[#050505] text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Reveal>
            <div className="h-full p-8 sm:p-10 rounded-2xl bg-[#0a0a0a] border border-white/15 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Compliance &amp; Traceability</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {industry.standardsHeading}
              </h2>
              <p className="text-base text-neutral-300 leading-relaxed">
                {industry.standardsBody}
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                {industry.standardsBadges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0a0a0a] border border-white/15 text-xs font-semibold text-neutral-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full p-8 sm:p-10 rounded-2xl bg-[#0a0a0a] text-white border border-white/10 space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-300">
                  Sector Transformation
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  {industry.closingHeading}
                </h2>
                <p className="text-base text-neutral-300 leading-relaxed">
                  {industry.closingBody}
                </p>
              </div>
              <div className="pt-4">
                <Link
                  href={`/contact?subject=${encodeURIComponent(`${industry.title} Automation Enquiry`)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg laistung-gradient text-sm font-semibold text-white"
                >
                  <span>Discuss {industry.shortTitle} Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related Projects & Other Industries */}
      {relatedProjects.length > 0 && (
        <section className="py-16 bg-black border-t border-white/10">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
              Related Engineering Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
                  className="group rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0a] hover:border-white flex flex-col sm:flex-row transition-all"
                >
                  <div className="relative w-full sm:w-48 h-44 sm:h-auto shrink-0">
                    <Image
                      src={proj.heroImage}
                      alt={proj.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-mono text-neutral-300 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {proj.location}
                      </span>
                      <h3 className="text-lg font-bold text-white mt-1 group-hover:text-white">
                        {proj.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-400 mt-1.5 line-clamp-2">
                        {proj.shortDescription}
                      </p>
                    </div>
                    <span className="mt-3 text-xs font-semibold text-neutral-300 inline-flex items-center gap-1">
                      View Case Study <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Explore Other Industries */}
      <section className="py-14 bg-[#050505] border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">Explore More Industries</h3>
            <Link href="/industries" className="text-xs font-semibold text-neutral-300 hover:text-white">
              View All 8 Industries →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherIndustries.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="p-4 rounded-xl bg-black border border-white/10 hover:border-white transition-colors"
              >
                <div className="text-sm font-bold text-white">{ind.title}</div>
                <div className="text-xs text-neutral-400 mt-1 line-clamp-2">{ind.summary}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
