"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, ChevronDown, Clock } from "lucide-react";
import {
  BotanicalDivider,
  BotanicalHeartCrest,
} from "./botanical/BotanicalAssets";

interface HeroInvitationCardProps {
  isRevealed?: boolean;
}

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroInvitationCard({
  isRevealed = true,
}: HeroInvitationCardProps) {
  const handleScrollDown = () => {
    const el = document.getElementById("countdown");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      aria-label="Engagement Invitation Card"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#FAF7F2]"
    >
      {/* Full-bleed Painted Watercolor Scenic Background */}
      <Image
        src="/images/hero-scenic-bg.jpg"
        alt="Botanical magnolia and waterfront estate watercolor background"
        fill
        priority
        sizes="(max-width: 430px) 100vw, 430px"
        className="pointer-events-none object-cover object-center select-none"
      />

      {/* Subtle luminous radial wash in the center for effortless serif legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 84% 48% at 50% 44%, rgba(250,247,242,0.88) 0%, rgba(250,247,242,0.62) 60%, rgba(250,247,242,0) 100%)",
        }}
      />

      {/* Soft bottom fade into #FAF7F2 for seamless transition to Countdown */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FAF7F2] to-transparent"
      />

      {/* Delicate Hairline Gold Arch framing the core copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-16 bottom-28 rounded-t-[180px] rounded-b-3xl border border-[#C5A059]/35"
      />

      {/* Card Typography Content — rises slowly & smoothly as the envelope pocket descends */}
      <motion.div
        initial={{ opacity: 1, scale: 0.94, y: 18 }}
        animate={
          isRevealed
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 1, scale: 0.94, y: 18 }
        }
        transition={{
          duration: 1.85,
          delay: isRevealed ? 2.75 : 0,
          ease: SMOOTH_EASE,
        }}
        className="relative z-10 flex w-full flex-col items-center px-8 pt-10 pb-36 text-center"
      >
        <BotanicalHeartCrest className="mb-2.5 h-12 w-16" />

        <p className="font-sans text-[9.5px] font-medium tracking-[0.24em] text-[#232B25]/85 uppercase leading-relaxed">
          Together With Their Families
        </p>

        {/* Small champagne-gold heart divider */}
        <div className="my-2.5 flex w-40 items-center justify-center gap-2">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C5A059]/75" />
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="#C5A059"
            className="h-2.5 w-2.5 shrink-0"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C5A059]/75" />
        </div>

        <p className="font-sans text-[9.5px] font-medium tracking-[0.2em] text-[#232B25]/80 uppercase leading-relaxed">
          Invite you to celebrate their
          <br />
          <span className="font-semibold tracking-[0.26em] text-[#2F4538]">
            Engagement
          </span>
        </p>

        {/* Couple Names */}
        <div className="mt-5 mb-5 flex w-full flex-col items-center">
          <h1 className="font-serif text-[29px] leading-none font-semibold tracking-[0.06em] text-[#2F4538]">
            <span className="text-[21px] font-medium">DR. </span>
            <span className="text-[34px]">M</span>ALAVIKA
          </h1>

          <div className="my-2 flex w-44 items-center justify-center gap-3">
            <div className="h-[1px] flex-1 bg-[#C5A059]/65" />
            <span className="font-serif text-[20px] italic text-[#C5A059]">
              and
            </span>
            <div className="h-[1px] flex-1 bg-[#C5A059]/65" />
          </div>

          <h2 className="font-serif text-[29px] leading-none font-semibold tracking-[0.06em] text-[#2F4538]">
            <span className="text-[21px] font-medium">DR. </span>
            <span className="text-[34px]">V</span>ISHNU
          </h2>
        </div>

        {/* 3-Column Gold-Bordered Event Grid */}
        <div className="mb-4 grid w-full max-w-[320px] grid-cols-3 items-stretch border-y border-[#C5A059]/65 py-3">
          <div className="flex flex-col items-center justify-center gap-1 border-r border-[#C5A059]/55 px-1">
            <Calendar className="h-3.5 w-3.5 text-[#C5A059]" strokeWidth={1.6} />
            <span className="font-sans text-[8.5px] font-semibold tracking-[0.14em] text-[#232B25] uppercase">
              Wednesday
            </span>
          </div>

          <div className="flex flex-col items-center justify-center border-r border-[#C5A059]/55 px-1">
            <span className="font-sans text-[8.5px] font-semibold tracking-[0.22em] text-[#232B25]/80 uppercase">
              January
            </span>
            <span className="text-gold-metallic my-0.5 font-serif text-[38px] leading-none font-bold">
              27
            </span>
            <span className="font-sans text-[9.5px] font-semibold tracking-[0.24em] text-[#232B25]/80">
              2027
            </span>
          </div>

          <div className="flex flex-col items-center justify-center gap-0.5 px-1">
            <Clock className="h-3.5 w-3.5 text-[#C5A059]" strokeWidth={1.6} />
            <span className="font-sans text-[8.5px] font-semibold tracking-[0.14em] text-[#232B25] uppercase">
              Muhurtam
            </span>
            <span className="font-sans text-[7.5px] font-medium tracking-tight text-[#2F4538] whitespace-nowrap">
              9:40 AM – 10:35 AM
            </span>
          </div>
        </div>

        {/* Venue & Lunch Teaser */}
        <p className="font-serif text-[16.5px] italic text-[#232B25]/85">
          Followed by Lunch
        </p>
        <p className="mt-1 font-sans text-[9px] font-semibold tracking-[0.2em] text-[#2F4538]/90 uppercase">
          CSM Hall · Le Méridien Kochi
        </p>

        <BotanicalDivider className="mt-3 w-48" />
      </motion.div>

      {/* Subtle Scroll Down Hint for elderly guests */}
      <motion.button
        type="button"
        onClick={handleScrollDown}
        initial={{ opacity: 0 }}
        animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ opacity: { duration: 0.7, delay: 4.3 } }}
        aria-label="Scroll down to view more details"
        className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#C5A059]/45 bg-[#FAF7F2]/90 px-4 py-1.5 font-sans text-[9.5px] font-semibold tracking-[0.2em] text-[#2F4538] uppercase shadow-sm backdrop-blur-sm transition-colors hover:bg-[#FAF7F2] active:scale-95"
      >
        <span>Scroll Down</span>
        <motion.span
          aria-hidden="true"
          animate={isRevealed ? { y: [0, 3, 0] } : { y: 0 }}
          transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex"
        >
          <ChevronDown className="h-3.5 w-3.5 text-[#7D5E22]" />
        </motion.span>
      </motion.button>
    </section>
  );
}
