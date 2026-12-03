"use client";

import React from "react";
import Image from "next/image";
import {
  BotanicalDivider,
  BotanicalHeartCrest,
} from "./botanical/BotanicalAssets";
import { SectionScrollCue } from "./SectionScrollCue";

export function BlessingsSection() {
  return (
    <section
      id="blessings"
      aria-label="Family Invitation and Blessings"
      className="relative bg-[#FAF7F2] pt-8 text-center"
    >
      <div className="px-6 pb-4">
        <div className="mb-3 flex justify-center">
          <BotanicalHeartCrest className="h-12 w-16" />
        </div>

        <h2 className="font-serif text-[36px] leading-tight font-medium text-[#2F4538]">
          With Joy &amp; Blessings
        </h2>

        <div className="mx-auto my-4 w-48">
          <BotanicalDivider className="w-full" />
        </div>

        <div className="mx-auto max-w-[348px] space-y-4 font-serif text-[20px] leading-[1.66] text-[#232B25]/90">
          <p>
            With grateful hearts and boundless joy, we warmly welcome our
            beloved family and dear friends to share in a cherished milestone.
          </p>
          <p>
            As Malavika and Vishnu take their first steps toward a
            lifelong journey together, your gracious presence, prayers, and
            blessings mean the world to us.
          </p>
        </div>
      </div>

      {/* Eager-loaded Hand-Painted Botanical Couple Sketch */}
      <div className="relative mx-auto mt-2 aspect-[9/14] w-full max-w-[368px] transform-gpu overflow-hidden">
        <Image
          src="/images/couple-sketch.png"
          alt="Hand-painted watercolor portrait of Malavika and Vishnu framed by white magnolias and eucalyptus"
          fill
          loading="eager"
          sizes="(max-width: 430px) 90vw, 368px"
          className="object-cover object-center brightness-[1.03] contrast-[1.03] mix-blend-multiply select-none [mask-image:radial-gradient(ellipse_90%_90%_at_50%_48%,black_66%,transparent_98%)]"
        />
      </div>

      <div className="px-7 pt-2 pb-4">
        <p className="font-serif text-[21px] italic text-[#2F4538]">
          With love,
          <br />
          <span className="text-[#7D5E22]">
            The Families of Malavika &amp; Vishnu
          </span>
        </p>

        {/* Down Arrow Cue */}
        <SectionScrollCue
          targetId="venue"
          label="The Venue"
          className="mt-6"
        />
      </div>

      {/* Painted Courtyard Fountain Garden Panorama */}
      <div className="relative mt-2 aspect-video w-full transform-gpu overflow-hidden">
        <Image
          src="/images/garden-fountain-panorama.jpg"
          alt="Sunlit stone fountain courtyard garden watercolor painting"
          fill
          loading="eager"
          sizes="(max-width: 430px) 100vw, 430px"
          className="object-cover select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#FAF7F2] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#2F4538] via-[#2F4538]/55 to-transparent"
        />
      </div>
    </section>
  );
}
