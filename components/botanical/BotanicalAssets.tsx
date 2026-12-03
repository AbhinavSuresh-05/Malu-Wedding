"use client";

import React from "react";

/**
 * Deterministic gold-dust speckles & subtle SVG paper grain overlay
 * matching the watercolor cardstock aesthetic of the physical invitation.
 */
const GOLD_SPECKLES = [
  { cx: 36, cy: 148, r: 1.1, o: 0.45 },
  { cx: 52, cy: 192, r: 0.8, o: 0.55 },
  { cx: 28, cy: 265, r: 1.4, o: 0.35 },
  { cx: 64, cy: 310, r: 0.9, o: 0.5 },
  { cx: 44, cy: 398, r: 1.2, o: 0.4 },
  { cx: 78, cy: 432, r: 0.7, o: 0.6 },
  { cx: 31, cy: 485, r: 1.5, o: 0.3 },
  { cx: 55, cy: 525, r: 0.9, o: 0.45 },
  { cx: 348, cy: 132, r: 1.2, o: 0.4 },
  { cx: 365, cy: 178, r: 0.8, o: 0.55 },
  { cx: 342, cy: 235, r: 1.3, o: 0.38 },
  { cx: 374, cy: 295, r: 0.9, o: 0.48 },
  { cx: 356, cy: 368, r: 1.1, o: 0.42 },
  { cx: 369, cy: 448, r: 1.4, o: 0.36 },
  { cx: 332, cy: 512, r: 0.8, o: 0.52 },
  { cx: 92, cy: 112, r: 0.8, o: 0.4 },
  { cx: 304, cy: 96, r: 1.0, o: 0.42 },
  { cx: 118, cy: 618, r: 1.1, o: 0.35 },
  { cx: 286, cy: 598, r: 0.9, o: 0.48 },
  { cx: 198, cy: 58, r: 0.7, o: 0.35 },
];

export function PaperTextureOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.42]"
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <filter id="ivory-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect
          width="100%"
          height="100%"
          filter="url(#ivory-paper-grain)"
          opacity="0.065"
        />
      </svg>
    </div>
  );
}

export function GoldDustLayer({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 660"
      fill="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      preserveAspectRatio="none"
    >
      {GOLD_SPECKLES.map((dot, i) => (
        <circle
          key={i}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          fill="#C5A059"
          opacity={dot.o}
        />
      ))}
    </svg>
  );
}

/**
 * Tall rounded-top champagne-gold arch frame matching invite.jpeg
 */
export function GoldArchFrame() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 380 650"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-3 h-[calc(100%-24px)] w-[calc(100%-24px)] z-10"
    >
      <defs>
        <linearGradient id="champagneGoldArch" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DFC388" />
          <stop offset="32%" stopColor="#C5A059" />
          <stop offset="65%" stopColor="#9E7C3B" />
          <stop offset="100%" stopColor="#D8B976" />
        </linearGradient>
      </defs>
      {/* Outer primary champagne gold arch */}
      <path
        d="M 190 3 C 86 3 3 86 3 190 L 3 475 C 3 570 86 647 190 647 C 294 647 377 570 377 475 L 377 190 C 377 86 294 3 190 3 Z"
        stroke="url(#champagneGoldArch)"
        strokeWidth="1.8"
        opacity="0.92"
      />
      {/* Subtle inner hairline arch */}
      <path
        d="M 190 9 C 90 9 9 90 9 190 L 9 475 C 9 566 90 641 190 641 C 290 641 371 566 371 475 L 371 190 C 371 90 290 9 190 9 Z"
        stroke="url(#champagneGoldArch)"
        strokeWidth="0.65"
        opacity="0.48"
      />
    </svg>
  );
}

/**
 * Lush layered white magnolia blossom + olive/eucalyptus leaves + gold-leaf sprigs
 */
