"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import type { MeetingRoomItem } from "@/data/workspaceData";

function MeetingRoomCard({ room }: { room: MeetingRoomItem }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#F5F1E8]/75 transition-all duration-300 hover:-translate-y-1 hover:border-[#B99A5B]/55">
      <Link
        href={`/meeting-rooms#${room.slug}`}
        className="flex flex-1 flex-col focus:outline-none"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDE7DA]">
          <SafeImage
            src={room.image}
            alt={room.title}
            fill
            sizes="(max-width: 768px) 310px, (max-width: 1024px) 360px, 390px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-6 pb-4">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B99A5B]">
            {room.type}
          </span>
          <h3 className="mt-1.5 text-[1.2rem] font-semibold text-[#171717]">
            {room.title}
          </h3>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#171717]/72">
            {room.description}
          </p>
          <ul className="mt-4 space-y-1.5">
            {room.facilities.slice(0, 3).map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-[13px] text-[#171717]/78"
              >
                <Check className="h-3.5 w-3.5 shrink-0 text-[#B99A5B]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Link>
      <div className="border-t border-[#171717]/8 px-6 py-4">
        <Link
          href="/meeting-hall/360"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#171717] bg-[#171717] px-4 py-2.5 text-[12.5px] font-semibold text-[#F5F1E8] transition-colors duration-200 hover:border-[#B99A5B] hover:bg-[#171717]/92"
        >
          <span>View Meeting Hall in 360°</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#B99A5B]" />
        </Link>
      </div>
    </article>
  );
}

export default function MeetingRoomMarquee({
  rooms,
}: {
  rooms: MeetingRoomItem[];
}) {
  return (
    <div
      className="workspace-marquee-viewport relative mt-10 overflow-x-auto no-scrollbar md:overflow-hidden"
      aria-label="Meeting and conference rooms carousel"
    >
      {/* Subtle warm-ivory edge fades matching #FAF8F3 section background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 bg-gradient-to-r from-[#FAF8F3] to-transparent md:block lg:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-[#FAF8F3] to-transparent md:block lg:w-20"
      />

      <div className="meeting-marquee-track flex w-max py-2">
        {/* Primary track: 3 unique rooms on mobile; repeated 2x in first half on md+ to span wide viewports */}
        <div className="flex shrink-0 gap-6 pr-6">
          {rooms.map((room) => (
            <div
              key={room.slug}
              className="w-[310px] shrink-0 snap-start sm:w-[360px] lg:w-[390px]"
            >
              <MeetingRoomCard room={room} />
            </div>
          ))}
          {rooms.map((room) => (
            <div
              key={`${room.slug}-pad`}
              aria-hidden="true"
              className="hidden w-[310px] shrink-0 sm:w-[360px] md:block lg:w-[390px]"
            >
              <MeetingRoomCard room={room} />
            </div>
          ))}
        </div>

        {/* Duplicated second half for seamless infinite -50% loop on md+ */}
        <div
          aria-hidden="true"
          className="hidden shrink-0 gap-6 pr-6 md:flex"
        >
          {rooms.map((room) => (
            <div
              key={`${room.slug}-dup-1`}
              className="w-[310px] shrink-0 sm:w-[360px] lg:w-[390px]"
            >
              <MeetingRoomCard room={room} />
            </div>
          ))}
          {rooms.map((room) => (
            <div
              key={`${room.slug}-dup-2`}
              className="w-[310px] shrink-0 sm:w-[360px] lg:w-[390px]"
            >
              <MeetingRoomCard room={room} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
