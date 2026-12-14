import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import EnquiryForm from "@/components/EnquiryForm";
import SafeImage from "@/components/SafeImage";
import { WORKSPACES } from "@/data/workspaceData";

export function generateStaticParams() {
  return WORKSPACES.map((ws) => ({ slug: ws.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const workspace = WORKSPACES.find((w) => w.slug === slug);
  if (!workspace) return { title: "Workspace Not Found" };
  return {
    title: workspace.title,
    description: workspace.tagline,
  };
}

export default async function WorkspaceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const workspace = WORKSPACES.find((w) => w.slug === slug);
  if (!workspace) notFound();

  return (
    <main className="min-h-screen bg-[#F5F1E8] pt-32 text-[#171717] sm:pt-36">
      <div className="mx-auto w-full max-w-[1380px] px-5 pb-20 sm:px-8 lg:px-12">
        <Breadcrumbs
          items={[
            { label: "Workspace", href: "/workspace" },
            { label: workspace.title },
          ]}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#EDE7DA]">
              <SafeImage
                src={workspace.image}
                alt={workspace.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </div>

            <div className="mt-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#171717]/10 bg-[#FAF8F3] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171717]/80">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
                {workspace.category}
              </span>
              <h1 className="mt-4 text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.8rem]">
                {workspace.title}
              </h1>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#171717]/80">
                {workspace.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#171717]/10 bg-[#FAF8F3] p-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/55">
                    Configuration
                  </span>
                  <p className="mt-1 text-[14px] font-semibold text-[#171717]">
                    {workspace.capacityLabel}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#171717]/10 bg-[#FAF8F3] p-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/55">
                    Pricing
                  </span>
                  <p className="mt-1 text-[14px] font-semibold text-[#171717]">
                    {workspace.pricingNote}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#171717]/10 bg-[#FAF8F3] p-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/55">
                    Availability
                  </span>
                  <p className="mt-1 text-[14px] font-semibold text-[#171717]">
                    {workspace.availabilityNote}
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] p-6">
                  <h2 className="text-[1.05rem] font-semibold text-[#171717]">
                    Included Facilities
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {workspace.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[14px] text-[#171717]/80"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B99A5B]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] p-6">
                  <h2 className="text-[1.05rem] font-semibold text-[#171717]">
                    Ideal For
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {workspace.idealFor.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] text-[#171717]/80"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B99A5B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/workspace"
                  className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#FAF8F3] px-5 py-2.5 text-[13px] font-semibold text-[#171717] hover:border-[#B99A5B]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Workspaces</span>
                </Link>
                <Link
                  href={`/booking?space=${encodeURIComponent(workspace.title)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-[13px] font-semibold text-[#F5F1E8]"
                >
                  <span>Open Full Booking Flow</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#B99A5B]" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <EnquiryForm
                type="workspace"
                title={`Enquire about ${workspace.title}`}
                subtitle="Request current suite availability, custom layouts, or a guided walkthrough."
                submitLabel="Request Availability"
                defaultSpace={workspace.title}
                showTeamSize
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
