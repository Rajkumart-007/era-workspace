"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import WorkspaceCard from "@/components/WorkspaceCard";
import {
  WORKSPACE_CATEGORIES,
  WORKSPACES,
  type WorkspaceCategory,
} from "@/data/workspaceData";

export default function WorkspaceExplorer({
  initialCategory = "All",
}: {
  initialCategory?: string;
}) {
  const validInitial = WORKSPACE_CATEGORIES.includes(
    initialCategory as WorkspaceCategory
  )
    ? initialCategory
    : "All";

  const [selectedCategory, setSelectedCategory] =
    useState<string>(validInitial);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", ...WORKSPACE_CATEGORIES];

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WORKSPACES.filter((ws) => {
      const matchCat =
        selectedCategory === "All" || ws.category === selectedCategory;
      const matchSearch =
        !q ||
        ws.title.toLowerCase().includes(q) ||
        ws.tagline.toLowerCase().includes(q) ||
        ws.description.toLowerCase().includes(q) ||
        ws.features.some((f) => f.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#171717]/45" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search offices, desks, or features..."
            aria-label="Search workspaces"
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
            No workspaces match your current filter.
          </p>
          <p className="mt-1.5 text-[14px] text-[#171717]/65">
            Reset your search or explore all workspace categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-5 rounded-full bg-[#171717] px-5 py-2.5 text-[13px] font-semibold text-[#F5F1E8]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ws) => (
            <WorkspaceCard key={ws.slug} workspace={ws} />
          ))}
        </div>
      )}
    </div>
  );
}
