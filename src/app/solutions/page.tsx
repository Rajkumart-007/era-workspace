import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import RevealWrapper from "@/components/RevealWrapper";
import SafeImage from "@/components/SafeImage";
import { WORKSPACES } from "@/data/workspaceData";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Private offices, managed offices, coworking, dedicated desks, flexible workspace, enterprise suites, and virtual office solutions.",
};

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#171717]">
      <PageHeader
        eyebrow="Workspace Solutions"
        title="Flexible workplace formats tailored to your team."
        description="From individual dedicated desks to turnkey managed offices and enterprise suites, choose a solution that adapts to your operational rhythm."
        breadcrumbs={[{ label: "Solutions" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1380px] space-y-8 px-5 sm:px-8 lg:px-12">
          {WORKSPACES.map((item, idx) => (
            <RevealWrapper key={item.slug}>
              <article className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] lg:grid-cols-12">
                <div
                  className={`relative aspect-[16/10] lg:col-span-5 lg:aspect-auto ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                  <div>
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B99A5B]">
                      0{idx + 1} · {item.category}
                    </span>
                    <h2 className="mt-2.5 text-[1.6rem] font-semibold tracking-[-0.02em] text-[#171717] sm:text-[1.9rem]">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-[15px] leading-[1.7] text-[#171717]/75">
                      {item.description}
                    </p>
                    <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {item.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-[13px] text-[#171717]/80"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B99A5B]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#171717]/10 pt-5">
                    <Link
                      href={`/workspace/${item.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#F5F1E8] px-5 py-2.5 text-[13px] font-semibold text-[#171717] hover:border-[#B99A5B]"
                    >
                      <span>Explore Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/booking?space=${encodeURIComponent(item.title)}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-[13px] font-semibold text-[#F5F1E8]"
                    >
                      <span>Enquire Now</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#B99A5B]" />
                    </Link>
                  </div>
                </div>
              </article>
            </RevealWrapper>
          ))}
        </div>
      </section>
    </main>
  );
}
