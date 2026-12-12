"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function ServicesSection() {
  return (
    <section className="bg-[#050505] text-white py-20 lg:py-28 border-t border-white/10 blueprint-grid-dark">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <Reveal>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold">
              Turnkey Engineering Portfolio
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Our Solutions &amp; Services
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black text-sm font-semibold hover:bg-neutral-200 transition-colors"
            >
              <span>All Solutions &amp; Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((srv, idx) => (
            <Reveal key={srv.slug} delay={idx * 0.06}>
              <Link
                href={`/services/${srv.slug}`}
                className="group h-full flex flex-col rounded-2xl overflow-hidden bg-[#0a0a0a] border border-white/15 hover:border-white transition-all"
              >
                <div className="relative h-52 w-full overflow-hidden bg-black">
                  <Image
                    src={srv.heroImage}
                    alt={srv.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-black/80 backdrop-blur-md border border-white/20 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={srv.icon}
                      alt=""
                      className="w-5 h-5 object-contain brightness-0 invert"
                    />
                  </div>
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                    <span className="text-xs font-mono text-neutral-300">
                      0{idx + 1} / SERVICE
                    </span>
                    <span className="text-xs font-mono bg-white/15 px-2 py-0.5 rounded">
                      {srv.capabilities.length} Capabilities
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-neutral-200 transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-sm text-neutral-400 mt-2 leading-relaxed">
                      {srv.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white">
                    <span>Explore Service Architecture</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
