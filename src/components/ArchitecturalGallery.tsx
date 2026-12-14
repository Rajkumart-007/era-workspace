"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import { GALLERY_IMAGES } from "@/data/imageAssets";

interface GalleryDetail {
  eyebrow: string;
  description: string;
  features: string[];
}

const GALLERY_DETAILS: Record<string, GalleryDetail> = {
  "Reception & Welcome Lounge": {
    eyebrow: "Arrival & Hospitality",
    description:
      "Warm, professional visitor greeting and operational support from the moment your clients step through the doors.",
    features: [
      "Front-desk guest greeting",
      "Mail & parcel reception handling",
      "Welcoming lobby lounge",
    ],
  },
  "Daylight-Filled Coworking Floor": {
    eyebrow: "Flexible Coworking",
    description:
      "Designed for professionals who value flexibility—plug in from thoughtfully lit open desks or collaborative tables.",
    features: [
      "Open architectural lounge & hot desks",
      "High-speed internet & power outlets",
      "Complimentary pantry beverages",
    ],
  },
  "Dedicated Ergonomic Workstations": {
    eyebrow: "Dedicated Desks",
    description:
      "Leave your monitor and daily essentials at a reserved workstation with lockable storage and supportive seating.",
    features: [
      "Reserved personal desk & ergonomic chair",
      "Lockable under-desk storage pedestal",
      "Enterprise-grade Wi-Fi & power backup",
    ],
  },
  "Acoustic Glass Boardroom Suite": {
    eyebrow: "Meeting & Conference",
    description:
      "An acoustically framed glass conference suite suited for executive reviews, investor pitches, and client presentations.",
    features: [
      "Large presentation display",
      "High-speed Wi-Fi & power hub",
      "Acoustic glass enclosure",
    ],
  },
  "Minimalist Pantry & Coffee Bar": {
    eyebrow: "Pantry & Refreshments",
    description:
      "Dedicated refreshment bar stocked with coffee, tea, and filtered water for members and visiting guests.",
    features: [
      "Fresh coffee & tea bar",
      "Filtered drinking water",
      "Member & guest hospitality",
    ],
  },
  "Warm Breakout & Lounge Seating": {
    eyebrow: "Biophilic Architecture",
    description:
      "Indoor greenery, warm architectural surfaces, and indirect lighting crafted to reduce visual fatigue.",
    features: [
      "Relaxed breakout seating",
      "Natural & indirect lighting",
      "Biophilic indoor greenery",
    ],
  },
};

export default function ArchitecturalGallery() {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  const handleTapToggle = (index: number) => {
    setFlippedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {GALLERY_IMAGES.map((item, idx) => {
        const detail = GALLERY_DETAILS[item.caption];
        const isFlipped = flippedIndex === idx;

        return (
          <div
            key={item.src}
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            aria-label={`${item.caption} — toggle details`}
            onClick={() => handleTapToggle(idx)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleTapToggle(idx);
              }
            }}
            className="group h-[370px] cursor-pointer [perspective:1200px] focus:outline-none sm:h-[395px] lg:h-[415px]"
          >
            <div
              className={`relative h-full w-full transition-transform duration-[800ms] [transform-style:preserve-3d] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-200 [@media(hover:hover)]:group-hover:[transform:rotateY(180deg)] ${
                isFlipped ? "[transform:rotateY(180deg)]" : ""
              }`}
            >
              {/* Front Face: Original Image & Title */}
              <figure
                style={{ WebkitBackfaceVisibility: "hidden" }}
                className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] shadow-[0_8px_28px_rgba(23,23,23,0.04)] [backface-visibility:hidden]"
              >
                <div className="relative flex-1 w-full overflow-hidden bg-[#EDE7DA]">
                  <SafeImage
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 border-t border-[#171717]/8 px-5 py-4">
                  <span className="text-[14px] font-semibold text-[#171717]">
                    {item.caption}
                  </span>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B99A5B]" />
                </figcaption>
              </figure>

              {/* Back Face: Location Details */}
              <div
                style={{ WebkitBackfaceVisibility: "hidden" }}
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-[#B99A5B]/45 bg-[#FAF8F3] p-7 shadow-[0_14px_38px_rgba(23,23,23,0.08)] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B99A5B]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
                      {detail?.eyebrow || "ERA Workspace"}
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.14em] text-[#171717]/40">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[1.35rem] font-semibold leading-[1.2] tracking-[-0.02em] text-[#171717]">
                    {item.caption}
                  </h3>

                  <div
                    aria-hidden="true"
                    className="mt-3 h-[2px] w-10 bg-[#B99A5B]"
                  />

                  <p className="mt-4 text-[14px] leading-[1.65] text-[#171717]/78">
                    {detail?.description}
                  </p>
                </div>

                {detail?.features && (
                  <ul className="space-y-2.5 border-t border-[#171717]/10 pt-5">
                    {detail.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[13px] font-medium text-[#171717]/85"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B99A5B]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
