"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { SITE_CONTACT } from "@/data/workspaceData";

export default function FloatingUtilities() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#171717]/15 bg-[#FAF8F3]/90 text-[#171717] shadow-[0_8px_24px_rgba(23,23,23,0.1)] backdrop-blur-md transition-all duration-300 hover:border-[#B99A5B] hover:bg-[#FAF8F3]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <a
        href={SITE_CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="group inline-flex items-center gap-2 rounded-full border border-[#171717] bg-[#171717] px-4 py-3 text-[13px] font-semibold text-[#F5F1E8] shadow-[0_10px_28px_rgba(23,23,23,0.18)] transition-all duration-300 hover:border-[#B99A5B]"
      >
        <MessageCircle className="h-4 w-4 text-[#B99A5B]" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </a>
    </div>
  );
}
