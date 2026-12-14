import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import EnquiryForm from "@/components/EnquiryForm";
import SafeImage from "@/components/SafeImage";
import { MEETING_ROOMS } from "@/data/workspaceData";

export const metadata: Metadata = {
  title: "Meeting & Conference Rooms",
  description:
    "Acoustic glass boardrooms, strategy conference rooms, and discussion pods available for enquiry at ERA Workspace.",
};

export default function MeetingRoomsPage() {
  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#171717]">
      <PageHeader
        eyebrow="Meeting & Conference Rooms"
        title="Acoustic rooms built for decisive conversations."
        description="Host board meetings, client pitches, interviews, and team sprints in thoughtfully lit, AV-ready suites."
        breadcrumbs={[{ label: "Meeting Rooms" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              {MEETING_ROOMS.map((room) => (
                <article
                  id={room.slug}
                  key={room.slug}
                  className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] sm:grid-cols-12"
                >
                  <div className="relative aspect-[16/10] sm:col-span-5 sm:aspect-auto">
                    <SafeImage
                      src={room.image}
                      alt={room.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 35vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 sm:col-span-7">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B99A5B]">
                      {room.type}
                    </span>
                    <h2 className="mt-1 text-[1.25rem] font-semibold text-[#171717]">
                      {room.title}
                    </h2>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#171717]/75">
                      {room.description}
                    </p>
                    <p className="mt-3 text-[12px] font-semibold text-[#171717]/75">
                      {room.capacityLabel} · {room.pricingNote}
                    </p>
                    <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {room.facilities.map((fac) => (
                        <li
                          key={fac}
                          className="flex items-center gap-2 text-[12.5px] text-[#171717]/80"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#B99A5B]" />
                          <span>{fac}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 border-t border-[#171717]/10 pt-4">
                      <Link
                        href="/meeting-hall/360"
                        className="inline-flex items-center gap-2 rounded-full border border-[#171717] bg-[#171717] px-5 py-2.5 text-[12.5px] font-semibold text-[#F5F1E8] transition-colors hover:border-[#B99A5B]"
                      >
                        <span>View Meeting Hall in 360°</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#B99A5B]" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <EnquiryForm
                  type="meeting-room"
                  title="Request a Meeting Room"
                  subtitle="Select your preferred room, date, and duration. Our team will confirm slot availability."
                  submitLabel="Enquire for Room"
                  spaceOptions={MEETING_ROOMS.map((r) => r.title)}
                  showDateAndTime
                  showDuration
                  durationOptions={["1 Hour", "2 Hours", "Half Day", "Full Day"]}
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
