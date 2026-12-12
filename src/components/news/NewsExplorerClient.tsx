"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Search } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/news";

const CATEGORIES = [
  "All",
  "Landmark Automation",
  "Airport Fuel Systems",
  "Airfield Infrastructure",
  "Water & Utilities",
] as const;

export function NewsExplorerClient() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const featured = NEWS_ARTICLES.find((a) => a.featured) ?? NEWS_ARTICLES[0];

  const filtered = useMemo(() => {
    return NEWS_ARTICLES.filter((a) => {
      const catOk = category === "All" || a.category === category;
      const q = query.trim().toLowerCase();
      const qOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.fullBody.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <div className="space-y-12">
      {/* Featured News */}
      <Link
        href={`/news/${featured.slug}`}
        className="group rounded-2xl overflow-hidden border border-white/15 bg-[#0a0a0a] hover:border-white transition-all grid grid-cols-1 lg:grid-cols-12"
      >
        <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[340px]">
          <Image
            src={featured.image}
            alt={featured.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full laistung-gradient text-[11px] font-mono font-semibold text-white">
            Featured Story
          </span>
        </div>
        <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-400">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-white" />
                {featured.listingDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-neutral-300" />
                {featured.location}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-white transition-colors">
              {featured.title}
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 line-clamp-4 leading-relaxed">
              {featured.fullBody}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-300 group-hover:text-white">
            READ FULL ARTICLE <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </Link>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl bg-[#0a0a0a] border border-white/10">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                category === c
                  ? "laistung-gradient text-white"
                  : "bg-white/5 text-neutral-300 hover:bg-white/10"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search news & articles..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
          />
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((article) => (
          <Link
            key={article.slug}
            href={`/news/${article.slug}`}
            className="group rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0a] hover:border-white flex flex-col transition-all"
          >
            <div className="relative h-52 w-full overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/75 border border-white/15 text-[10px] font-mono text-neutral-200">
                {article.category}
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center gap-3 text-xs font-mono text-neutral-400 mb-2">
                  <span>{article.listingDate}</span>
                  <span>•</span>
                  <span>{article.location}</span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-white transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-neutral-400 mt-2 line-clamp-3 leading-relaxed">
                  {article.fullBody}
                </p>
              </div>
              <span className="text-xs font-semibold text-neutral-300 group-hover:text-white inline-flex items-center gap-1">
                READ MORE <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
