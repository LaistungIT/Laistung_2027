"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Filter, Info, MapPin, Search } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/data/projects";
import { GALLERY_ITEMS } from "@/data/gallery";
import { LightboxGallery } from "@/components/ui/LightboxGallery";

export function ProjectsPortfolioClient() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return PROJECTS.filter((proj) => {
      const matchesCat =
        selectedCategory === "All" || proj.categories.includes(selectedCategory);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        proj.title.toLowerCase().includes(q) ||
        proj.location.toLowerCase().includes(q) ||
        proj.industry.toLowerCase().includes(q) ||
        proj.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  const fieldLightboxImages = GALLERY_ITEMS.slice(0, 9).map((g) => ({
    src: g.src,
    caption: g.title,
    isAuthentic: true,
    location: g.location,
  }));

  return (
    <div className="space-y-16">
      {/* Interactive Category Selector & Search */}
      <div className="rounded-2xl border border-white/12 bg-[#0a0a0a] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-300">
            <Filter className="w-4 h-4" />
            <span>Filter by Engineering Discipline or Sector</span>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search project, city, Siemens, SCADA..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              selectedCategory === "All"
                ? "laistung-gradient text-white shadow-md"
                : "bg-white/5 text-neutral-300 border border-white/10 hover:bg-white/10"
            }`}
          >
            All Projects ({PROJECTS.length})
          </button>
          {PROJECT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                  active
                    ? "laistung-gradient text-white shadow-md"
                    : "bg-white/5 text-neutral-300 border border-white/10 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Large Image-Based Project Showcase */}
      {filtered.length === 0 ? (
        <div className="p-12 rounded-2xl border border-white/10 bg-[#0a0a0a] text-center space-y-3">
          <p className="text-lg font-bold text-white">
            No matching case studies for this filter yet.
          </p>
          <p className="text-sm text-neutral-400 max-w-xl mx-auto">
            Additional domain project case studies are ready to be populated in our
            CMS data layer upon client publication approval, or view all {PROJECTS.length} structured projects.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-2 px-5 py-2.5 rounded-lg laistung-gradient text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filtered.map((project, idx) => (
            <div
              key={project.slug}
              className="group rounded-2xl overflow-hidden border border-white/12 bg-[#0a0a0a] hover:border-white transition-all grid grid-cols-1 lg:grid-cols-12"
            >
              <div
                className={`lg:col-span-6 relative min-h-[280px] lg:min-h-[360px] overflow-hidden ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span
                    className={`px-2.5 py-1 rounded text-[10px] font-mono uppercase tracking-wider inline-flex items-center gap-1 ${
                      project.isAuthenticPhotography
                        ? "bg-white text-black font-semibold"
                        : "bg-black/80 text-neutral-200 border border-white/30"
                    }`}
                  >
                    <Info className="w-3 h-3" />
                    {project.status}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-neutral-300" />
                    {project.location}
                  </span>
                  <span className="font-mono text-neutral-300">{project.industry}</span>
                </div>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.categories.map((cat) => (
                      <span
                        key={cat}
                        className="px-2.5 py-0.5 rounded bg-white/5 border border-white/10 text-[11px] font-mono text-neutral-300"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-white transition-colors">
                    {project.title}
                  </h2>

                  <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                    {project.shortDescription}
                  </p>

                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-2">
                      Technologies &amp; Platforms
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg bg-black border border-white/10 text-xs text-neutral-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-neutral-400">
                    {project.imageAttributionNote}
                  </span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg laistung-gradient text-xs sm:text-sm font-semibold text-white"
                  >
                    <span>View Project Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Horizontal / Lightbox Authentic Field Photography Strip */}
      <div className="pt-8 border-t border-white/10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Full-Screen Inspection
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Authentic Site Commissioning Photography
            </h2>
          </div>
          <Link
            href="/gallery"
            className="text-xs font-semibold text-neutral-300 hover:text-white inline-flex items-center gap-1"
          >
            Open Full 19-Photo Gallery <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <LightboxGallery images={fieldLightboxImages} columns={3} />
      </div>
    </div>
  );
}
