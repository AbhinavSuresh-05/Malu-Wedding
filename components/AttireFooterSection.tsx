"use client";

import React from "react";
import Image from "next/image";
import { RotateCcw } from "lucide-react";
import { MonogramMV } from "./botanical/BotanicalAssets";
import { SectionScrollCue } from "./SectionScrollCue";

const GUEST_PALETTE = [
  { name: "Wine", sub: "Maroon", hex: "#5E1921" },
  { name: "Muted", sub: "Plum", hex: "#744755" },
  { name: "Royal", sub: "Blue", hex: "#1B3B6B" },
  { name: "Sage", sub: "Green", hex: "#7F8968" },
  { name: "Dusty", sub: "Rose", hex: "#C28787" },
  { name: "Lavender", sub: "", hex: "#BA9BB0" },
  { name: "Champagne", sub: "Beige", hex: "#EBD0AF" },
  { name: "Dusty", sub: "Blue", hex: "#8EA4B8" },
  { name: "Mauve", sub: "Pink", hex: "#CC8C8F" },
  { name: "Antique", sub: "Blush", hex: "#DFABA5" },
] as const;

export function AttireSection() {
  return (
    <section
      id="attire"
      aria-label="Attire and Guest Colour Palette"
      className="relative overflow-hidden bg-[#FAF7F2] pt-2 pb-10 text-center"
    >
      {/* Attire Header */}
      <div className="px-6">
        <h2 className="font-serif text-[36px] leading-tight font-medium text-[#2F4538]">
          Attire
        </h2>
        <p className="mt-1 font-sans text-[12px] font-semibold tracking-[0.2em] text-[#526658] uppercase">
          Traditional / Festive Indian Wear
        </p>
      </div>

      {/* Centered Editorial Watercolor Guest Illustration */}
      <div className="relative mx-auto mt-4 aspect-[4/3] w-full max-w-[390px] transform-gpu">
        <Image
          src="/images/attire-illustration-v2.jpg"
          alt="Watercolor illustration of guests in traditional festive Indian attire under botanical florals"
          fill
          loading="eager"
          sizes="(max-width: 430px) 95vw, 390px"
          className="object-contain object-center brightness-[1.04] contrast-[1.04] mix-blend-multiply select-none [mask-image:radial-gradient(ellipse_92%_92%_at_50%_50%,black_78%,transparent_100%)]"
        />
      </div>

      {/* Guest Colour Palette Guide */}
      <div className="mx-auto mt-6 max-w-[382px] rounded-2xl border border-[#C5A059]/40 bg-[#FAF7F2]/85 px-4 py-7 shadow-[0_8px_28px_-12px_rgba(35,43,37,0.1)]">
        <p className="font-sans text-[11px] font-semibold tracking-[0.24em] text-[#526658] uppercase">
          Engagement
        </p>
        <h3 className="mt-0.5 font-serif text-[30px] leading-tight font-medium italic text-[#2F4538]">
          Guest Colour Palette
        </h3>
        <p className="mt-1 font-sans text-[10px] font-medium tracking-[0.2em] text-[#7D5E22] uppercase">
          A Harmonious Blend of Elegance &amp; Warmth
        </p>

        <p className="mx-auto mt-3 max-w-[310px] font-serif text-[17.5px] leading-relaxed italic text-[#232B25]/90">
          We warmly encourage you to dress in any of these timeless shades to
          celebrate with us
        </p>

        {/* 10 Arched Colour Swatches (5x2 grid) */}
        <div className="mt-5 grid grid-cols-5 gap-x-2 gap-y-4">
          {GUEST_PALETTE.map((swatch) => (
            <div
              key={`${swatch.name}-${swatch.sub}`}
              className="flex flex-col items-center"
            >
              <div
                aria-hidden="true"
                className="h-[68px] w-full max-w-[54px] rounded-t-full border border-[#232B25]/10 shadow-xs"
                style={{
                  backgroundColor: swatch.hex,
                  backgroundImage:
                    "linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 55%, rgba(0,0,0,0.08) 100%)",
                }}
              />
              <span className="mt-1.5 font-serif text-[11.5px] leading-[1.2] font-medium text-[#232B25]">
                {swatch.name}
                {swatch.sub ? (
                  <>
                    <br />
                    {swatch.sub}
                  </>
                ) : null}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Cue into Join Us RSVP */}
      <SectionScrollCue targetId="rsvp" label="RSVP" className="mt-7" />
    </section>
  );
}

interface ClosingFooterProps {
  onReplayEnvelope: () => void;
}

export function ClosingFooter({ onReplayEnvelope }: ClosingFooterProps) {
  return (
    <footer className="relative overflow-hidden bg-[#FAF7F2] pt-6 pb-20 text-center">
      {/* Centered Botanical Wreath & Intertwined Champagne Gold MV Monogram */}
      <div className="mt-4 flex w-full justify-center">
        <div className="relative flex h-72 w-72 transform-gpu items-center justify-center">
          <Image
            src="/images/closing-wreath.jpg"
            alt="Botanical magnolia and olive wreath watercolor"
            fill
            loading="eager"
            sizes="288px"
            className="pointer-events-none object-contain brightness-[1.04] contrast-[1.04] mix-blend-multiply select-none [mask-image:radial-gradient(circle,black_62%,transparent_94%)]"
          />
          <div className="relative z-10 flex w-full max-w-[120px] translate-x-[8px] -translate-y-[4px] flex-col items-center justify-center text-center">
            <MonogramMV className="h-[72px] w-[88px] drop-shadow-[0_1px_2px_rgba(35,43,37,0.12)]" />
            <span className="mt-1 font-sans text-[9.5px] font-semibold tracking-[0.22em] text-[#7D5E22]">
              27.01.2027
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onReplayEnvelope}
        className="mt-4 inline-flex items-center gap-2 font-sans text-[11.5px] font-semibold tracking-[0.18em] text-[#526658] uppercase transition-colors hover:text-[#2F4538]"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Replay Envelope
      </button>
    </footer>
  );
}
