"use client";

import { useState, useMemo } from "react";
import { ChevronDown, Search } from "lucide-react";
import type { FaqItem } from "@/data/workspaceData";

interface FaqAccordionProps {
  items: FaqItem[];
  searchable?: boolean;
}

export default function FaqAccordion({
  items,
  searchable = false,
}: FaqAccordionProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((item) => item.category)))],
    [items]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [items, query, selectedCategory]);

  return (
    <div className="space-y-6">
      {searchable && (
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#171717]/45" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              aria-label="Search frequently asked questions"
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
      )}

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] p-8 text-center">
          <p className="text-[15px] font-medium text-[#171717]">
            No matching questions found.
          </p>
          <p className="mt-1 text-[13px] text-[#171717]/65">
            Try clearing your search or contact our team directly.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[#171717]/10 overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#FAF8F3]">
          {filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="px-6 py-5 sm:px-8">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <div>
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B99A5B]">
                      {item.category}
                    </span>
                    <span className="text-[16px] font-semibold text-[#171717] sm:text-[17px]">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#171717]/65 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#B99A5B]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 pr-8 text-[14px] leading-[1.7] text-[#171717]/75 sm:text-[15px]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
