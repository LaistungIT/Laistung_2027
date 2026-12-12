"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, Calendar, MapPin } from "lucide-react";
import { CAREERS_DATA } from "@/data/careers";
import { NEWS_ARTICLES } from "@/data/news";
import { CLIENT_LOGOS, MAIN_BRAND_LOGOS } from "@/data/partners";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function PartnersNewsCareersSection() {
  return (
    <div className="bg-black text-white">
      {/* OUR VALUED PARTNERS CAROUSEL */}
      <section className="py-16 lg:py-24 bg-black text-white border-t border-white/10 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <Reveal>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold">
              Trusted Worldwide
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Our Valued Partners
            </h2>
          </Reveal>
          <Link
            href="/clients"
            className="text-sm font-semibold text-white hover:text-neutral-300 inline-flex items-center gap-1.5"
          >
            <span>View All Clients &amp; Brands</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Client Logos Marquee (Crisp white pills inside black section for dark logo contrast) */}
        <div className="relative w-full overflow-hidden py-4">
          <div className="animate-marquee flex items-center gap-8 sm:gap-12">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, i) => (
              <div
                key={`${logo.id}-${i}`}
                className="shrink-0 w-36 sm:w-44 h-20 px-4 py-3 rounded-xl bg-white border border-white/20 flex items-center justify-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-12 max-w-full w-auto h-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Brand Partners Marquee */}
        <div className="relative w-full overflow-hidden py-4 mt-2">
          <div className="animate-marquee-reverse flex items-center gap-8 sm:gap-12">
            {[...MAIN_BRAND_LOGOS, ...MAIN_BRAND_LOGOS].map((logo, i) => (
              <div
                key={`${logo.id}-${i}`}
                className="shrink-0 w-32 sm:w-40 h-16 px-4 py-2.5 rounded-xl bg-white border border-white/20 flex items-center justify-center"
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
      </section>

      {/* RECENT NEWS & EVENTS */}
      <section className="py-20 lg:py-28 bg-[#050505] border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <Reveal>
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                Community &amp; Project Updates
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                Recent News &amp; Events
              </h2>
              <p className="mt-2 text-sm sm:text-base text-neutral-400">
                We keep you updated with the latest happenings, achievements, and
                upcoming events within our community.
              </p>
            </Reveal>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-neutral-300"
            >
              <span>All News &amp; Insights</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NEWS_ARTICLES.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.06}>
                <Link
                  href={`/news/${article.slug}`}
                  className="group h-full flex flex-col rounded-2xl overflow-hidden border border-white/15 bg-black hover:border-white transition-all"
                >
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-white text-black text-[10px] font-mono font-semibold uppercase tracking-wider">
                      {article.category}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center gap-3 text-xs font-mono text-neutral-400 mb-2">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-white" />
                          {article.listingDate}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-neutral-300" />
                          {article.location}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-neutral-200 transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-neutral-400 mt-2 line-clamp-3 leading-relaxed">
                        {article.fullBody}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-white/10 text-xs font-semibold uppercase tracking-wider text-white inline-flex items-center gap-1.5">
                      <span>READ MORE</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CAREERS @LAISTUNG */}
      <section className="relative py-20 lg:py-24 overflow-hidden border-t border-white/10 bg-black">
        <Image
          src={CAREERS_DATA.heroImage}
          alt="Careers at Laistung"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/65" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Reveal>
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
                  <Briefcase className="w-4 h-4 text-white" />
                  {CAREERS_DATA.bannerSubheading}
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                  {CAREERS_DATA.bannerHeading}
                </h2>
                <p className="mt-3 text-base text-neutral-300 max-w-2xl leading-relaxed">
                  {CAREERS_DATA.joinHeading} Build mission-critical industrial automation,
                  robotics, and digital systems with our multidisciplinary engineering teams
                  across India, UAE, Oman, and the United Kingdom.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-sm font-semibold transition-all"
              >
                <span>Know more &amp; Explore Roles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`mailto:${CAREERS_DATA.joinEmail}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-black hover:bg-white/10 border border-white/25 text-sm font-semibold text-white"
              >
                <span>{CAREERS_DATA.joinEmail}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
