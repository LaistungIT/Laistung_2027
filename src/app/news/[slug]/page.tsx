import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Layers, MapPin } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/news";
import { SITE_META } from "@/data/site";
import { LightboxGallery } from "@/components/ui/LightboxGallery";

export async function generateStaticParams() {
  return NEWS_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: { canonical: `${SITE_META.url}/news/${article.slug}` },
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      images: [article.image],
    },
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedArticles = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const galleryItems = article.galleryImages.map((src, i) => ({
    src,
    caption: `${article.title} — Visual ${i + 1}`,
    isAuthentic: true,
    location: article.location,
  }));

  return (
    <div className="bg-black text-white pt-24 lg:pt-28">
      <article className="max-w-5xl mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-10">
        <div className="space-y-5">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-400 hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to News &amp; Insights</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-400">
            <span className="px-2.5 py-1 rounded bg-white/10 border border-white/25 text-white">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-neutral-300" />
              Published: {article.publishedDate} (Listed {article.listingDate})
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-neutral-300" />
              {article.location}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
            {article.title}
          </h1>
        </div>

        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/15">
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        <div className="p-7 sm:p-10 rounded-2xl bg-black text-white border-t border-white/10 space-y-6">
          <p className="text-base sm:text-lg leading-relaxed text-neutral-200">
            {article.fullBody}
          </p>

          <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/projects/${article.relatedProjectSlug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg laistung-gradient text-xs sm:text-sm font-semibold text-white"
            >
              <Layers className="w-4 h-4" />
              <span>View Full Project Case Study</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="text-xs font-semibold text-white hover:text-white"
            >
              Enquire About Similar Solutions →
            </Link>
          </div>
        </div>

        {galleryItems.length > 1 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Article Image Gallery</h2>
            <LightboxGallery images={galleryItems} columns={3} />
          </div>
        )}
      </article>

      {/* Related Articles */}
      <section className="py-14 bg-[#050505] border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-white mb-6">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/news/${rel.slug}`}
                className="group rounded-xl overflow-hidden border border-white/10 bg-black hover:border-white transition-all"
              >
                <div className="relative h-36 w-full">
                  <Image src={rel.image} alt={rel.title} fill className="object-cover" />
                </div>
                <div className="p-4 space-y-2">
                  <div className="text-[11px] font-mono text-neutral-300">{rel.publishedDate}</div>
                  <h3 className="text-sm font-bold text-white group-hover:text-white line-clamp-2">
                    {rel.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
