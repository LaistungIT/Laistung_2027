"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export interface LightboxImageItem {
  src: string;
  caption: string;
  isAuthentic?: boolean;
  location?: string;
}

export function LightboxGallery({
  images,
  columns = 3,
}: {
  images: LightboxImageItem[];
  columns?: 2 | 3 | 4;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((i) => (i === null ? 0 : (i + 1) % images.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((i) =>
          i === null ? 0 : (i - 1 + images.length) % images.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, images.length]);

  const gridClass =
    columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : columns === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <div className={`grid ${gridClass} gap-4`}>
        {images.map((item, idx) => (
          <button
            key={`${item.src}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/15 bg-[#0a0a0a] text-left focus:outline-none focus:ring-2 focus:ring-white"
          >
            <Image
              src={item.src}
              alt={item.caption}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
              {item.isAuthentic !== undefined && (
                <span
                  className={`px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded ${
                    item.isAuthentic
                      ? "bg-white text-black"
                      : "bg-black/80 text-neutral-200 border border-white/30"
                  }`}
                >
                  {item.isAuthentic ? "Authentic Site Photo" : "Illustrative Visual"}
                </span>
              )}
              <span className="p-1.5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity ml-auto">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="absolute bottom-3 left-3 right-3">
              <p className="text-xs sm:text-sm font-medium text-white line-clamp-2">
                {item.caption}
              </p>
              {item.location && (
                <p className="text-[11px] text-neutral-300 mt-0.5">{item.location}</p>
              )}
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeIndex !== null && images[activeIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/92 backdrop-blur-lg flex items-center justify-center p-4"
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((activeIndex - 1 + images.length) % images.length);
                  }}
                  className="absolute left-3 sm:left-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((activeIndex + 1) % images.length);
                  }}
                  className="absolute right-3 sm:right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <div
              className="relative max-w-5xl w-full max-h-[82vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[65vh] sm:h-[74vh] rounded-xl overflow-hidden border border-white/20 bg-black">
                <Image
                  src={images[activeIndex].src}
                  alt={images[activeIndex].caption}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="mt-3 text-center max-w-2xl">
                <p className="text-sm sm:text-base text-white font-medium">
                  {images[activeIndex].caption}
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  {activeIndex + 1} / {images.length}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
