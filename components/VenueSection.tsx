"use client";

import React from "react";
import Image from "next/image";
import { CalendarPlus, MapPin } from "lucide-react";
import { buildGoogleCalendarUrl, EVENT_DETAILS } from "@/lib/calendar";
import {
  BotanicalDivider,
  VenueCornerFlourish,
} from "./botanical/BotanicalAssets";
import { SectionScrollCue } from "./SectionScrollCue";

export function VenueSection() {
  return (
    <section
      id="venue"
      aria-label="Celebration Venue"
      className="relative w-full overflow-hidden bg-[#2F4538] text-[#FAF7F2]"
    >
      {/* Subtle radial botanical glow inside dark sage canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 22%, rgba(197, 160, 89, 0.12) 0%, transparent 58%)",
        }}
      />

      <div className="relative px-4 pt-8 pb-6">
        {/* Double Hairline Champagne-Gold Border Container */}
        <div className="relative mx-auto rounded-2xl border border-[#C5A059]/70 px-5 py-10 text-center">
          <div className="pointer-events-none absolute inset-2 rounded-xl border border-[#C5A059]/35" />

          {/* Corner Botanical Flourishes */}
          <VenueCornerFlourish className="absolute top-1 left-1" />
          <VenueCornerFlourish className="absolute top-1 right-1" flipX />
          <VenueCornerFlourish className="absolute bottom-1 left-1" flipY />
          <VenueCornerFlourish
            className="absolute right-1 bottom-1"
            flipX
            flipY
          />

          <div className="relative z-10 flex flex-col items-center">
            <h2 className="font-serif text-[38px] leading-tight font-medium text-[#FAF7F2]">
              The Celebration
            </h2>
            <p className="mt-1.5 font-sans text-[11.5px] font-semibold tracking-[0.26em] text-[#DFC388] uppercase">
              Engagement Ceremony
            </p>

            <div className="my-5 w-48">
              <BotanicalDivider className="w-full" light />
            </div>

            <h3 className="font-serif text-[30px] font-semibold tracking-[0.08em] text-[#FAF7F2] uppercase">
              CSM HALL
            </h3>
            <p className="mt-1 font-sans text-[12.5px] font-medium tracking-[0.2em] text-[#DFC388] uppercase">
              Le Méridien Kochi, Ernakulam
            </p>

            <div className="mt-5 flex flex-col items-center gap-1 font-serif text-[19px] leading-relaxed italic text-[#FAF7F2]/95">
              <span>Wednesday, 27 January 2027</span>
              <span>Muhurtam: 9:40 AM – 10:35 AM</span>
              <span>Followed by Lunch</span>
            </div>

            {/* Interactive Zero-Cost Action Buttons */}
            <div className="mt-7 flex w-full flex-col items-center gap-3.5">
              <a
                href={EVENT_DETAILS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full max-w-[260px] items-center justify-center gap-2 rounded-full border border-[#DFC388]/60 bg-[#FAF7F2] px-6 py-3.5 font-sans text-[12px] font-semibold tracking-[0.18em] text-[#2F4538] uppercase shadow-md transition-all hover:bg-[#EFECE6] active:scale-[0.98]"
              >
                <MapPin className="h-4 w-4 text-[#C5A059]" />
                Find on Map
              </a>

              <a
                href={buildGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full max-w-[260px] items-center justify-center gap-2 rounded-full border border-[#DFC388]/75 bg-[#C5A059] px-6 py-3.5 font-sans text-[12px] font-semibold tracking-[0.18em] text-[#232B25] uppercase shadow-md transition-all hover:bg-[#DFC388] active:scale-[0.98]"
              >
                <CalendarPlus className="h-4 w-4" />
                Save the Date
              </a>
            </div>

            {/* Down Arrow Cue */}
            <SectionScrollCue
              targetId="countdown"
              label="Countdown"
              dark
              className="mt-7"
            />
          </div>
        </div>
      </div>

      {/* Botanical floral garland bridging #2F4538 into #FAF7F2 Countdown */}
      <div className="relative mt-2 aspect-video w-full transform-gpu overflow-hidden">
        <Image
          src="/images/botanical-sage-transition.jpg"
          alt="White magnolia and eucalyptus botanical garland transition"
          fill
          loading="eager"
          sizes="(max-width: 430px) 100vw, 430px"
          className="object-cover select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#2F4538] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FAF7F2] to-transparent"
        />
      </div>
    </section>
  );
}
