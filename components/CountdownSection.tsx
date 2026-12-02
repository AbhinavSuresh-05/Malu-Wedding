"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { EVENT_DETAILS } from "@/lib/calendar";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isReached: boolean;
}

function calculateTimeRemaining(): TimeRemaining {
  const targetMs = new Date(EVENT_DETAILS.targetIsoIst).getTime();
  const diff = Math.max(0, targetMs - Date.now());

  if (diff === 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isReached: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isReached: false };
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    const syncTimer = window.setTimeout(() => {
      setTimeLeft(calculateTimeRemaining());
    }, 0);
    const interval = window.setInterval(() => {
      setTimeLeft(calculateTimeRemaining());
    }, 1000);
    return () => {
      window.clearTimeout(syncTimer);
      window.clearInterval(interval);
    };
  }, []);

  const units = [
    {
      label: "Days",
      value: timeLeft ? String(timeLeft.days) : "--",
    },
    {
      label: "Hours",
      value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--",
    },
    {
      label: "Minutes",
      value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--",
    },
    {
      label: "Seconds",
      value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--",
    },
  ];

  return (
    <section
      id="countdown"
      aria-label="Countdown to Engagement"
      className="bg-[#FAF7F2] px-4 pt-8 pb-10 text-center"
    >
      <h2 className="font-serif text-[34px] leading-tight font-medium text-[#2F4538]">
        Countdown
      </h2>
      <p className="mt-1 font-serif text-[17px] italic text-[#526658]">
        Until 27 January 2027
      </p>

      {/* Eager-decoded Painted Rectangular Botanical & Mosaic Frame */}
      <div className="relative mx-auto mt-6 aspect-[3/4] w-full max-w-[356px] transform-gpu overflow-hidden">
        <Image
          src="/images/countdown-frame.jpg"
          alt="Botanical magnolia and mosaic tile border frame"
          fill
          loading="eager"
          sizes="(max-width: 430px) 88vw, 356px"
          className="pointer-events-none object-contain brightness-[1.04] contrast-[1.04] mix-blend-multiply select-none [mask-image:radial-gradient(ellipse_94%_94%_at_50%_50%,black_80%,transparent_100%)]"
        />

        {/* Strictly inset inside the clear inner mosaic window */}
        <div className="absolute inset-x-[21%] top-[23%] bottom-[23%] z-10 flex flex-col items-center justify-evenly py-1">
          {timeLeft?.isReached ? (
            <div className="px-2">
              <p className="font-serif text-xl italic text-[#2F4538]">
                The Auspicious Day Has Arrived
              </p>
              <p className="mt-2 font-sans text-[9.5px] tracking-[0.2em] text-[#7D5E22] uppercase">
                27 January 2027 · Kochi
              </p>
            </div>
          ) : (
            units.map((unit, idx) => (
              <React.Fragment key={unit.label}>
                <div className="flex flex-col items-center leading-none">
                  <span className="font-serif text-[32px] leading-none font-semibold tracking-wide text-[#2F4538] tabular-nums">
                    {unit.value}
                  </span>
                  <span className="mt-0.5 font-serif text-[13px] leading-none italic text-[#526658]">
                    {unit.label}
                  </span>
                </div>
                {idx < units.length - 1 && (
                  <div className="h-[1px] w-8 bg-[#C5A059]/45" />
                )}
              </React.Fragment>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
