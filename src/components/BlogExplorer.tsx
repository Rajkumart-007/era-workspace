"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import { BLOG_ARTICLES } from "@/data/workspaceData";

export default function BlogExplorer() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(BLOG_ARTICLES.map((a) => a.category))),
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchCat =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, selectedCategory]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#171717]/45" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search blog articles"
            className="w-full rounded-full border border-[#171717]/15 bg-[#FAF8F3] py-3 pl-11 pr-4 text-[14px] text-[#171717] placeholder:text-[#171717]/45 focus:border-[#B99A5B] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full border px-4 py-2 text-[12px] font-semibold transition-colors ${
                selectedCategory === cat
                  ? "border-[#171717] bg-[#171717] text-[#F5F1E8]"
                  : "border-[#171717]/12 bg-[#FAF8F3] text-[#171717]/75 hover:border-[#B99A5B]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] p-10 text-center">
          <p className="text-[16px] font-semibold text-[#171717]">
            No articles match your search.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-4 rounded-full bg-[#171717] px-5 py-2.5 text-[13px] font-semibold text-[#F5F1E8]"
          >
            Show All Articles
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] transition-all duration-300 hover:border-[#B99A5B]/55"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <SafeImage
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B99A5B]">
                    <span>{article.category}</span>
                    <span className="text-[#171717]/30">•</span>
                    <span className="text-[#171717]/60">{article.readTime}</span>
                  </div>
                  <h2 className="mt-2.5 text-[1.35rem] font-semibold leading-[1.25] text-[#171717]">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-[14px] leading-[1.65] text-[#171717]/75">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#171717]/10 pt-4">
                  <Link
                    href={`/blogs/${article.slug}`}
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#171717] hover:text-[#B99A5B]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
