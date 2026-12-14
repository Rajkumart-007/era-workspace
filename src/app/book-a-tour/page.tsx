import type { Metadata } from "next";
import { Check } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import EnquiryForm from "@/components/EnquiryForm";
import SafeImage from "@/components/SafeImage";
import { WORKSPACES } from "@/data/workspaceData";
import { PAGE_FEATURE_IMAGES } from "@/data/imageAssets";

export const metadata: Metadata = {
  title: "Book a Tour",
  description:
    "Schedule a guided walkthrough of ERA Workspace in Salem to explore private offices, dedicated desks, and meeting suites.",
};

const TOUR_EXPECTATIONS = [
  "Walk through open coworking floors, private offices, and acoustic glass meeting rooms.",
  "Discuss team size, seating configurations, and flexible membership options.",
  "Experience the lighting, ergonomics, and reception hospitality firsthand.",
];

export default function BookATourPage() {
  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#171717]">
      <PageHeader
        eyebrow="Guided Walkthrough"
        title="Book a tour of ERA Workspace."
        description="Choose a preferred date and time slot to visit the space in person and discuss the right setup for your work."
        breadcrumbs={[{ label: "Book a Tour" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#171717]/10">
                <SafeImage
                  src={PAGE_FEATURE_IMAGES.bookATour.url}
                  alt={PAGE_FEATURE_IMAGES.bookATour.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] p-7">
                <h2 className="text-[1.2rem] font-semibold text-[#171717]">
                  What to expect on your visit
                </h2>
                <ul className="mt-4 space-y-3">
                  {TOUR_EXPECTATIONS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#171717]/78"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#B99A5B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                type="tour"
                title="Schedule Your Visit"
                subtitle="Select your preferred date, time slot, and workspace interest. Our team will confirm your appointment."
                submitLabel="Request Tour"
                spaceOptions={WORKSPACES.map((w) => w.title)}
                showDateAndTime
                showTeamSize
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
