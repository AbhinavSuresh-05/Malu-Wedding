"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  BotanicalDivider,
  IntertwinedRingsInfinity,
} from "./botanical/BotanicalAssets";
import { SectionScrollCue } from "./SectionScrollCue";

interface ForeverTeaserCardProps {
  isRevealed?: boolean;
}

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * First full-viewport cover revealed immediately when the envelope opens.
 * Vertically & horizontally centered romantic calligraphy teaser with
 * intertwined infinity rings and triple cascading scroll arrows.
 */
export function ForeverTeaserCard({
  isRevealed = true,
}: ForeverTeaserCardProps) {
  return (
    <section
      id="forever-cover"
      aria-label="Forever Cover"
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

      {/* Luminous warm-ivory radial wash behind centered teaser copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 88% 48% at 50% 48%, rgba(250,247,242,0.92) 0%, rgba(250,247,242,0.68) 62%, rgba(250,247,242,0) 100%)",
        }}
      />

      {/* Seamless fade at bottom edge so borderless SCROLL cue reads crisply */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF7F2]/95 via-[#FAF7F2]/70 to-transparent"
      />

      {/* Delicate Hairline Gold Arch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-16 bottom-24 rounded-t-[180px] rounded-b-3xl border border-[#C5A059]/40"
      />

      {/* Centered Teaser Copy & Intertwined Infinity Rings */}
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
        className="relative z-10 flex w-full flex-col items-center justify-center px-8 pb-10 text-center"
      >
        <IntertwinedRingsInfinity className="mb-4 h-28 w-48 drop-shadow-[0_4px_12px_rgba(35,43,37,0.08)]" />

        <p className="font-sans text-[12px] font-semibold tracking-[0.26em] text-[#3D5244] uppercase">
          Malavika &amp; Vishnu
        </p>

        <h1 className="mt-4 flex flex-col items-center text-center text-[#2F4538]">
          <span className="font-script text-gold-metallic text-[56px] leading-[0.95] font-normal tracking-wide">
            Forever
          </span>
          <span className="mt-1 font-serif text-[32px] leading-tight font-medium italic tracking-[0.02em] text-[#2F4538]">
            has a nice ring to it
          </span>
        </h1>

        <BotanicalDivider className="mt-6 w-52" />
      </motion.div>

      {/* Triple Pulsing Down Arrow Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.65, delay: 4.1 }}
        className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2"
      >
        <SectionScrollCue targetId="invitation-card" label="View invitation" />
      </motion.div>
    </section>
  );
}
