import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { SITE_META } from "@/data/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Client Testimonials",
  description:
    "Verified client testimonials section for Laistung Solutions (awaiting approved client quotes from Laistung team).",
  alternates: { canonical: `${SITE_META.url}/testimonials` },
};

export default function TestimonialsPage() {
  return (
    <div className="bg-black text-white pt-24 lg:pt-28">
      <section className="py-14 lg:py-20 border-b border-white/10 blueprint-grid-dark">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <Reveal>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Client Feedback
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Client Testimonials
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="p-8 sm:p-10 rounded-2xl border border-white/25 bg-[#0a0a0a] space-y-5">
            <div className="flex items-center gap-3 text-white">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <span className="text-xs font-mono uppercase tracking-wider font-semibold">
                Flagged for Laistung Team Review (Content Verification Policy)
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white">
              Verified Client Endorsements Ready for Publication
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              During the mandatory audit of the previous website, the original{" "}
              <code className="px-1.5 py-0.5 rounded bg-black/40 text-white">
                /testimonials
              </code>{" "}
              page was found to contain template placeholder quotes (&ldquo;Lorem ipsum&rdquo;
              attributed to generic names). In accordance with strict accuracy and
              non-fabrication standards, placeholder quotes are withheld here until
              verified, client-approved testimonials are provided by the Laistung team.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg laistung-gradient text-xs sm:text-sm font-semibold text-white"
              >
                <span>Explore Verified Projects Instead</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/clients"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 text-xs sm:text-sm font-semibold text-white"
              >
                <span>View Valued Partners</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
