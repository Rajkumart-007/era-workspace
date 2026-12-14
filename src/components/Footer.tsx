import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { EraLogo } from "@/components/Navbar";
import { SITE_CONTACT } from "@/data/workspaceData";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Workspace", href: "/workspace" },
  { label: "Solutions", href: "/solutions" },
  { label: "Meeting Rooms", href: "/meeting-rooms" },
  { label: "Event Spaces", href: "/event-spaces" },
];

const COMPANY_LINKS = [
  { label: "Who We Serve", href: "/who-we-serve" },
  { label: "Amenities", href: "/amenities" },
  { label: "Why Salem", href: "/why-salem" },
  { label: "About Us", href: "/about-us" },
  { label: "Blogs", href: "/blogs" },
];

const ACTION_LINKS = [
  { label: "Book a Tour", href: "/book-a-tour" },
  { label: "Booking Flow", href: "/booking" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#171717]/10 bg-[#EDE7DA]/65 text-[#171717]">
      <div className="mx-auto w-full max-w-[1380px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <EraLogo />
            <p className="mt-5 max-w-sm text-[14px] leading-[1.7] text-[#171717]/75">
              A modern architectural workspace in Salem designed to help
              professionals, entrepreneurs, and businesses work smarter, connect
              better, and grow faster.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/book-a-tour"
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-[13px] font-semibold text-[#F5F1E8] transition-colors hover:bg-[#171717]/90"
              >
                <span>Book a Tour</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#B99A5B]" />
              </Link>
              <a
                href={SITE_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#171717]/18 bg-[#FAF8F3] px-5 py-2.5 text-[13px] font-semibold text-[#171717] transition-colors hover:border-[#B99A5B]"
              >
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
                Spaces
              </h2>
              <ul className="mt-4 space-y-2.5">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-[#171717]/80 transition-colors hover:text-[#171717]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
                Company
              </h2>
              <ul className="mt-4 space-y-2.5">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-[#171717]/80 transition-colors hover:text-[#171717]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
                Enquire
              </h2>
              <ul className="mt-4 space-y-2.5">
                {ACTION_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-[#171717]/80 transition-colors hover:text-[#171717]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/55">
              Visit & Contact
            </h2>
            <ul className="mt-4 space-y-3 text-[14px] text-[#171717]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B99A5B]" />
                <span>{SITE_CONTACT.addressLine}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B99A5B]" />
                <a
                  href={`mailto:${SITE_CONTACT.email}`}
                  className="hover:text-[#171717]"
                >
                  {SITE_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B99A5B]" />
                <span>{SITE_CONTACT.phoneDisplay}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#171717]/10 pt-8 text-[12px] text-[#171717]/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ERA Workspace. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/faq" className="hover:text-[#171717]">
              FAQ
            </Link>
            <Link href="/contact" className="hover:text-[#171717]">
              Contact
            </Link>
            <Link href="/book-a-tour" className="hover:text-[#171717]">
              Schedule a Visit
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
