import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import EnquiryForm from "@/components/EnquiryForm";
import { SITE_CONTACT } from "@/data/workspaceData";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to ERA Workspace in Salem for office enquiries, tours, meeting rooms, or directions.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F5F1E8] text-[#171717]">
      <PageHeader
        eyebrow="Contact Us"
        title="Connect with the ERA Workspace team."
        description="Have questions about private offices, dedicated desks, or meeting suites? Send an enquiry or reach us directly."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] p-7">
                <h2 className="text-[1.25rem] font-semibold text-[#171717]">
                  Workspace Details
                </h2>
                <p className="mt-1.5 text-[12px] text-[#171717]/55">
                  Editable contact placeholders — update with verified Salem address & phone.
                </p>

                <ul className="mt-6 space-y-4 text-[14px] text-[#171717]/80">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#B99A5B]" />
                    <span>{SITE_CONTACT.addressLine}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#B99A5B]" />
                    <a
                      href={`mailto:${SITE_CONTACT.email}`}
                      className="hover:text-[#171717]"
                    >
                      {SITE_CONTACT.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#B99A5B]" />
                    <span>{SITE_CONTACT.phoneDisplay}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#B99A5B]" />
                    <span>{SITE_CONTACT.hours}</span>
                  </li>
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={SITE_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-[13px] font-semibold text-[#F5F1E8]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#B99A5B]" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                  <Link
                    href="/book-a-tour"
                    className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#F5F1E8] px-5 py-2.5 text-[13px] font-semibold text-[#171717] hover:border-[#B99A5B]"
                  >
                    <span>Book a Tour</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-[#171717]/10 bg-[#EDE7DA]/70 p-7">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B99A5B]">
                  Location & Directions
                </span>
                <h3 className="mt-1.5 text-[1.1rem] font-semibold text-[#171717]">
                  Salem, Tamil Nadu
                </h3>
                <p className="mt-2 text-[13px] leading-[1.65] text-[#171717]/75">
                  Embed your verified Google Maps coordinates or directions link here once the exact street address is finalized.
                </p>
                <a
                  href="https://maps.google.com/?q=Salem,Tamil+Nadu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#171717] hover:text-[#B99A5B]"
                >
                  <span>Open Salem on Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#B99A5B]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                type="contact"
                title="Send Us a Message"
                subtitle="Share your enquiry and our team will respond during business hours."
                submitLabel="Send Message"
                showTeamSize
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
