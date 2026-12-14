import type { Metadata } from "next";
import { Check } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import EnquiryForm from "@/components/EnquiryForm";
import SafeImage from "@/components/SafeImage";
import { EVENT_SPACES } from "@/data/workspaceData";

export const metadata: Metadata = {
  title: "Event & Training Spaces",
  description:
    "Event halls, seminar spaces, and corporate training rooms for workshops and townhalls at ERA Workspace.",
};

export default function EventSpacesPage() {
  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#171717]">
      <PageHeader
        eyebrow="Event & Training Spaces"
        title="Curated spaces for seminars, workshops, and corporate gatherings."
        description="Adaptable architectural layouts with front-desk hospitality, AV readiness, and flexible seating configurations."
        breadcrumbs={[{ label: "Event Spaces" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              {EVENT_SPACES.map((space) => (
                <article
                  key={space.slug}
                  className="overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#FAF8F3]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <SafeImage
                      src={space.image}
                      alt={space.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B99A5B]">
                        {space.type}
                      </span>
                      <span className="text-[12px] font-medium text-[#171717]/65">
                        {space.capacityLabel}
                      </span>
                    </div>
                    <h2 className="mt-2 text-[1.4rem] font-semibold text-[#171717]">
                      {space.title}
                    </h2>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#171717]/75">
                      {space.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {space.setupOptions.map((opt) => (
                        <span
                          key={opt}
                          className="rounded-full border border-[#171717]/12 bg-[#F5F1E8] px-3 py-1 text-[12px] font-medium text-[#171717]/80"
                        >
                          {opt}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {space.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2 text-[13px] text-[#171717]/80"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#B99A5B]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <EnquiryForm
                  type="event"
                  title="Corporate Event & Training Enquiry"
                  subtitle="Share your event format, preferred dates, and seating requirements."
                  submitLabel="Send Event Enquiry"
                  spaceOptions={EVENT_SPACES.map((s) => s.title)}
                  showDateAndTime
                  showDuration
                  durationOptions={["Half Day", "Full Day", "Multi-Day"]}
                  showTeamSize
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
