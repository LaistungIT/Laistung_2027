import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, ExternalLink, MapPin } from "lucide-react";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { COGNIDEL_PARTNER, EXPERIENCE_CENTER } from "@/data/experienceCenter";
import { SITE_META } from "@/data/site";
import { ServiceInteractiveLayout } from "@/components/services/ServiceInteractiveLayout";
import { MaskImageReveal, Reveal } from "@/components/motion/MotionPrimitives";

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    alternates: { canonical: `${SITE_META.url}/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.heroImage],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedProjects = PROJECTS.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    provider: {
      "@type": "Organization",
      name: SITE_META.legalName,
      url: SITE_META.url,
    },
    description: service.introBody,
  };

  return (
    <div className="bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Hero */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden border-b border-white/10">
        <Image
          src={service.heroImage}
          alt={service.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60" />
        <div className="absolute inset-0 blueprint-grid-dark opacity-50" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-300 hover:text-white mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Solutions &amp; Services</span>
          </Link>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl laistung-gradient flex items-center justify-center shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={service.icon}
                alt=""
                className="w-6 h-6 object-contain brightness-0 invert"
              />
            </div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Laistung Solutions &amp; Services
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            {service.title}
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-neutral-200 max-w-2xl leading-relaxed">
            {service.shortDescription}
          </p>
        </div>
      </section>

      {/* Intro + Image */}
      <section className="py-16 lg:py-24 bg-black text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <Reveal>
                <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                  Service Overview
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
                  {service.introHeading}
                </h2>
                <p className="mt-4 text-base text-neutral-300 leading-relaxed">
                  {service.introBody}
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-6">
              <MaskImageReveal className="rounded-2xl overflow-hidden border border-white/15 shadow-xl">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={service.heroImage}
                    alt={`${service.title} engineering`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </MaskImageReveal>
            </div>
          </div>

          {/* Uniquely Designed Interactive Module per Service */}
          <ServiceInteractiveLayout service={service} />

          {/* Applications & Technologies */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-7 rounded-2xl bg-[#0a0a0a] border border-white/15 space-y-4">
              <h3 className="text-xl font-bold text-white">Key Applications</h3>
              <ul className="space-y-3">
                {service.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2.5 text-sm text-neutral-300">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-2xl bg-[#0a0a0a] text-white border border-white/10 space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Cpu className="w-5 h-5 text-neutral-300" />
                <span>Relevant Technologies</span>
              </h3>
              <ul className="space-y-3">
                {service.technologies.map((tech) => (
                  <li key={tech} className="flex items-start gap-2.5 text-sm text-neutral-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 shrink-0" />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Industry Standards (if present on original page) */}
          {service.standardsSection && (
            <div className="p-8 rounded-2xl bg-[#0a0a0a] border border-white/15 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {service.standardsSection.heading}
              </h2>
              {service.standardsSection.paragraphs.map((p) => (
                <p key={p} className="text-base text-neutral-300 leading-relaxed">
                  {p}
                </p>
              ))}
              <div className="flex flex-wrap gap-2.5 pt-2">
                {service.standardsSection.standardsList.map((std) => (
                  <span
                    key={std}
                    className="px-3.5 py-1.5 rounded-lg bg-[#0a0a0a] text-white text-xs font-mono"
                  >
                    {std}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Projects & Contact CTA */}
      <section className="py-16 lg:py-24 bg-black border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-12">
          {relatedProjects.length > 0 && (
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                Project References
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedProjects.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/projects/${proj.slug}`}
                    className="group rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0a] hover:border-white flex flex-col sm:flex-row transition-all"
                  >
                    <div className="relative w-full sm:w-44 h-44 sm:h-auto shrink-0">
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
                        <p className="text-xs text-neutral-400 mt-1.5 line-clamp-2">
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
          )}

          {service.slug === "training" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Cognidel Partner Company Card with Logo Link */}
              <div className="p-7 rounded-2xl border border-white/20 bg-[#0a0a0a] flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                      Partner Training Company
                    </span>
                    <a
                      href={COGNIDEL_PARTNER.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-lg bg-black border border-white/20 hover:border-white transition-colors inline-flex items-center gap-2"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={COGNIDEL_PARTNER.logo}
                        alt="Cognidel Academy"
                        className="h-6 w-auto object-contain"
                      />
                      <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
                    </a>
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    {COGNIDEL_PARTNER.name}
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {COGNIDEL_PARTNER.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2 border-t border-white/10">
                  <a
                    href={COGNIDEL_PARTNER.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-xs font-semibold transition-colors"
                  >
                    <span>Visit cognidel.com</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/laistung-academy"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-black border border-white/25 text-white hover:border-white text-xs font-semibold transition-colors"
                  >
                    <span>Explore Diploma Tracks</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* NU-LAISTUNG Experience Centre Oman Collaboration Card */}
              <div className="p-7 rounded-2xl border border-white/20 bg-[#0a0a0a] flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                      Oman Collaboration Centre
                    </span>
                    <a
                      href={EXPERIENCE_CENTER.nuWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-white hover:opacity-90 transition-opacity"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={EXPERIENCE_CENTER.nuLogo}
                        alt="National University Oman"
                        className="h-6 w-auto object-contain"
                      />
                    </a>
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    {EXPERIENCE_CENTER.title}
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {EXPERIENCE_CENTER.collaboration.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2 border-t border-white/10">
                  <Link
                    href="/experience-center"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-xs font-semibold transition-colors"
                  >
                    <span>Explore Oman Experience Centre</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Contact CTA */}
          <div className="p-8 sm:p-10 rounded-2xl border border-white/15 bg-gradient-to-r from-[#0a0a0a] to-black flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white">
                Need {service.title} expertise for your facility?
              </h3>
              <p className="text-sm sm:text-base text-neutral-300 mt-1.5">
                Connect with our engineering team to discuss scope, standards compliance, and project timelines.
              </p>
            </div>
            <Link
              href={`/contact?subject=${encodeURIComponent(`${service.title} Enquiry`)}`}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-lg laistung-gradient text-sm font-semibold text-white"
            >
              <span>Request Service Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
