import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CLIENT_LOGOS, MAIN_BRAND_LOGOS } from "@/data/partners";
import { SITE_META } from "@/data/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Clients & Partners",
  description:
    "Explore Laistung Solutions' valued clients and global industrial automation brand partners.",
  alternates: { canonical: `${SITE_META.url}/clients` },
};

export default function ClientsPage() {
  return (
    <div className="bg-black text-white pt-24 lg:pt-28">
      <section className="py-14 lg:py-20 border-b border-white/10 blueprint-grid-dark">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <Reveal>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Global Ecosystem
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Clients &amp; Partners
            </h1>
            <p className="mt-4 text-base text-neutral-300 max-w-2xl">
              Collaborating with leading industrial enterprises and automation
              technology manufacturers worldwide.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#050505] text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 space-y-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Our Clients</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {CLIENT_LOGOS.map((logo) => (
                <div
                  key={logo.id}
                  className="h-24 p-4 rounded-xl bg-white border border-white/20 flex items-center justify-center"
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

          <div className="space-y-6 pt-8 border-t border-white/15">
            <h2 className="text-3xl font-bold text-white">Our Main Brands</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {MAIN_BRAND_LOGOS.map((logo) => (
                <div
                  key={logo.id}
                  className="h-24 p-4 rounded-xl bg-white border border-white/20 flex items-center justify-center"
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

          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg laistung-gradient text-sm font-semibold text-white"
            >
              <span>Partner With Laistung</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
