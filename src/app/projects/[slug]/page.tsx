import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  Info,
  MapPin,
  Target,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { SITE_META } from "@/data/site";
import { LightboxGallery } from "@/components/ui/LightboxGallery";
import { Reveal } from "@/components/motion/MotionPrimitives";

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Case Study`,
    description: project.shortDescription,
    alternates: { canonical: `${SITE_META.url}/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: [project.heroImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = PROJECTS.filter((p) => project.relatedSlugs.includes(p.slug));

  return (
    <div className="bg-black text-white">
      {/* Full-Width Hero */}
      <section className="relative min-h-[64vh] flex items-end pt-28 pb-16 overflow-hidden border-b border-white/10">
        <Image
          src={project.heroImage}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/50" />
        <div className="absolute inset-0 blueprint-grid-dark opacity-50" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10 w-full">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-300 hover:text-white mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex flex-wrap gap-2 mb-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider inline-flex items-center gap-1.5 ${
                project.isAuthenticPhotography
                  ? "bg-white text-black font-semibold"
                  : "bg-black/80 text-neutral-200 border border-white/30"
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              {project.status}
            </span>
            {project.categories.map((c) => (
              <span
                key={c}
                className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-neutral-300"
              >
                {c}
              </span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl">
            {project.title}
          </h1>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
              <div className="text-[10px] font-mono uppercase text-neutral-400 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-neutral-300" /> Location
              </div>
              <div className="text-sm font-semibold text-white mt-1">
                {project.location}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
              <div className="text-[10px] font-mono uppercase text-neutral-400 flex items-center gap-1">
                <Building2 className="w-3 h-3 text-white" /> Industry
              </div>
              <div className="text-sm font-semibold text-white mt-1">
                {project.industry}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
              <div className="text-[10px] font-mono uppercase text-neutral-400">
                Client / Reference
              </div>
              <div className="text-sm font-semibold text-white mt-1">
                {project.client}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Content */}
      <section className="py-16 lg:py-24 bg-black text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-12">
          {/* Overview & Scope */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 p-7 sm:p-9 rounded-2xl bg-[#0a0a0a] border border-white/15 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                Project Overview
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Executive Summary &amp; Context
              </h2>
              <p className="text-base text-neutral-300 leading-relaxed">
                {project.overview}
              </p>
              <p className="text-xs font-mono text-neutral-400 pt-2">
                Visual Attribution: {project.imageAttributionNote}
              </p>
            </div>

            <div className="lg:col-span-5 p-7 sm:p-9 rounded-2xl bg-[#0a0a0a] text-white border border-white/10 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
                Scope of Work
              </span>
              <ul className="space-y-3 pt-1">
                {project.scopeOfWork.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-200">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Objectives, Challenges, Approach */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal>
              <div className="h-full p-7 rounded-2xl bg-[#0a0a0a] border border-white/15 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white font-semibold">
                  <Target className="w-4 h-4" />
                  <span>Project Objectives</span>
                </div>
                <ul className="space-y-2.5 text-sm text-neutral-300">
                  {project.objectives.map((o) => (
                    <li key={o} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 shrink-0" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full p-7 rounded-2xl bg-[#0a0a0a] border border-white/15 space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-neutral-300 font-semibold">
                  Engineering Challenges
                </div>
                <ul className="space-y-2.5 text-sm text-neutral-300">
                  {project.challenges.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-2 shrink-0" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="h-full p-7 rounded-2xl bg-[#0a0a0a] border border-white/15 space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                  Engineering Approach
                </div>
                <ul className="space-y-2.5 text-sm text-neutral-300">
                  {project.engineeringApproach.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 shrink-0" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Implementation Stages & Technologies */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 p-7 sm:p-9 rounded-2xl bg-[#0a0a0a] border border-white/15 space-y-6">
              <h2 className="text-2xl font-bold text-white">
                Implementation Details &amp; Stages
              </h2>
              <div className="space-y-4">
                {project.implementationStages.map((st) => (
                  <div
                    key={st.phase}
                    className="p-4 rounded-xl bg-black border border-white/15 flex items-start gap-4"
                  >
                    <span className="px-2.5 py-1 rounded bg-[#0a0a0a] text-white text-xs font-mono shrink-0">
                      {st.phase}
                    </span>
                    <div>
                      <h3 className="font-bold text-white">{st.title}</h3>
                      <p className="text-sm text-neutral-400 mt-1">{st.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="p-7 rounded-2xl bg-[#0a0a0a] text-white border border-white/10 space-y-4">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-neutral-300" />
                  <span>Technologies &amp; Platforms</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-white/8 border border-white/10 text-xs font-mono text-neutral-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-7 rounded-2xl bg-[#0a0a0a] border border-white/15 space-y-3">
                <h3 className="text-lg font-bold text-white">
                  Verified Results &amp; Outcomes
                </h3>
                <ul className="space-y-2.5 text-sm text-neutral-300">
                  {project.results.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="py-16 lg:py-24 bg-black border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Visual Documentation
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1 mb-6">
              Project Gallery
            </h2>
            <LightboxGallery images={project.gallery} columns={3} />
          </div>

          {/* Related Projects */}
          {related.length > 0 && (
            <div className="pt-8 border-t border-white/10">
              <h2 className="text-2xl font-bold text-white mb-6">Related Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/projects/${rel.slug}`}
                    className="group rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0a] hover:border-white flex flex-col sm:flex-row transition-all"
                  >
                    <div className="relative w-full sm:w-44 h-44 sm:h-auto shrink-0">
                      <Image
                        src={rel.heroImage}
                        alt={rel.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-mono text-neutral-300">
                          {rel.location}
                        </span>
                        <h3 className="text-base font-bold text-white mt-1 group-hover:text-white">
                          {rel.title}
                        </h3>
                      </div>
                      <span className="mt-3 text-xs font-semibold text-neutral-300 inline-flex items-center gap-1">
                        View Case Study <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Enquiry CTA */}
          <div className="p-8 sm:p-10 rounded-2xl border border-white/15 bg-gradient-to-r from-[#0a0a0a] to-black flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white">
                Planning a similar industrial automation or digitalization project?
              </h3>
              <p className="text-sm sm:text-base text-neutral-300 mt-1.5">
                Speak directly with our engineering integration specialists.
              </p>
            </div>
            <Link
              href={`/contact?subject=${encodeURIComponent(`Project Enquiry: ${project.shortTitle}`)}`}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-lg laistung-gradient text-sm font-semibold text-white"
            >
              <span>Request Project Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
