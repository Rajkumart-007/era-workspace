import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Globe, GraduationCap, Train } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import RevealWrapper from "@/components/RevealWrapper";
import SafeImage from "@/components/SafeImage";
import { PAGE_FEATURE_IMAGES } from "@/data/imageAssets";

export const metadata: Metadata = {
  title: "Why Salem",
  description:
    "Discover why Salem is an emerging regional business hub in Tamil Nadu and how ERA Workspace supports teams building here.",
};

const SALEM_PILLARS = [
  {
    icon: Train,
    title: "Regional Connectivity",
    description:
      "Salem sits along key road and rail corridors connecting major Tamil Nadu and South Indian commercial centers, making regional travel practical for teams and clients.",
  },
  {
    icon: Globe,
    title: "Diversified Business Base",
    description:
      "Home to established textile, steel, agriculture, manufacturing, and expanding IT and professional service enterprises creating steady B2B demand.",
  },
  {
    icon: GraduationCap,
    title: "Academic & Talent Ecosystem",
    description:
      "Surrounded by engineering, management, and arts institutions that continuously nurture skilled graduates entering modern digital and operational roles.",
  },
  {
    icon: Compass,
    title: "Balanced Operating Environment",
    description:
      "Teams gain focused workdays without metro-scale commute fatigue while maintaining access to executive-grade office infrastructure.",
  },
];

export default function WhySalemPage() {
  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#171717]">
      <PageHeader
        eyebrow="Why Salem"
        title="A grounded regional hub for modern businesses."
        description="Salem combines established industrial heritage, regional connectivity, and growing professional talent—supported by executive workspace standards at ERA."
        breadcrumbs={[{ label: "Why Salem" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#171717]/10 lg:col-span-6">
              <SafeImage
                src={PAGE_FEATURE_IMAGES.whySalem.url}
                alt={PAGE_FEATURE_IMAGES.whySalem.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B99A5B]">
                Location Advantage
              </span>
              <h2 className="mt-2.5 text-[1.8rem] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[2.2rem]">
                Metro-grade workspace standards without metro friction.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#171717]/78">
                As companies adopt distributed and regional operating models,
                Salem offers a practical base for branch offices, founder-led
                ventures, and remote specialists. ERA Workspace bridges the gap
                between traditional commercial leases and modern, hospitality-led
                offices.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/book-a-tour"
                  className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-[13px] font-semibold text-[#F5F1E8]"
                >
                  <span>Visit ERA in Salem</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B99A5B]" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#FAF8F3] px-6 py-3 text-[13px] font-semibold text-[#171717] hover:border-[#B99A5B]"
                >
                  <span>Request Location Details</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SALEM_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <RevealWrapper key={item.title}>
                  <div className="h-full rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] p-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#171717]/10 bg-[#F5F1E8]">
                      <Icon className="h-4.5 w-4.5 text-[#B99A5B]" />
                    </div>
                    <h3 className="mt-4 text-[1.1rem] font-semibold text-[#171717]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#171717]/75">
                      {item.description}
                    </p>
                  </div>
                </RevealWrapper>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
