"use client";

import React, { useEffect, useRef, useState } from "react";
import { ambientAudio } from "@/lib/audio";
import { AttireFooterSection } from "./AttireFooterSection";
import { AudioToggle } from "./AudioToggle";
import { BlessingsSection } from "./BlessingsSection";
import { CountdownSection } from "./CountdownSection";
import { EnvelopeIntro } from "./EnvelopeIntro";
import { HeroInvitationCard } from "./HeroInvitationCard";
import { TimelineSection } from "./TimelineSection";
import { VenueSection } from "./VenueSection";

export function InvitationExperience({
  hasCustomAudio = false,
}: {
  hasCustomAudio?: boolean;
}) {
  const [isOpening, setIsOpening] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const revealTimerRef = useRef<number | null>(null);

  useEffect(() => {
    // Buffer MP3 right away so tapping envelope starts music immediately on mobile
    ambientAudio.preload(hasCustomAudio);

    return () => {
      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current);
      }
      ambientAudio.destroy();
    };
  }, [hasCustomAudio]);

  const handleOpenEnvelope = () => {
    if (isOpening || isRevealed) return;
    setIsOpening(true);

    // Call start synchronously in tap handler for mobile Chrome/Safari audio policy
    void ambientAudio.start(hasCustomAudio).then((started) => {
      setIsAudioPlaying(started);
    });

    revealTimerRef.current = window.setTimeout(() => {
      setIsRevealed(true);
    }, 4850);
  };

  const handleToggleAudio = () => {
    if (isAudioPlaying) {
      ambientAudio.pause();
      setIsAudioPlaying(false);
    } else {
      void ambientAudio.resume().then((resumed) => {
        setIsAudioPlaying(resumed);
      });
    }
  };

  const handleReplayEnvelope = () => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    setIsRevealed(false);
    setIsOpening(false);
  };

  return (
    <div className="relative flex min-h-dvh w-full justify-center bg-[#EFECE6]">
      {/* Seamless Envelope Overlay */}
      {!isRevealed && (
        <EnvelopeIntro isOpening={isOpening} onOpen={handleOpenEnvelope} />
      )}

      {/* Main Mobile-First Centered Canvas (390px–430px primary) */}
      <main
        aria-hidden={!isRevealed}
        inert={!isRevealed}
        className={`relative z-10 min-h-dvh w-full max-w-[430px] overflow-x-hidden bg-[#FAF7F2] shadow-2xl ${
          !isRevealed ? "h-dvh overflow-hidden" : ""
        }`}
      >
        {/* Section 1: Full-Bleed Scenic Watercolor Hero Invitation */}
        <HeroInvitationCard isRevealed={isOpening || isRevealed} />

        {/* Section 2: Live Botanical Countdown */}
        <CountdownSection />

        {/* Section 3: Family Invitation, Couple Sketch & Courtyard Panorama */}
        <BlessingsSection />

        {/* Section 4: Dark Sage Venue Card & Waterfront Panorama */}
        <VenueSection />

        {/* Section 5: Muhurtam & Event Schedule Timeline */}
        <TimelineSection />

        {/* Section 6: Attire, Guest Colour Palette & Closing MV Wreath */}
        <AttireFooterSection onReplayEnvelope={handleReplayEnvelope} />
      </main>

      {/* Floating Bottom-Right Glassmorphic Audio Toggle */}
      {isRevealed && (
        <div className="pointer-events-none fixed bottom-5 left-1/2 z-40 flex w-full max-w-[430px] -translate-x-1/2 justify-end px-4">
          <div className="pointer-events-auto">
            <AudioToggle
              isPlaying={isAudioPlaying}
              onToggle={handleToggleAudio}
            />
          </div>
        </div>
      )}
    </div>
  );
}
