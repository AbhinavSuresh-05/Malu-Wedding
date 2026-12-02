"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  BotanicalDivider,
  BotanicalHeartCrest,
} from "./botanical/BotanicalAssets";

interface TimelineEvent {
  time: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  textSide: "left" | "right";
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    time: "9:00 AM",
    title: "Guest Arrival & Welcome",
    subtitle: "Warm greetings & floral welcome",
    imageSrc: "/images/timeline-arrival.jpg",
    imageAlt: "Welcome celebration watercolor glasses",
    textSide: "left",
  },
  {
    time: "9:40 AM – 10:35 AM",
    title: "Auspicious Muhurtam",
    subtitle: "Ring exchange & sacred blessings",
    imageSrc: "/images/timeline-muhurtam.jpg",
    imageAlt: "Gold engagement rings with white magnolias watercolor",
    textSide: "right",
  },
  {
    time: "10:45 AM",
    title: "Blessings & Family Portraits",
    subtitle: "Cherished moments together",
    imageSrc: "/images/timeline-portraits.jpg",
    imageAlt: "White magnolia bouquet watercolor illustration",
    textSide: "left",
  },
  {
    time: "12:30 PM",
    title: "Traditional Engagement Lunch",
    subtitle: "Festive feast at CSM Hall",
    imageSrc: "/images/timeline-lunch.jpg",
    imageAlt: "Gold-rimmed celebration dinner setting watercolor",
    textSide: "right",
  },
];

export function TimelineSection() {
  return (
    <section
      aria-label="Engagement Day Schedule"
      className="bg-[#FAF7F2] px-4 pt-8 pb-12 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65 }}
      >
        <h2 className="font-serif text-[34px] leading-tight font-medium text-[#2F4538]">
          The Day
        </h2>
        <p className="mt-1 font-sans text-[10px] font-semibold tracking-[0.26em] text-[#526658] uppercase">
          Wednesday, 27 January
        </p>

        <div className="mt-4 flex justify-center">
          <BotanicalHeartCrest className="h-10 w-14" />
        </div>
      </motion.div>

      {/* Alternating Vertical Timeline with Hand-Painted Watercolor Vignettes (matching reel 00:18-00:20) */}
      <div className="relative mx-auto mt-8 max-w-[366px]">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-1/2 w-[1.5px] -translate-x-1/2"
          style={{
            background:
              "linear-gradient(180deg, rgba(197,160,89,0.2) 0%, #C5A059 18%, #6B7F71 82%, rgba(197,160,89,0.2) 100%)",
          }}
        />

        <div className="space-y-8">
          {TIMELINE_EVENTS.map((event, idx) => {
            const textOnLeft = event.textSide === "left";
            return (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15, margin: "0px 0px 140px 0px" }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative grid grid-cols-[1fr_28px_1fr] items-center"
              >
                {/* Left Column: Text OR Watercolor Vignette */}
                <div className="flex justify-end pr-3">
                  {textOnLeft ? (
                    <div className="text-right">
                      <span className="font-sans text-[9.5px] font-semibold tracking-[0.14em] text-[#7D5E22] uppercase">
                        {event.time}
                      </span>
                      <h3 className="mt-0.5 font-serif text-[17.5px] leading-snug font-semibold text-[#2F4538]">
                        {event.title}
                      </h3>
                      <p className="mt-0.5 font-serif text-[13px] italic text-[#526658]">
                        {event.subtitle}
                      </p>
                    </div>
                  ) : (
                    <Image
                      src={event.imageSrc}
                      alt={event.imageAlt}
                      width={96}
                      height={96}
                      loading="eager"
                      className="h-24 w-24 object-contain brightness-[1.04] contrast-[1.04] mix-blend-multiply select-none [mask-image:radial-gradient(circle,black_68%,transparent_98%)]"
                    />
                  )}
                </div>

                {/* Central Botanical Heart Node */}
                <div className="relative z-10 flex items-center justify-center">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C5A059]/75 bg-[#FAF7F2] shadow-sm">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="#C5A059"
                      className="h-3 w-3"
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </div>
                </div>

                {/* Right Column: Watercolor Vignette OR Text */}
                <div className="flex justify-start pl-3">
                  {!textOnLeft ? (
                    <div className="text-left">
                      <span className="font-sans text-[9.5px] font-semibold tracking-[0.14em] text-[#7D5E22] uppercase">
                        {event.time}
                      </span>
                      <h3 className="mt-0.5 font-serif text-[17.5px] leading-snug font-semibold text-[#2F4538]">
                        {event.title}
                      </h3>
                      <p className="mt-0.5 font-serif text-[13px] italic text-[#526658]">
                        {event.subtitle}
                      </p>
                    </div>
                  ) : (
                    <Image
                      src={event.imageSrc}
                      alt={event.imageAlt}
                      width={96}
                      height={96}
                      loading="eager"
                      className="h-24 w-24 object-contain brightness-[1.04] contrast-[1.04] mix-blend-multiply select-none [mask-image:radial-gradient(circle,black_68%,transparent_98%)]"
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <BotanicalDivider className="w-60" />
      </div>
    </section>
  );
}
