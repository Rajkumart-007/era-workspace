import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import type { WorkspaceItem } from "@/data/workspaceData";

export default function WorkspaceCard({
  workspace,
}: {
  workspace: WorkspaceItem;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] shadow-[0_8px_28px_rgba(23,23,23,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B99A5B]/55 hover:shadow-[0_18px_42px_rgba(23,23,23,0.08)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDE7DA]">
        <SafeImage
          src={workspace.image}
          alt={workspace.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-[#171717]/10 bg-[#FAF8F3]/88 px-3 py-1 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171717]">
            {workspace.category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="text-[1.25rem] font-semibold tracking-[-0.02em] text-[#171717]">
            {workspace.title}
          </h3>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#171717]/72">
            {workspace.tagline}
          </p>

          <div className="mt-4 rounded-2xl border border-[#171717]/8 bg-[#F5F1E8]/70 px-3.5 py-2.5 text-[12px] text-[#171717]/75">
            <span className="font-semibold text-[#171717]">
              {workspace.capacityLabel}
            </span>
            <span className="mx-2 text-[#171717]/30">•</span>
            <span>{workspace.pricingNote}</span>
          </div>

          <ul className="mt-4 space-y-2">
            {workspace.features.slice(0, 3).map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2 text-[13px] text-[#171717]/78"
              >
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B99A5B]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#171717]/8 pt-5">
          <Link
            href={`/workspace/${workspace.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#171717]/15 bg-[#F5F1E8] px-4 py-2.5 text-[13px] font-semibold text-[#171717] transition-colors duration-200 hover:border-[#B99A5B] hover:bg-[#FAF8F3]"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/booking?space=${encodeURIComponent(workspace.title)}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#171717] px-4 py-2.5 text-[13px] font-semibold text-[#F5F1E8] transition-colors duration-200 hover:bg-[#171717]/90"
          >
            <span>Enquire</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#B99A5B]" />
          </Link>
        </div>
      </div>
    </article>
  );
}
