import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import FaqAccordion from "@/components/FaqAccordion";
import { FAQS } from "@/data/workspaceData";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Searchable frequently asked questions about ERA Workspace memberships, tours, meeting rooms, and facilities.",
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#171717]">
      <PageHeader
        eyebrow="Frequently Asked Questions"
        title="Everything you need to know before visiting."
        description="Search our most common questions on workspace plans, guided tours, meeting rooms, and on-site amenities."
        breadcrumbs={[{ label: "FAQ" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1040px] px-5 sm:px-8">
          <FaqAccordion items={FAQS} searchable />

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#171717]/10 bg-[#EDE7DA]/70 p-7 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-[1.2rem] font-semibold text-[#171717]">
                Still have a specific question?
              </h2>
              <p className="mt-1 text-[14px] text-[#171717]/75">
                Reach out to our team directly or schedule a tour.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-[13px] font-semibold text-[#F5F1E8]"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4 text-[#B99A5B]" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
