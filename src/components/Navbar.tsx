"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Workspace", href: "/workspace" },
  { label: "Solutions", href: "/solutions" },
  { label: "Who We Serve", href: "/who-we-serve" },
  { label: "Amenities", href: "/amenities" },
  { label: "Why Salem", href: "/why-salem" },
  { label: "Blogs", href: "/blogs" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact" },
] as const;

export function EraLogo() {
  return (
    <Link
      href="/"
      aria-label="ERA Workspace Home"
      className="group inline-flex items-center gap-2.5 focus:outline-none"
    >
      {/* Architectural emblem inspired by the ERA Workspace signage */}
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#171717]/15 bg-[#FAF8F3]/90 transition-colors duration-300 group-hover:border-[#B99A5B]/60">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="text-[#171717]"
        >
          <path
            d="M3.5 6.5L19.5 4L20.5 17.5L4.5 20L3.5 6.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 14.5V9.5H11M7.5 12H10.5M13 14.5V9.5H15.2C16.1 9.5 16.6 10 16.6 10.8C16.6 11.5 16.1 12 15.2 12H13M15.1 12L16.8 14.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-bold tracking-[0.14em] text-[#171717]">
          ERA
        </span>
        <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.26em] text-[#171717]/65 transition-colors duration-300 group-hover:text-[#B99A5B]">
          Workspace
        </span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6 sm:pt-5 lg:px-8">
      <div className="pointer-events-auto relative w-full max-w-[1380px]">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-6 ${
            scrolled
              ? "border-[#171717]/12 bg-[#FAF8F3]/85 shadow-[0_12px_36px_rgba(23,23,23,0.08)] backdrop-blur-xl"
              : "border-[#171717]/10 bg-[#FAF8F3]/72 shadow-[0_8px_28px_rgba(23,23,23,0.05)] backdrop-blur-md"
          }`}
        >
          {/* Left: ERA Logo */}
          <div className="shrink-0">
            <EraLogo />
          </div>

          {/* Center: Desktop Links */}
          <ul className="hidden items-center gap-1 xl:flex 2xl:gap-2">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`group relative inline-flex items-center whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 hover:bg-[#171717]/[0.04] hover:text-[#171717] ${
                      isActive ? "text-[#171717]" : "text-[#171717]/75"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`absolute bottom-1 left-3 right-3 h-[1.5px] origin-left bg-[#B99A5B] transition-transform duration-300 ease-out ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right: Book a Tour CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/book-a-tour"
              className="group hidden items-center gap-2 rounded-full border border-[#171717] bg-[#171717] px-5 py-2.5 text-[13px] font-semibold tracking-[0.01em] text-[#F5F1E8] transition-all duration-300 hover:border-[#B99A5B] hover:bg-[#171717]/95 sm:inline-flex"
            >
              <span>Book a Tour</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#B99A5B] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/12 bg-[#FAF8F3]/80 text-[#171717] transition-colors duration-200 hover:border-[#B99A5B]/60 hover:bg-[#FAF8F3] xl:hidden"
            >
              {mobileOpen ? (
                <X className="h-4.5 w-4.5" />
              ) : (
                <Menu className="h-4.5 w-4.5" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Glass Drawer */}
        <div
          className={`xl:hidden overflow-hidden transition-all duration-300 ease-out ${
            mobileOpen
              ? "mt-3 max-h-[540px] opacity-100"
              : "pointer-events-none mt-0 max-h-0 opacity-0"
          }`}
        >
          <div className="rounded-3xl border border-[#171717]/10 bg-[#FAF8F3]/92 p-5 shadow-[0_20px_48px_rgba(23,23,23,0.1)] backdrop-blur-xl">
            <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-4 py-2.5 text-[14px] font-medium text-[#171717]/85 transition-colors duration-200 hover:bg-[#171717]/[0.05] hover:text-[#171717]"
                  >
                    <span>{item.label}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]/0 transition-colors duration-200 group-hover:bg-[#B99A5B]" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-[#171717]/10 pt-4 sm:hidden">
              <Link
                href="/book-a-tour"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-[14px] font-semibold text-[#F5F1E8] transition-colors duration-200 hover:bg-[#171717]/90"
              >
                <span>Book a Tour</span>
                <ArrowUpRight className="h-4 w-4 text-[#B99A5B]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
