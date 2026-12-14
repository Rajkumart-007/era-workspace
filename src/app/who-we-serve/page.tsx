import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import RevealWrapper from "@/components/RevealWrapper";
import SafeImage from "@/components/SafeImage";
import { WHO_WE_SERVE } from "@/data/workspaceData";

export const metadata: Metadata = {
  title: "Who We Serve",
  description:
    "How ERA Workspace supports startups, freelancers, entrepreneurs, SMEs, enterprises, and remote teams in Salem.",
};

export default function WhoWeServePage() {
  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#171717]">
      <PageHeader
        eyebrow="Who We Serve"
        title="Built for independent builders, growing teams, and enterprises."
        description="Whether you need a calm desk for deep solo work or a managed suite for an expanding organization, ERA Workspace adapts to your stage."
        breadcrumbs={[{ label: "Who We Serve" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHO_WE_SERVE.map((segment) => (
              <RevealWrapper key={segment.id}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#FAF8F3]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <SafeImage
                      src={segment.image}
                      alt={segment.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B99A5B]">
                        {segment.subtitle}
                      </span>
                      <h2 className="mt-1.5 text-[1.3rem] font-semibold text-[#171717]">
                        {segment.title}
                      </h2>
                      <p className="mt-2.5 text-[14px] leading-[1.65] text-[#171717]/75">
                        {segment.description}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {segment.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-center gap-2 text-[13px] text-[#171717]/80"
                          >
                            <Check className="h-3.5 w-3.5 text-[#B99A5B]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-[#171717]/10 pt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171717]/55">
                        Recommended
                      </p>
                      <p className="mt-1 text-[13px] font-medium text-[#171717]">
                        {segment.recommendedSpaces.join(" · ")}
                      </p>
                      <Link
                        href="/book-a-tour"
                        className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#171717] hover:text-[#B99A5B]"
                      >
                        <span>Schedule a Walkthrough</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#B99A5B]" />
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
