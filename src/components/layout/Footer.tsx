"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Globe, Mail, Phone } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { SERVICES } from "@/data/services";
import { OFFICE_LOCATIONS, SITE_META, SOCIAL_LINKS } from "@/data/site";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-black text-neutral-300 border-t border-white/15">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Mission Summary */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block" aria-label="Laistung Home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/logo/logo.svg"
                alt="Laistung"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-neutral-400">
              Laistung Solutions is an innovative system integrator and custom machine builder
              for industrial automation solutions. We provide the turnkey solutions from design
              concept to project implementation.
            </p>
            <div className="space-y-2 text-sm">
              <h6 className="text-xs font-semibold uppercase tracking-widest text-white">
                Stay Connected
              </h6>
              <div className="flex flex-col gap-1.5">
                <a
                  href={`mailto:${SITE_META.emails.sales}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-white" />
                  <span>{SITE_META.emails.sales}</span>
                </a>
                <a
                  href={`mailto:${SITE_META.emails.info}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-neutral-400" />
                  <span>{SITE_META.emails.info}</span>
                </a>
                <a
                  href={`tel:${SITE_META.primaryPhone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-neutral-400" />
                  <span>{SITE_META.primaryPhone}</span>
                </a>
              </div>
            </div>

            <div>
              <h6 className="text-xs font-semibold uppercase tracking-widest text-white mb-2.5">
                Follow Us
              </h6>
              <div className="flex flex-wrap gap-2">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    title={`${s.name} (${s.status})`}
                    className="px-2.5 py-1 text-xs rounded border border-white/15 bg-white/5 hover:bg-white hover:text-black transition-colors"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Industries */}
          <div className="lg:col-span-3">
            <h6 className="text-xs font-semibold uppercase tracking-widest text-white mb-4">
              Industries
            </h6>
            <ul className="space-y-2 text-sm">
              {INDUSTRIES.map((ind) => (
                <li key={ind.slug}>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {ind.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions & Services */}
          <div className="lg:col-span-3">
            <h6 className="text-xs font-semibold uppercase tracking-widest text-white mb-4">
              Solutions &amp; Services
            </h6>
            <ul className="space-y-2 text-sm">
              {SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/experience-center"
                  className="text-white hover:text-neutral-300 font-medium transition-colors"
                >
                  Laistung Experience Center
                </Link>
              </li>
              <li>
                <Link
                  href="/laistung-academy"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Laistung Academy
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h6 className="text-xs font-semibold uppercase tracking-widest text-white mb-4">
              Quick Links
            </h6>
            <ul className="space-y-2 text-sm">
              <li><Link href="/projects" className="text-neutral-400 hover:text-white">Projects</Link></li>
              <li><Link href="/gallery" className="text-neutral-400 hover:text-white">Gallery</Link></li>
              <li><Link href="/about" className="text-neutral-400 hover:text-white">About</Link></li>
              <li><Link href="/services" className="text-neutral-400 hover:text-white">Services</Link></li>
              <li><Link href="/clients" className="text-neutral-400 hover:text-white">Clients</Link></li>
              <li><Link href="/testimonials" className="text-neutral-400 hover:text-white">Testimonials</Link></li>
              <li><Link href="/news" className="text-neutral-400 hover:text-white">News &amp; Events</Link></li>
              <li><Link href="/careers" className="text-neutral-400 hover:text-white">Careers</Link></li>
              <li><Link href="/contact" className="text-neutral-400 hover:text-white">Contact</Link></li>
            </ul>
          </div>
        </div>

        {/* Global Offices Ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-b border-white/10">
          {OFFICE_LOCATIONS.map((office) => (
            <div key={office.id} className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5 text-white" />
                <span>{office.entity}</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">{office.address}</p>
              <a
                href={`tel:${office.phone.replace(/[^+\d]/g, "")}`}
                className="text-xs text-neutral-300 hover:text-white inline-block"
              >
                {office.phone}
              </a>
            </div>
          ))}
        </div>

        {/* Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© 2024–2026 Laistung Solutions. All Rights Reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white border border-white/15 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
