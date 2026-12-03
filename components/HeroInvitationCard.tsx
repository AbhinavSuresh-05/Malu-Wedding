"use client";

import React from "react";
import Image from "next/image";
import { Calendar, Clock } from "lucide-react";
import {
  BotanicalDivider,
  BotanicalHeartCrest,
} from "./botanical/BotanicalAssets";
import { SectionScrollCue } from "./SectionScrollCue";

export function HeroInvitationCard() {
  return (
    <section
      id="invitation-card"
      aria-label="Engagement Invitation Card"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#FAF7F2]"
    >
      {/* Full-bleed Painted Watercolor Scenic Background */}
      <Image
        src="/images/hero-scenic-bg.jpg"
        alt="Botanical magnolia and waterfront estate watercolor background"
        fill
        loading="eager"
        sizes="(max-width: 430px) 100vw, 430px"
        className="pointer-events-none object-cover object-center select-none"
      />

      {/* Luminous radial wash in the center for effortless elder readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 52% at 50% 45%, rgba(250,247,242,0.92) 0%, rgba(250,247,242,0.7) 62%, rgba(250,247,242,0) 100%)",
        }}
      />

      {/* Top & bottom soft fades for seamless scroll transitions */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#FAF7F2] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF7F2]/95 via-[#FAF7F2]/70 to-transparent"
      />

      {/* Delicate Hairline Gold Arch framing the core copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-12 bottom-24 rounded-t-[185px] rounded-b-3xl border border-[#C5A059]/38"
      />

      {/* Card Typography Content — comfortably scaled for elders */}
      <div className="relative z-10 flex w-full flex-col items-center px-6 pt-10 pb-28 text-center">
        <BotanicalHeartCrest className="mb-2.5 h-13 w-18" />

        <p className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#232B25]/90 uppercase leading-relaxed">
          Together With Their Families
        </p>

        {/* Small champagne-gold heart divider */}
        <div className="my-2.5 flex w-44 items-center justify-center gap-2">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C5A059]/75" />
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="#C5A059"
            className="h-3 w-3 shrink-0"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C5A059]/75" />
        </div>

        <p className="font-sans text-[11px] font-medium tracking-[0.18em] text-[#232B25]/85 uppercase leading-relaxed">
          Invite you to celebrate their
          <br />
          <span className="mt-0.5 inline-block text-[15.5px] font-bold tracking-[0.26em] text-[#2F4538]">
            Engagement
          </span>
        </p>

        {/* Couple Names */}
        <div className="mt-5 mb-5 flex w-full flex-col items-center">
          <h2 className="font-serif text-[32px] leading-none font-semibold tracking-[0.05em] text-[#2F4538]">
            <span className="text-[23px] font-medium">DR. </span>
            <span className="text-[38px]">M</span>ALAVIKA
          </h2>

          <div className="my-2 flex w-48 items-center justify-center gap-3">
            <div className="h-[1px] flex-1 bg-[#C5A059]/65" />
            <span className="font-serif text-[23px] italic text-[#7D5E22]">
              and
            </span>
            <div className="h-[1px] flex-1 bg-[#C5A059]/65" />
          </div>

          <h2 className="font-serif text-[32px] leading-none font-semibold tracking-[0.05em] text-[#2F4538]">
            <span className="text-[23px] font-medium">DR. </span>
            <span className="text-[38px]">V</span>ISHNU
          </h2>
        </div>

        {/* 3-Column Gold-Bordered Event Grid */}
        <div className="mb-4 grid w-full max-w-[356px] grid-cols-[1fr_0.82fr_1.18fr] items-stretch border-y border-[#C5A059]/70 py-3.5">
          <div className="flex flex-col items-center justify-center gap-1.5 border-r border-[#C5A059]/55 px-1">
            <Calendar className="h-4 w-4 text-[#C5A059]" strokeWidth={1.7} />
            <span className="font-sans text-[10px] font-semibold tracking-[0.12em] text-[#232B25] uppercase">
              Wednesday
            </span>
          </div>

          <div className="flex flex-col items-center justify-center border-r border-[#C5A059]/55 px-1">
            <span className="font-sans text-[10px] font-semibold tracking-[0.18em] text-[#232B25]/85 uppercase">
              January
            </span>
            <span className="text-gold-metallic my-0.5 font-serif text-[44px] leading-none font-bold">
              27
            </span>
            <span className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#232B25]/85">
              2027
            </span>
          </div>

          <div className="flex flex-col items-center justify-center gap-1 px-1">
            <Clock className="h-4 w-4 text-[#C5A059]" strokeWidth={1.7} />
            <span className="font-sans text-[10px] font-semibold tracking-[0.12em] text-[#232B25] uppercase">
              Muhurtam
            </span>
            <span className="font-sans text-[9.5px] font-semibold tracking-tight text-[#2F4538] whitespace-nowrap">
              9:40 AM – 10:35 AM
            </span>
          </div>
        </div>

        {/* Venue & Lunch Teaser */}
        <p className="font-serif text-[19px] italic text-[#232B25]/90">
          Followed by Lunch
        </p>
        <p className="mt-1.5 font-sans text-[13px] font-bold tracking-[0.16em] text-[#2F4538] uppercase">
          CSM Hall · Le Méridien Kochi
        </p>

        <BotanicalDivider className="mt-3 w-52" />
      </div>

      {/* Down Arrow Cue */}
      <div className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2">
        <SectionScrollCue targetId="blessings" label="Blessings" />
      </div>
    </section>
  );
}
