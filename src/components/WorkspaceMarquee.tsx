"use client";

import WorkspaceCard from "@/components/WorkspaceCard";
import type { WorkspaceItem } from "@/data/workspaceData";

interface WorkspaceMarqueeProps {
  workspaces: WorkspaceItem[];
}

export default function WorkspaceMarquee({
  workspaces,
}: WorkspaceMarqueeProps) {
  const items = workspaces.slice(0, 7);

  return (
    <div
      className="workspace-marquee-viewport relative mt-10 overflow-x-auto no-scrollbar md:overflow-hidden"
      aria-label="Featured workspaces carousel"
    >
      {/* Subtle warm-cream edge fades on tablet/desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 bg-gradient-to-r from-[#F5F1E8] to-transparent md:block lg:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-[#F5F1E8] to-transparent md:block lg:w-20"
      />

      <div className="workspace-marquee-track flex w-max py-2">
        {/* Primary 7-card track */}
        <div className="flex shrink-0 gap-6 pr-6">
          {items.map((ws) => (
            <div
              key={ws.slug}
              className="w-[310px] shrink-0 snap-start sm:w-[360px] lg:w-[390px]"
            >
              <WorkspaceCard workspace={ws} />
            </div>
          ))}
        </div>

        {/* Duplicated track for seamless infinite right-to-left looping on md+ */}
        <div
          aria-hidden="true"
          className="hidden shrink-0 gap-6 pr-6 md:flex"
        >
          {items.map((ws) => (
            <div
              key={`${ws.slug}-duplicate`}
              className="w-[310px] shrink-0 sm:w-[360px] lg:w-[390px]"
            >
              <WorkspaceCard workspace={ws} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
