import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import RevealWrapper from "@/components/RevealWrapper";
import SafeImage from "@/components/SafeImage";
import { GALLERY_IMAGES } from "@/data/imageAssets";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about ERA Workspace's mission, vision, architectural philosophy, and workspace standards in Salem.",
};

const VALUES = [
  {
    title: "Architectural Clarity",
    description:
      "Every surface, sightline, and lighting fixture is chosen to create calm focus rather than visual noise.",
  },
  {
    title: "Hospitality-First Operations",
    description:
      "A workplace should feel welcoming to your guests and effortless for your team every single day.",
  },
  {
    title: "Flexible Ambition",
    description:
      "We structure memberships and managed suites to grow alongside founders, SMEs, and regional teams.",
  },
];

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#171717]">
      <PageHeader
        eyebrow="About ERA Workspace"
        title="An architectural home for modern work in Salem."
        description="ERA Workspace was conceived to elevate everyday work—combining warm spatial design, acoustic privacy, and reliable operations."
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <RevealWrapper>
              <div className="h-full rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] p-8 sm:p-10">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B99A5B]">
                  Our Mission
                </span>
                <h2 className="mt-3 text-[1.6rem] font-semibold tracking-[-0.02em] text-[#171717]">
                  Empowering professionals and businesses to do their best work.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#171717]/78">
                  We remove the friction of setting up and maintaining an office
                  so founders, remote specialists, and enterprise teams can focus
                  on building ideas, serving clients, and growing faster.
                </p>
              </div>
            </RevealWrapper>

            <RevealWrapper delay={0.08}>
              <div className="h-full rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] p-8 sm:p-10">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B99A5B]">
                  Our Vision
                </span>
                <h2 className="mt-3 text-[1.6rem] font-semibold tracking-[-0.02em] text-[#171717]">
                  Setting the benchmark for workspace design in emerging hubs.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#171717]/78">
                  Great work should not require relocating to a congested metro.
                  ERA brings thoughtful architecture, acoustic privacy, and
                  curated community directly to Salem.
                </p>
              </div>
            </RevealWrapper>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUES.map((val) => (
              <div
                key={val.title}
                className="rounded-3xl border border-[#171717]/10 bg-[#EDE7DA]/60 p-7"
              >
                <h3 className="text-[1.15rem] font-semibold text-[#171717]">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#171717]/75">
                  {val.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B99A5B]">
                  Space Gallery
                </span>
                <h2 className="mt-2 text-[1.8rem] font-semibold text-[#171717]">
                  Inside ERA Workspace
                </h2>
              </div>
              <Link
                href="/book-a-tour"
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-[13px] font-semibold text-[#F5F1E8]"
              >
                <span>Walk the Space</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#B99A5B]" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {GALLERY_IMAGES.map((item) => (
                <div
                  key={item.src}
                  className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#171717]/10"
                >
                  <SafeImage
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
