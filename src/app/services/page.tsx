import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE_META } from "@/data/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Services | Solutions & Engineering Services",
  description:
    "As a leading industrial automation company, Laistung Solutions provides services including Design Engineering, Industrial Automation, Qualification & Validation, Digitalization, System Engineering, and Training.",
  alternates: { canonical: `${SITE_META.url}/services` },
};

export default function ServicesPage() {
  return (
    <div className="bg-black text-white pt-24 lg:pt-28">
      <section className="py-16 lg:py-24 border-b border-white/10 blueprint-grid-dark">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <Reveal>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Turnkey Engineering Disciplines
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Our Services
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-3xl leading-relaxed">
              Comprehensive multi-disciplinary engineering, automation integration,
              qualification, Industry 4.0 digitalization, system engineering, and
              specialized technical training.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-black text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-8">
          {SERVICES.map((srv, idx) => (
            <Reveal key={srv.slug} delay={idx * 0.05}>
              <div className="group rounded-2xl overflow-hidden bg-[#0a0a0a] border border-white/15 hover:border-white shadow-sm hover:shadow-xl transition-all grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[300px] bg-[#0a0a0a]">
                  <Image
                    src={srv.heroImage}
                    alt={srv.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={srv.icon}
                      alt=""
                      className="w-5 h-5 object-contain brightness-0 invert"
                    />
                  </div>
                  <div className="absolute bottom-4 left-4 text-xs font-mono text-white bg-black/60 px-2.5 py-1 rounded">
                    DISCIPLINE 0{idx + 1}
                  </div>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-5">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">
                      {srv.title}
                    </h2>
                    <p className="text-base text-neutral-300 font-medium mt-2">
                      {srv.shortDescription}
                    </p>
                    <p className="text-sm text-neutral-400 mt-3 line-clamp-3 leading-relaxed">
                      {srv.introBody}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {srv.capabilities.slice(0, 5).map((cap) => (
                      <span
                        key={cap.title}
                        className="px-3 py-1 rounded-lg bg-white/5 border border-white/15 text-xs font-medium text-neutral-300"
                      >
                        {cap.title}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/services/${srv.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg laistung-gradient text-sm font-semibold text-white"
                    >
                      <span>Explore {srv.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
