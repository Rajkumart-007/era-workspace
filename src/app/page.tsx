import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import IntroOverlay from "@/components/IntroOverlay";
import RevealWrapper from "@/components/RevealWrapper";
import WorkspaceMarquee from "@/components/WorkspaceMarquee";
import MeetingRoomMarquee from "@/components/MeetingRoomMarquee";
import FaqAccordion from "@/components/FaqAccordion";
import ArchitecturalGallery from "@/components/ArchitecturalGallery";
import {
  AMENITIES,
  FAQS,
  MEETING_ROOMS,
  SAMPLE_TESTIMONIALS,
  WORKSPACE_CATEGORIES,
  WORKSPACES,
} from "@/data/workspaceData";

const WHY_ERA_PILLARS = [
  {
    icon: Building2,
    title: "Architectural Calm",
    description:
      "Warm cream stone, natural timber tones, and soft indirect lighting engineered to reduce visual fatigue and elevate focus.",
  },
  {
    icon: ShieldCheck,
    title: "Turnkey Reliability",
    description:
      "Enterprise-grade connectivity, power backup, climate control, and front-desk reception handled seamlessly every day.",
  },
  {
    icon: Layers,
    title: "Scalable Formats",
    description:
      "Begin with a flexible desk or expand into private and managed suites without disruptive office fit-outs or lock-ins.",
  },
  {
    icon: Compass,
    title: "Built for Salem",
    description:
      "Bringing metro-grade executive workspace standards to professionals, startups, and enterprises growing in Salem.",
  },
];

