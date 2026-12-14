import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import BookingFlowClient from "@/components/BookingFlowClient";

export const metadata: Metadata = {
  title: "Booking Enquiry",
  description:
    "Select a workspace or meeting room, preferred date and duration, and submit a booking enquiry at ERA Workspace.",
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ space?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#171717]">
      <PageHeader
        eyebrow="Booking Flow"
        title="Configure your workspace or room enquiry."
        description="Choose your preferred space, schedule, and team details. Our team will follow up directly to confirm availability."
        breadcrumbs={[{ label: "Booking" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <BookingFlowClient initialSpace={params.space} />
        </div>
      </section>
    </main>
  );
}