export function FloralCornerCluster({
  position = "top-left",
  className = "",
  variant = "primary",
}: {
  position?: "top-left" | "bottom-right" | "top-right" | "bottom-left";
  className?: string;
  variant?: "primary" | "subtle";
}) {
  const transformClass =
    position === "bottom-right"
      ? "rotate-180"
      : position === "top-right"
        ? "-scale-x-100"
        : position === "bottom-left"
          ? "-scale-y-100"
          : "";

  const isSubtle = variant === "subtle";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 240"
      fill="none"
      className={`pointer-events-none select-none ${transformClass} ${className}`}
    >
      <defs>
        <radialGradient id={`petalOuter-${position}`} cx="45%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F6F1E7" />
          <stop offset="100%" stopColor="#E4D9C5" />
        </radialGradient>
        <radialGradient id={`petalInner-${position}`} cx="50%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="75%" stopColor="#FAF6EE" />
          <stop offset="100%" stopColor="#EADFC9" />
        </radialGradient>
        <linearGradient id={`sageDark-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B5445" />
          <stop offset="100%" stopColor="#24382C" />
        </linearGradient>
        <linearGradient id={`sageSoft-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8CA092" />
          <stop offset="100%" stopColor="#5D7263" />
        </linearGradient>
        <linearGradient id={`sageMist-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C8D1CA" />
          <stop offset="100%" stopColor="#94A499" />
        </linearGradient>
      </defs>

      {/* Misty background pale-sage foliage */}
      <g opacity={isSubtle ? 0.55 : 0.72}>
        <path
          d="M 10 180 C 12 145 25 110 42 82"
          stroke="#96A59B"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M 18 165 C 2 152 0 132 10 118 C 24 128 28 148 18 165 Z"
          fill={`url(#sageMist-${position})`}
        />
        <path
          d="M 30 142 C 16 125 18 104 32 92 C 44 106 42 128 30 142 Z"
          fill={`url(#sageMist-${position})`}
        />
        <path
          d="M 118 24 C 138 14 162 12 184 20 C 168 34 142 36 118 24 Z"
          fill={`url(#sageMist-${position})`}
        />
        <path
          d="M 142 42 C 162 34 185 38 202 52 C 182 60 160 56 142 42 Z"
          fill={`url(#sageMist-${position})`}
        />
      </g>

      {!isSubtle && (
        <>
          {/* Gold-leaf fine sprig & berries */}
          <g opacity="0.9">
            <path
              d="M 55 130 C 78 112 104 92 124 68"
              stroke="#C5A059"
              strokeWidth="1.05"
              strokeLinecap="round"
            />
            <circle cx="110" cy="84" r="2.6" fill="#DFC388" />
            <circle cx="122" cy="70" r="2.2" fill="#C5A059" />
            <circle cx="96" cy="96" r="2.1" fill="#C5A059" />
            <ellipse
              cx="88"
              cy="112"
              rx="6"
              ry="2.5"
              transform="rotate(-35 88 112)"
              fill="#C5A059"
              opacity="0.82"
            />
            <ellipse
              cx="114"
              cy="94"
              rx="5.5"
              ry="2.2"
              transform="rotate(-22 114 94)"
              fill="#DFC388"
              opacity="0.85"
            />
          </g>

          {/* Deep sage & eucalyptus main branch */}
          <g>
            <path
              d="M 12 135 C 38 98 76 58 148 24"
              stroke="#2F4538"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M 48 92 C 62 72 86 48 116 32"
              stroke="#2F4538"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            {/* Deep sage leaves */}
            <path
              d="M 42 122 C 20 118 8 98 18 80 C 36 86 48 104 42 122 Z"
              fill={`url(#sageDark-${position})`}
            />
            <path
              d="M 42 122 C 32 104 24 92 18 80"
              stroke="#6B7F71"
              strokeWidth="0.6"
              opacity="0.7"
            />
            <path
              d="M 74 72 C 64 46 72 20 92 10 C 102 32 94 56 74 72 Z"
              fill={`url(#sageDark-${position})`}
            />
            <path
              d="M 74 72 C 81 48 86 28 92 10"
              stroke="#6B7F71"
              strokeWidth="0.65"
              opacity="0.7"
            />
            <path
              d="M 96 54 C 104 32 126 18 148 18 C 138 40 116 54 96 54 Z"
              fill={`url(#sageSoft-${position})`}
            />
            <path
              d="M 122 38 C 138 22 160 16 178 24 C 162 40 140 44 122 38 Z"
              fill={`url(#sageDark-${position})`}
              opacity="0.9"
            />
            <path
              d="M 60 144 C 44 156 32 174 36 196 C 54 184 66 164 60 144 Z"
              fill={`url(#sageDark-${position})`}
            />
            <path
              d="M 76 128 C 72 150 82 170 98 182 C 102 160 94 140 76 128 Z"
              fill={`url(#sageSoft-${position})`}
            />
            <path
              d="M 28 164 C 14 176 10 194 18 210 C 32 198 36 180 28 164 Z"
              fill={`url(#sageSoft-${position})`}
              opacity="0.88"
            />
          </g>

          {/* Secondary small magnolia bud upper-right */}
          <g transform="translate(106, 36) rotate(24)">
            <path
              d="M 0 -14 C 7 -9 9 2 0 10 C -9 2 -7 -9 0 -14 Z"
              fill={`url(#petalInner-${position})`}
              stroke="#DFD5C3"
              strokeWidth="0.6"
            />
            <path
              d="M 8 -6 C 11 2 6 10 -2 10 C 0 2 4 -4 8 -6 Z"
              fill={`url(#petalOuter-${position})`}
              stroke="#DFD5C3"
              strokeWidth="0.5"
            />
          </g>

          {/* Hero Layered White Magnolia Blossom */}
          <g transform="translate(56, 106)">
            {/* Back outer petals */}
            <path
              d="M 0 -42 C 16 -36 22 -14 0 4 C -22 -14 -16 -36 0 -42 Z"
              fill={`url(#petalOuter-${position})`}
              stroke="#DDD1BC"
              strokeWidth="0.7"
            />
            <path
              d="M 40 -10 C 36 10 16 18 -2 2 C 6 -16 26 -22 40 -10 Z"
              fill={`url(#petalOuter-${position})`}
              stroke="#DDD1BC"
              strokeWidth="0.7"
            />
            <path
              d="M -40 -10 C -36 10 -16 18 2 2 C -6 -16 -26 -22 -40 -10 Z"
              fill={`url(#petalOuter-${position})`}
              stroke="#DDD1BC"
              strokeWidth="0.7"
            />
            <path
              d="M 28 32 C 10 38 -6 24 -2 4 C 16 4 28 16 28 32 Z"
              fill={`url(#petalOuter-${position})`}
              stroke="#DDD1BC"
              strokeWidth="0.7"
            />
            <path
              d="M -28 32 C -10 38 6 24 2 4 C -16 4 -28 16 -28 32 Z"
              fill={`url(#petalOuter-${position})`}
              stroke="#DDD1BC"
              strokeWidth="0.7"
            />

            {/* Mid-layer petals rotated */}
            <path
              d="M 22 -30 C 28 -14 18 2 0 4 C -2 -14 8 -28 22 -30 Z"
              fill={`url(#petalInner-${position})`}
              stroke="#E4D9C5"
              strokeWidth="0.65"
            />
            <path
              d="M -22 -30 C -28 -14 -18 2 0 4 C 2 -14 -8 -28 -22 -30 Z"
              fill={`url(#petalInner-${position})`}
              stroke="#E4D9C5"
              strokeWidth="0.65"
            />
            <path
              d="M 0 36 C -14 28 -14 10 0 2 C 14 10 14 28 0 36 Z"
              fill={`url(#petalInner-${position})`}
              stroke="#E4D9C5"
              strokeWidth="0.65"
            />

            {/* Inner cupped petals */}
            <path
              d="M -12 -14 C -4 -20 4 -20 12 -14 C 12 -2 6 6 0 6 C -6 6 -12 -2 -12 -14 Z"
              fill="#FFFFFF"
              stroke="#E9E0CE"
              strokeWidth="0.6"
            />
            <path
              d="M -16 4 C -12 14 -2 18 4 8 C 0 -2 -10 -4 -16 4 Z"
              fill="#FCF9F2"
              stroke="#E9E0CE"
              strokeWidth="0.5"
            />
            <path
              d="M 16 4 C 12 14 2 18 -4 8 C 0 -2 10 -4 16 4 Z"
              fill="#FCF9F2"
              stroke="#E9E0CE"
              strokeWidth="0.5"
            />

            {/* Warm golden stamen center */}
            <circle cx="0" cy="1" r="8.5" fill="#F2E4C6" opacity="0.85" />
            <circle cx="0" cy="1" r="5.5" fill="#C5A059" />
            <circle cx="-3" cy="-2" r="1.1" fill="#9E7C3B" />
            <circle cx="3" cy="-1.5" r="1.1" fill="#9E7C3B" />
            <circle cx="0" cy="-4" r="1.1" fill="#DFC388" />
            <circle cx="-2.5" cy="3" r="1.0" fill="#9E7C3B" />
            <circle cx="2.5" cy="3" r="1.0" fill="#9E7C3B" />
            <circle cx="0" cy="1" r="2.2" fill="#DFC388" />
          </g>

          {/* Subtle gold dust speckles around the cluster */}
          <circle cx="105" cy="128" r="1.3" fill="#C5A059" opacity="0.7" />
          <circle cx="118" cy="116" r="0.9" fill="#DFC388" opacity="0.8" />
          <circle cx="94" cy="148" r="1.1" fill="#C5A059" opacity="0.6" />
          <circle cx="138" cy="52" r="1.2" fill="#C5A059" opacity="0.65" />
          <circle cx="62" cy="48" r="1.0" fill="#DFC388" opacity="0.75" />
        </>
      )}
    </svg>
  );
}

/**
 * Gold outline heart intertwined with sage leafy sprig (top crest of invite.jpeg)
 */
export function BotanicalHeartCrest({ className = "w-16 h-12" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 92 64"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id="crestGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DFC388" />
          <stop offset="50%" stopColor="#C5A059" />
          <stop offset="100%" stopColor="#9E7C3B" />
        </linearGradient>
      </defs>
      {/* Intertwined sage leaf sprig on right */}
      <path
        d="M 38 56 C 50 45 64 26 69 8"
        stroke="#2F4538"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M 54 34 C 52 24 58 16 65 13 C 66 22 61 30 54 34 Z"
        fill="#2F4538"
      />
      <path
        d="M 60 25 C 67 22 74 23 78 27 C 72 32 65 31 60 25 Z"
        fill="#6B7F71"
      />
      <path
        d="M 48 44 C 46 35 50 28 56 26 C 57 34 54 41 48 44 Z"
        fill="#6B7F71"
      />
      <path
        d="M 52 40 C 60 37 67 39 71 44 C 64 47 57 46 52 40 Z"
        fill="#2F4538"
      />
      <path
        d="M 66 15 C 71 9 77 7 81 9 C 78 15 72 17 66 15 Z"
        fill="#2F4538"
      />

      {/* Delicate calligraphic gold heart */}
      <path
        d="M 42 52 C 42 52 21 39 21 23 C 21 15 27 10 34 10 C 38.5 10 41.5 12.8 43 16 C 44.8 12.2 48.2 10 52.5 10 C 59 10 64.5 15 64.5 22.5 C 64.5 38.5 42 52 42 52 Z"
        stroke="url(#crestGold)"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Gold leaf-and-heart horizontal botanical divider matching invite.jpeg
 */
export function BotanicalDivider({
  className = "w-64",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const strokeColor = light ? "#DFC388" : "#C5A059";
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <div
        className="h-[1px] flex-1"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${strokeColor}88 100%)`,
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 120 24"
        fill="none"
        className="h-5 w-28 shrink-0"
      >
        {/* Left gold olive sprig */}
        <path
          d="M 48 12 C 36 12 22 12 8 12"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <ellipse
          cx="38"
          cy="8"
          rx="4.2"
          ry="1.8"
          transform="rotate(-24 38 8)"
          fill={strokeColor}
          opacity="0.85"
        />
        <ellipse
          cx="26"
          cy="15.5"
          rx="4.2"
          ry="1.8"
          transform="rotate(22 26 15.5)"
          fill={strokeColor}
          opacity="0.85"
        />
        <ellipse
          cx="18"
          cy="8.5"
          rx="3.6"
          ry="1.6"
          transform="rotate(-20 18 8.5)"
          fill={strokeColor}
          opacity="0.75"
        />
        {/* Center gold heart */}
        <path
          d="M 60 18.5 C 60 18.5 52.5 13.8 52.5 9.2 C 52.5 6.8 54.4 5 56.6 5 C 58 5 59.3 5.8 60 7 C 60.7 5.8 62 5 63.4 5 C 65.6 5 67.5 6.8 67.5 9.2 C 67.5 13.8 60 18.5 60 18.5 Z"
          fill={strokeColor}
        />
        {/* Right gold olive sprig */}
        <path
          d="M 72 12 C 84 12 98 12 112 12"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <ellipse
          cx="82"
          cy="8"
          rx="4.2"
          ry="1.8"
          transform="rotate(24 82 8)"
          fill={strokeColor}
          opacity="0.85"
        />
        <ellipse
          cx="94"
          cy="15.5"
          rx="4.2"
          ry="1.8"
          transform="rotate(-22 94 15.5)"
          fill={strokeColor}
          opacity="0.85"
        />
        <ellipse
          cx="102"
          cy="8.5"
          rx="3.6"
          ry="1.6"
          transform="rotate(20 102 8.5)"
          fill={strokeColor}
          opacity="0.75"
        />
      </svg>
      <div
        className="h-[1px] flex-1"
        style={{
          background: `linear-gradient(90deg, ${strokeColor}88 0%, transparent 100%)`,
        }}
      />
    </div>
  );
}

/**
 * Corner flourish for the Deep Botanical Sage (#2F4538) Venue Card
 */
export function VenueCornerFlourish({
  className = "",
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const scale = `${flipX ? "-scale-x-100" : ""} ${flipY ? "-scale-y-100" : ""}`;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 88 88"
      fill="none"
      className={`pointer-events-none h-16 w-16 ${scale} ${className}`}
    >
      <path
        d="M 10 64 C 14 40 28 20 62 12"
        stroke="#C5A059"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M 18 46 C 12 36 14 25 22 20 C 26 28 24 38 18 46 Z"
        fill="#6B7F71"
        opacity="0.75"
      />
      <path
        d="M 32 28 C 34 18 42 12 52 12 C 48 22 40 28 32 28 Z"
        fill="#C5A059"
        opacity="0.55"
      />
      <circle cx="24" cy="24" r="3.2" fill="#FAF7F2" opacity="0.9" />
      <circle cx="24" cy="24" r="1.4" fill="#C5A059" />
      <circle cx="44" cy="19" r="1.4" fill="#DFC388" opacity="0.8" />
    </svg>
  );
}

/**
 * Intertwined calligraphic serif "MV" monogram in brushed champagne gold
 * matching the user's reference monogram and wedding palette.
 */
export function MonogramMV({ className = "w-28 h-24" }: { className?: string }) {
  return (
    <svg
      aria-label="MV Monogram"
      viewBox="0 0 250 205"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id="mvGoldFoil" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D6B570" />
          <stop offset="28%" stopColor="#B89042" />
          <stop offset="52%" stopColor="#DFC388" />
          <stop offset="78%" stopColor="#9E7C3B" />
          <stop offset="100%" stopColor="#C5A059" />
        </linearGradient>
      </defs>

      <g fill="url(#mvGoldFoil)" stroke="url(#mvGoldFoil)" strokeLinecap="round" strokeLinejoin="round">
        {/* Left M vertical stem + top & bottom serifs */}
        <path d="M 20 39 H 50 V 42 H 40 V 156 H 51 V 159 H 19 V 156 H 33 V 42 H 20 Z" strokeWidth="0.5" />

        {/* M thick left diagonal curving down into bottom teardrop loop & ascending */}
        <path
          d="M 39 41 L 85 139 C 90 151 87 166 76 168 C 67 170 63 160 68 148 L 122 44 L 127 47 L 74 150 C 70 158 72 164 76 163 C 82 162 82 152 77 141 L 34 45 Z"
          strokeWidth="0.6"
        />

        {/* Upper-center sweeping calligraphy swash curling left into ball finial */}
        <path
          d="M 125 46 C 117 26 104 16 90 16 C 72 16 61 30 62 45 C 63 59 75 67 86 64 C 91 62 94 58 92 54 C 90 51 86 52 85 55 C 84 58 81 60 77 59 C 70 57 67 49 68 41 C 70 29 80 21 92 22 C 104 23 114 33 121 48 Z"
          strokeWidth="0.5"
        />
        <circle cx="88" cy="57" r="3.8" strokeWidth="0" />

        {/* Middle shared vertical stem of M + top serif + sweeping lower loop under V */}
        <path
          d="M 113 39 H 144 V 42 H 129 V 146 C 129 173 147 192 174 192 C 197 192 212 176 211 154 C 210 135 194 123 176 125 C 162 126 151 135 150 147 C 149 154 155 158 159 156 C 163 154 162 149 158 148 C 155 147 156 141 161 137 C 168 130 181 129 191 135 C 202 142 206 156 202 169 C 197 182 184 188 171 187 C 148 185 135 168 135 144 V 42 H 113 Z"
          strokeWidth="0.5"
        />
        <circle cx="156" cy="152" r="3.8" strokeWidth="0" />

        {/* V thick left-to-bottom diagonal + crisp thin upstroke + right top serif */}
        <path
          d="M 129 41 L 176 149 L 172 152 L 122 43 Z"
          strokeWidth="0.6"
        />
        <path
          d="M 173 151 L 214 41 L 219 42 L 176 153 Z"
          strokeWidth="0.5"
        />
        <path d="M 199 39 H 232 V 42 H 199 Z" strokeWidth="0.5" />
      </g>
    </svg>
  );
}

/**
 * Two intertwined champagne-gold & rose-gold engagement rings forming
 * an infinity (∞) "forever" symbol with a sparkling diamond solitaire & olive leaves.
 */
export function IntertwinedRingsInfinity({
  className = "w-44 h-24",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-label="Two intertwined engagement rings forming an infinity symbol"
      viewBox="0 0 220 116"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id="ringGoldA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F3DFB1" />
          <stop offset="35%" stopColor="#C5A059" />
          <stop offset="70%" stopColor="#9E7C3B" />
          <stop offset="100%" stopColor="#E6CA8E" />
        </linearGradient>
        <linearGradient id="ringGoldB" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E8CFA0" />
          <stop offset="40%" stopColor="#B88E44" />
          <stop offset="75%" stopColor="#DFC388" />
          <stop offset="100%" stopColor="#8E6B2B" />
        </linearGradient>
        <radialGradient id="diamondGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F8F6F0" />
          <stop offset="100%" stopColor="#DFC388" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle botanical sage sprigs cradling the rings */}
      <g opacity="0.82">
        <path
          d="M 32 82 C 20 72 14 58 18 44"
          stroke="#2F4538"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M 18 68 C 9 64 6 54 11 46 C 18 51 21 60 18 68 Z"
          fill="#6B7F71"
        />
        <path
          d="M 24 80 C 16 82 9 76 9 68 C 17 69 22 74 24 80 Z"
          fill="#2F4538"
        />
        <path
          d="M 188 82 C 200 72 206 58 202 44"
          stroke="#2F4538"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M 202 68 C 211 64 214 54 209 46 C 202 51 199 60 202 68 Z"
          fill="#6B7F71"
        />
        <path
          d="M 196 80 C 204 82 211 76 211 68 C 203 69 198 74 196 80 Z"
          fill="#2F4538"
        />
      </g>

      {/* Left Ring (tilted slightly to interlock into ∞ figure-8) */}
      <g transform="rotate(-10 78 60)">
        {/* Outer bevel */}
        <ellipse
          cx="78"
          cy="60"
          rx="39"
          ry="31"
          stroke="url(#ringGoldA)"
          strokeWidth="6.5"
        />
        {/* Inner highlight rim */}
        <ellipse
          cx="78"
          cy="60"
          rx="37"
          ry="29"
          stroke="#FFF8EA"
          strokeWidth="1"
          opacity="0.7"
        />
      </g>

      {/* Right Ring (tilted opposite way) */}
      <g transform="rotate(10 142 60)">
        <ellipse
          cx="142"
          cy="60"
          rx="39"
          ry="31"
          stroke="url(#ringGoldB)"
          strokeWidth="6.5"
        />
        <ellipse
          cx="142"
          cy="60"
          rx="37"
          ry="29"
          stroke="#FFF8EA"
          strokeWidth="1"
          opacity="0.7"
        />
      </g>

      {/* Over-under interlock patch so left ring passes cleanly OVER right ring at top crossover */}
      <g transform="rotate(-10 78 60)">
        <path
          d="M 103 37 A 39 31 0 0 1 116 56"
          stroke="url(#ringGoldA)"
          strokeWidth="6.8"
          strokeLinecap="round"
        />
        <path
          d="M 103 37 A 37 29 0 0 1 114 55"
          stroke="#FFF8EA"
          strokeWidth="1"
          opacity="0.75"
        />
      </g>

      {/* Solitaire diamond bezel & sparkle at the upper center crest */}
      <circle cx="110" cy="40" r="14" fill="url(#diamondGlow)" />
      <g transform="translate(110, 32)">
        {/* Prong setting */}
        <polygon
          points="0,-9 8,-2 5,7 -5,7 -8,-2"
          fill="#FFFFFF"
          stroke="#C5A059"
          strokeWidth="1.2"
        />
        <polygon points="0,-9 4,-2 0,3 -4,-2" fill="#F2EDE2" opacity="0.85" />
        {/* Twinkling starburst */}
        <path
          d="M 0 -15 L 1.2 -10 L 6 -9 L 1.2 -8 L 0 -3 L -1.2 -8 L -6 -9 L -1.2 -10 Z"
          fill="#DFC388"
          opacity="0.9"
        />
      </g>
    </svg>
  );
}