export default function HomePage() {
  return (
    <main className="relative bg-[#F5F1E8] text-[#171717]">
      <IntroOverlay />
      {/* 1. Preserved Cinematic Scroll-Driven Hero */}
      <HeroSection />

      {/* 2. Workspace Categories */}
      <section className="border-t border-[#171717]/10 bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <RevealWrapper>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/65">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
                  Workspace Categories
                </span>
                <h2 className="mt-3 text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[2.6rem]">
                  Environments shaped around how you work.
                </h2>
              </div>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#171717] transition-colors hover:text-[#B99A5B]"
              >
                <span>Explore all solutions</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {WORKSPACE_CATEGORIES.map((category, idx) => (
                <Link
                  key={category}
                  href={`/workspace?category=${encodeURIComponent(category)}`}
                  className="group flex items-center justify-between rounded-2xl border border-[#171717]/10 bg-[#F5F1E8]/75 p-5 transition-all duration-300 hover:border-[#B99A5B]/60 hover:bg-[#FAF8F3]"
                >
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#B99A5B]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1 text-[1.1rem] font-semibold text-[#171717]">
                      {category}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#171717]/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B99A5B]" />
                </Link>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* 3. Featured Spaces */}
      <section className="border-t border-[#171717]/10 bg-[#F5F1E8] py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <RevealWrapper>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/65">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
                  Featured Spaces
                </span>
                <h2 className="mt-3 text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[2.6rem]">
                  Designed for focus, presence, and team momentum.
                </h2>
              </div>
              <Link
                href="/workspace"
                className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#FAF8F3] px-5 py-2.5 text-[13px] font-semibold text-[#171717] transition-colors hover:border-[#B99A5B]"
              >
                <span>View All Workspaces</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <WorkspaceMarquee workspaces={WORKSPACES} />
          </RevealWrapper>
        </div>
      </section>

      {/* 4. Meeting & Conference Rooms */}
      <section className="border-t border-[#171717]/10 bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <RevealWrapper>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/65">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
                  Meeting & Event Spaces
                </span>
                <h2 className="mt-3 text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[2.6rem]">
                  Boardrooms and seminar spaces built for high-trust conversations.
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/meeting-rooms"
                  className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-[13px] font-semibold text-[#F5F1E8] transition-colors hover:bg-[#171717]/90"
                >
                  <span>Meeting Rooms</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#B99A5B]" />
                </Link>
                <Link
                  href="/event-spaces"
                  className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#F5F1E8] px-5 py-2.5 text-[13px] font-semibold text-[#171717] transition-colors hover:border-[#B99A5B]"
                >
                  <span>Event Spaces</span>
                </Link>
              </div>
            </div>

            <MeetingRoomMarquee rooms={MEETING_ROOMS} />
          </RevealWrapper>
        </div>
      </section>

      {/* 5. Amenities & Benefits */}
      <section className="border-t border-[#171717]/10 bg-[#F5F1E8] py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <RevealWrapper>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/65">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
                  Amenities & Infrastructure
                </span>
                <h2 className="mt-3 text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[2.5rem]">
                  Every operational detail handled quietly in the background.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#171717]/75">
                  From redundant enterprise Wi-Fi and acoustic glass partitions to
                  pantry hospitality and front-desk reception, ERA Workspace lets
                  you focus purely on your work.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/amenities"
                    className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-[13px] font-semibold text-[#F5F1E8] transition-colors hover:bg-[#171717]/90"
                  >
                    <span>Explore All Amenities</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B99A5B]" />
                  </Link>
                  <Link
                    href="/who-we-serve"
                    className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#FAF8F3] px-5 py-3 text-[13px] font-semibold text-[#171717] transition-colors hover:border-[#B99A5B]"
                  >
                    <Users className="h-3.5 w-3.5 text-[#B99A5B]" />
                    <span>Who We Serve</span>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {AMENITIES.slice(0, 6).map((amenity) => (
                  <div
                    key={amenity.id}
                    className="rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] p-6"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B99A5B]">
                      {amenity.category}
                    </span>
                    <h3 className="mt-2 text-[1.08rem] font-semibold text-[#171717]">
                      {amenity.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.6] text-[#171717]/72">
                      {amenity.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* 6. Why ERA Workspace */}
      <section className="border-t border-[#171717]/10 bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <RevealWrapper>
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/65">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
                Why ERA Workspace
              </span>
              <h2 className="mt-3 text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[2.6rem]">
                Crafted for ambitious teams building in Salem.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_ERA_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-3xl border border-[#171717]/10 bg-[#F5F1E8]/70 p-6"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#171717]/10 bg-[#FAF8F3] text-[#171717]">
                      <Icon className="h-5 w-5 text-[#B99A5B]" />
                    </div>
                    <h3 className="mt-5 text-[1.1rem] font-semibold text-[#171717]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#171717]/72">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* 7. Architectural Gallery */}
      <section className="border-t border-[#171717]/10 bg-[#F5F1E8] py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <RevealWrapper>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/65">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
                  Inside ERA Workspace
                </span>
                <h2 className="mt-3 text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[2.5rem]">
                  Architectural Gallery
                </h2>
              </div>
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#171717] hover:text-[#B99A5B]"
              >
                <span>Our story & philosophy</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <ArchitecturalGallery />
          </RevealWrapper>
        </div>
      </section>

      {/* 8. Member Feedback (Sample) */}
      <section className="border-t border-[#171717]/10 bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <RevealWrapper>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/65">
                  <Sparkles className="h-3.5 w-3.5 text-[#B99A5B]" />
                  Community Perspectives (Sample)
                </span>
                <h2 className="mt-3 text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[2.5rem]">
                  What teams value most.
                </h2>
              </div>
              <p className="text-[12px] text-[#171717]/55">
                Editable sample testimonials — replace with verified member quotes.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {SAMPLE_TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="flex flex-col justify-between rounded-3xl border border-[#171717]/10 bg-[#F5F1E8]/75 p-7"
                >
                  <p className="text-[15px] leading-[1.7] text-[#171717]/85">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-6 border-t border-[#171717]/10 pt-4">
                    <p className="text-[13px] font-semibold text-[#171717]">
                      {item.authorLabel}
                    </p>
                    <p className="text-[12px] text-[#171717]/60">
                      {item.roleLabel}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* 9. FAQs Preview */}
      <section className="border-t border-[#171717]/10 bg-[#F5F1E8] py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <RevealWrapper>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/65">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
                  Frequently Asked
                </span>
                <h2 className="mt-3 text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[2.4rem]">
                  Clear answers before you visit.
                </h2>
                <p className="mt-4 text-[14px] leading-[1.7] text-[#171717]/72">
                  Explore memberships, tour scheduling, and meeting room enquiries.
                </p>
                <Link
                  href="/faq"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#FAF8F3] px-5 py-2.5 text-[13px] font-semibold text-[#171717] transition-colors hover:border-[#B99A5B]"
                >
                  <span>View All FAQs</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion items={FAQS.slice(0, 4)} />
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* 10. Final Booking CTA */}
      <section className="border-t border-[#171717]/10 bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <RevealWrapper>
            <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-[#171717]/12 bg-[#EDE7DA]/70 p-8 sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
                  Experience ERA In Person
                </span>
                <h2 className="mt-3 text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[2.6rem]">
                  Ready to walk the space and find your ideal setup?
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#171717]/75">
                  Schedule a guided tour or start a workspace enquiry for your team.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/book-a-tour"
                  className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 text-[14px] font-semibold text-[#F5F1E8] transition-colors hover:bg-[#171717]/90"
                >
                  <span>Book a Tour</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B99A5B]" />
                </Link>
                <Link
                  href="/booking"
                  className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-[#FAF8F3] px-6 py-3.5 text-[14px] font-semibold text-[#171717] transition-colors hover:border-[#B99A5B]"
                >
                  <span>Start Booking Enquiry</span>
                </Link>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>
    </main>
  );
}
