import type { Metadata } from "next";
import { GALLERY_ITEMS } from "@/data/gallery";
import { SITE_META } from "@/data/site";
import { LightboxGallery } from "@/components/ui/LightboxGallery";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Gallery | Explore Laistung's Gallery",
  description:
    "Explore authentic field engineering, Muscat Airport fuel farm, Ain Dubai site inspection, and industrial commissioning photographs by Laistung Solutions.",
  alternates: { canonical: `${SITE_META.url}/gallery` },
};

export default function GalleryPage() {
  const lightboxItems = GALLERY_ITEMS.map((g) => ({
    src: g.src,
    caption: g.title,
    isAuthentic: true,
    location: `${g.category} • ${g.location}`,
  }));

  return (
    <div className="bg-black text-white pt-24 lg:pt-28">
      <section className="py-14 lg:py-20 border-b border-white/10 blueprint-grid-dark">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <Reveal>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Field Engineering Photography
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Explore Laistung&apos;s Gallery
            </h1>
            <p className="mt-4 text-base text-neutral-300 max-w-2xl">
              Authentic site photographs from Muscat Airport Fuel Farm, Ain Dubai, and
              field commissioning operations. Click any photo to inspect full-screen.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <LightboxGallery images={lightboxItems} columns={3} />
        </div>
      </section>
    </div>
  );
}
