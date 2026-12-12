import type { Metadata } from "next";
import { SITE_META } from "@/data/site";
import { ContactClient } from "@/components/contact/ContactClient";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Laistung Solutions across our global offices in India, UAE, Oman, and the United Kingdom. Call +91-8884977127 or email info@laistung.com.",
  alternates: { canonical: `${SITE_META.url}/contact` },
};

export default function ContactPage() {
  return (
    <div className="bg-black text-white pt-24 lg:pt-28">
      <section className="py-14 lg:py-20 border-b border-white/10 blueprint-grid-dark">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <Reveal>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Global Engineering Desk
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Contact Laistung
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl">
              Connect with our engineering teams in the UK, UAE, Oman, and India for
              turnkey industrial automation, projects, services, or Experience Center
              collaborations.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <ContactClient />
        </div>
      </section>
    </div>
  );
}
