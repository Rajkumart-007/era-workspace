import type { Metadata } from "next";
import Link from "next/link";
import {
  Armchair,
  ArrowUpRight,
  Clock,
  Coffee,
  Leaf,
  Printer,
  ShieldCheck,
  Sparkles,
  Users,
  Wifi,
  Zap,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import RevealWrapper from "@/components/RevealWrapper";
import SafeImage from "@/components/SafeImage";
import { AMENITIES, type AmenityItem } from "@/data/workspaceData";

export const metadata: Metadata = {
  title: "Amenities",
  description:
    "Explore the connectivity, ergonomic workstations, acoustic cabins, hospitality, and operational amenities at ERA Workspace.",
};

const ICON_MAP: Record<AmenityItem["iconName"], typeof Wifi> = {
  Wifi,
  Armchair,
  ShieldCheck,
  Coffee,
  Zap,
  Printer,
  Sparkles,
  Users,
  Clock,
  Leaf,
};

export default function AmenitiesPage() {
  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#171717]">
      <PageHeader
        eyebrow="Amenities & Facilities"
        title="Operational polish in every square foot."
        description="Thoughtful infrastructure, acoustic comfort, and warm hospitality designed so your team can arrive and start building immediately."
        breadcrumbs={[{ label: "Amenities" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {AMENITIES.map((amenity) => {
              const Icon = ICON_MAP[amenity.iconName];
              return (
                <RevealWrapper key={amenity.id}>
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#FAF8F3]">
                    {amenity.image && (
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <SafeImage
                          src={amenity.image}
                          alt={amenity.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 25vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#171717]/10 bg-[#F5F1E8]">
                          <Icon className="h-4.5 w-4.5 text-[#B99A5B]" />
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/55">
                          {amenity.category}
                        </span>
                      </div>
                      <h2 className="mt-4 text-[1.12rem] font-semibold text-[#171717]">
                        {amenity.title}
                      </h2>
                      <p className="mt-2 text-[14px] leading-[1.65] text-[#171717]/75">
                        {amenity.description}
                      </p>
                    </div>
                  </article>
                </RevealWrapper>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#171717]/10 bg-[#EDE7DA]/70 p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-[1.4rem] font-semibold text-[#171717]">
                Want to experience the space in person?
              </h2>
              <p className="mt-1 text-[14px] text-[#171717]/75">
                Book a guided tour to inspect our workstations, meeting suites, and lounges.
              </p>
            </div>
            <Link
              href="/book-a-tour"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-[13px] font-semibold text-[#F5F1E8]"
            >
              <span>Book a Tour</span>
              <ArrowUpRight className="h-4 w-4 text-[#B99A5B]" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
