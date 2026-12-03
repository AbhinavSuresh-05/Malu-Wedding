"use client";

import React from "react";
import { motion } from "framer-motion";

interface EnvelopeIntroProps {
  isOpening: boolean;
  onOpen: () => void;
}

const SILK_EASE = [0.22, 1, 0.36, 1] as const;
const RIBBON_EASE = [0.33, 0, 0.2, 1] as const;

/**
 * Full-bleed edge-to-edge painted envelope matching reference/reel.mp4 (00:00–00:06).
 * Slow, realistic 4.8s continuous choreography:
 * 1) Bow loops pull flat & tails slide out while knot unties (0.00s - 1.15s)
 * 2) Sheer silk-organza ribbons release and glide smoothly off (0.65s - 1.85s)
 * 3) Top 3D V-flap lifts up & dissolves cleanly above the screen (never dragged down over the card!)
 * 4) Lower envelope pocket softly glides down & dissolves behind the rising invitation
 */
export function EnvelopeIntro({ isOpening, onOpen }: EnvelopeIntroProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
      transition={{
        duration: 0.65,
        delay: isOpening ? 4.15 : 0,
        ease: "easeOut",
      }}
      className="fixed inset-0 z-50 flex justify-center"
      style={{ pointerEvents: isOpening ? "none" : "auto" }}
    >
      <div
        role="button"
        tabIndex={0}
        aria-label="Tap to Open Invitation for Dr. Malavika and Dr. Vishnu"
        onClick={!isOpening ? onOpen : undefined}
        onKeyDown={(e) => {
          if (!isOpening && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            onOpen();
          }
        }}
        className="perspective-1200 relative h-dvh w-full max-w-[430px] cursor-pointer overflow-hidden select-none focus:outline-none"
      >
        {/* Lower & Side Envelope Pocket — glides gently downward and fades before covering text */}
        <motion.div
          initial={{ y: "0%", opacity: 1 }}
          animate={
            isOpening ? { y: "75%", opacity: 0 } : { y: "0%", opacity: 1 }
          }
          transition={{
            y: { duration: 1.75, delay: isOpening ? 2.7 : 0, ease: SILK_EASE },
            opacity: {
              duration: 1.15,
              delay: isOpening ? 2.85 : 0,
              ease: "easeOut",
            },
          }}
          className="absolute inset-0 z-10"
        >
          {/* Left Folded Pocket Triangle */}
          <div
            className="absolute inset-0 bg-[#FAF7F2]"
            style={{
              clipPath: "polygon(0 0, 52% 50%, 0 100%)",
              backgroundImage: "url('/images/hero-scenic-bg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(125deg, rgba(250,247,242,0.16) 0%, rgba(35,43,37,0.16) 100%)",
              }}
            />
          </div>

          {/* Right Folded Pocket Triangle */}
          <div
            className="absolute inset-0 bg-[#FAF7F2]"
            style={{
              clipPath: "polygon(100% 0, 48% 50%, 100% 100%)",
              backgroundImage: "url('/images/hero-scenic-bg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(235deg, rgba(250,247,242,0.14) 0%, rgba(35,43,37,0.18) 100%)",
              }}
            />
          </div>

          {/* Bottom Folded Pocket Triangle */}
          <div
            className="absolute inset-0 bg-[#FAF7F2] drop-shadow-[0_-6px_22px_rgba(35,43,37,0.18)]"
            style={{
              clipPath: "polygon(0 100%, 50% 47%, 100% 100%)",
              backgroundImage: "url('/images/hero-scenic-bg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(250,247,242,0.06) 45%, rgba(35,43,37,0.14) 100%)",
              }}
            />
          </div>

          {/* Fine Envelope Paper Crease Lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 390 844"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <line
              x1="0"
              y1="844"
              x2="195"
              y2="396"
              stroke="rgba(197,160,89,0.42)"
              strokeWidth="1"
            />
            <line
              x1="390"
              y1="844"
              x2="195"
              y2="396"
              stroke="rgba(197,160,89,0.42)"
              strokeWidth="1"
            />
          </svg>
        </motion.div>

        {/* Top 3D Triangular Flap — independent of descending pocket, folds UP off-screen & fades cleanly */}
        <motion.div
          initial={{ rotateX: 0, opacity: 1 }}
          animate={
            isOpening
              ? { rotateX: 176, opacity: 0 }
              : { rotateX: 0, opacity: 1 }
          }
          transition={{
            rotateX: {
              duration: 1.75,
              delay: isOpening ? 1.65 : 0,
              ease: SILK_EASE,
            },
            opacity: {
              duration: 0.6,
              delay: isOpening ? 2.55 : 0,
              ease: "easeOut",
            },
          }}
          style={{
            transformOrigin: "top center",
            transformStyle: "preserve-3d",
          }}
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[55%]"
        >
          {/* Outer Front of Top Flap */}
          <div
            className="backface-hidden absolute inset-0 bg-[#FAF7F2] drop-shadow-[0_14px_26px_rgba(35,43,37,0.24)]"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 96%)",
              backgroundImage: "url('/images/hero-scenic-bg.jpg')",
              backgroundSize: "100% 182%",
              backgroundPosition: "top center",
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(250,247,242,0.06) 0%, rgba(250,247,242,0.02) 70%, rgba(35,43,37,0.16) 100%)",
              }}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 390 460"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <polyline
                points="0,0 195,442 390,0"
                fill="none"
                stroke="rgba(197,160,89,0.52)"
                strokeWidth="1.4"
              />
            </svg>
          </div>

          {/* Inner Underside of Top Flap */}
          <div
            className="backface-hidden absolute inset-0"
            style={{
              transform: "rotateX(180deg)",
              clipPath: "polygon(0 0, 100% 0, 50% 96%)",
              background:
                "linear-gradient(180deg, #EFE9DD 0%, #FAF7F2 65%, #E8DFCE 100%)",
            }}
          />
        </motion.div>

        {/* Translucent Cream Silk-Organza Ribbons & Pinched Bow */}
        <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
          {/* Vertical Sheer Silk Ribbons */}
          <motion.div
            initial={{ y: "0%", opacity: 1 }}
            animate={
              isOpening ? { y: "-108%", opacity: 0 } : { y: "0%", opacity: 1 }
            }
            transition={{
              y: { duration: 1.2, delay: isOpening ? 0.65 : 0, ease: RIBBON_EASE },
              opacity: {
                duration: 0.65,
                delay: isOpening ? 1.15 : 0,
                ease: "easeOut",
              },
            }}
            className="satin-ribbon-v absolute top-0 bottom-[51%] left-1/2 w-[26px] -translate-x-1/2"
          />
          <motion.div
            initial={{ y: "0%", opacity: 1 }}
            animate={
              isOpening ? { y: "108%", opacity: 0 } : { y: "0%", opacity: 1 }
            }
            transition={{
              y: { duration: 1.2, delay: isOpening ? 0.65 : 0, ease: RIBBON_EASE },
              opacity: {
                duration: 0.65,
                delay: isOpening ? 1.15 : 0,
                ease: "easeOut",
              },
            }}
            className="satin-ribbon-v absolute top-[49%] bottom-0 left-1/2 w-[26px] -translate-x-1/2"
          />

          {/* Horizontal Sheer Silk Ribbons */}
          <motion.div
            initial={{ x: "0%", opacity: 1 }}
            animate={
              isOpening ? { x: "-108%", opacity: 0 } : { x: "0%", opacity: 1 }
            }
            transition={{
              x: { duration: 1.2, delay: isOpening ? 0.65 : 0, ease: RIBBON_EASE },
              opacity: {
                duration: 0.65,
                delay: isOpening ? 1.15 : 0,
                ease: "easeOut",
              },
            }}
            className="satin-ribbon-h absolute top-[49%] right-1/2 left-0 h-[26px] -translate-y-1/2"
          />
          <motion.div
            initial={{ x: "0%", opacity: 1 }}
            animate={
              isOpening ? { x: "108%", opacity: 0 } : { x: "0%", opacity: 1 }
            }
            transition={{
              x: { duration: 1.2, delay: isOpening ? 0.65 : 0, ease: RIBBON_EASE },
              opacity: {
                duration: 0.65,
                delay: isOpening ? 1.15 : 0,
                ease: "easeOut",
              },
            }}
            className="satin-ribbon-h absolute top-[49%] right-0 left-1/2 h-[26px] -translate-y-1/2"
          />

          {/* Delicate Pinched-Center Silk Organza Bow */}
          <div className="absolute top-[49%] left-1/2 -translate-x-1/2 -translate-y-1/2">
            <svg
              viewBox="0 0 240 200"
              className="h-44 w-52 overflow-visible drop-shadow-[0_10px_20px_rgba(35,43,37,0.22)]"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="organzaLeft"
                  x1="0%"
                  y1="15%"
                  x2="100%"
                  y2="85%"
                >
                  <stop offset="0%" stopColor="rgba(255,255,255,0.92)" />
                  <stop offset="35%" stopColor="rgba(247,242,233,0.82)" />
                  <stop offset="72%" stopColor="rgba(231,221,204,0.72)" />
                  <stop offset="100%" stopColor="rgba(210,198,179,0.85)" />
                </linearGradient>
                <linearGradient
                  id="organzaRight"
                  x1="100%"
                  y1="15%"
                  x2="0%"
                  y2="85%"
                >
                  <stop offset="0%" stopColor="rgba(255,255,255,0.92)" />
                  <stop offset="35%" stopColor="rgba(247,242,233,0.82)" />
                  <stop offset="72%" stopColor="rgba(231,221,204,0.72)" />
                  <stop offset="100%" stopColor="rgba(210,198,179,0.85)" />
                </linearGradient>
                <linearGradient
                  id="organzaTail"
                  x1="20%"
                  y1="0%"
                  x2="80%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="rgba(235,226,211,0.82)" />
                  <stop offset="50%" stopColor="rgba(253,250,244,0.78)" />
                  <stop offset="100%" stopColor="rgba(216,204,185,0.68)" />
                </linearGradient>
                <radialGradient id="knotSilk" cx="40%" cy="35%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="#F3ECE0" />
                  <stop offset="100%" stopColor="#D6C9B4" />
                </radialGradient>
              </defs>

              <motion.g
                initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                animate={
                  isOpening
                    ? { x: -22, y: 46, rotate: 14, opacity: 0 }
                    : { x: 0, y: 0, rotate: 0, opacity: 1 }
                }
                transition={{
                  x: { duration: 1.15, ease: RIBBON_EASE },
                  y: { duration: 1.15, ease: RIBBON_EASE },
                  rotate: { duration: 1.15, ease: RIBBON_EASE },
                  opacity: { duration: 0.5, delay: isOpening ? 0.7 : 0 },
                }}
                style={{ transformOrigin: "115px 84px" }}
              >
                <path
                  d="M 113 84 C 96 116 74 152 46 184 L 68 188 C 92 154 108 120 119 88 Z"
                  fill="url(#organzaTail)"
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="0.7"
                />
                <path
                  d="M 114 90 C 98 120 79 152 57 184"
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="0.9"
                />
              </motion.g>

              <motion.g
                initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                animate={
                  isOpening
                    ? { x: 22, y: 46, rotate: -14, opacity: 0 }
                    : { x: 0, y: 0, rotate: 0, opacity: 1 }
                }
                transition={{
                  x: { duration: 1.15, ease: RIBBON_EASE },
                  y: { duration: 1.15, ease: RIBBON_EASE },
                  rotate: { duration: 1.15, ease: RIBBON_EASE },
                  opacity: { duration: 0.5, delay: isOpening ? 0.7 : 0 },
                }}
                style={{ transformOrigin: "125px 84px" }}
              >
                <path
                  d="M 127 84 C 144 116 166 152 194 184 L 172 188 C 148 154 132 120 121 88 Z"
                  fill="url(#organzaTail)"
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="0.7"
                />
                <path
                  d="M 126 90 C 142 120 161 152 183 184"
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="0.9"
                />
              </motion.g>

              <motion.g
                initial={{ scaleX: 1, scaleY: 1, x: 0, rotate: 0, opacity: 1 }}
                animate={
                  isOpening
                    ? { scaleX: 0.28, scaleY: 0.48, x: 8, rotate: 8, opacity: 0 }
                    : { scaleX: 1, scaleY: 1, x: 0, rotate: 0, opacity: 1 }
                }
                transition={{
                  duration: 0.95,
                  ease: RIBBON_EASE,
                  opacity: { duration: 0.45, delay: isOpening ? 0.55 : 0 },
                }}
                style={{ transformOrigin: "114px 78px" }}
              >
                <path
                  d="M 114 76 C 84 44 36 42 30 68 C 25 94 74 96 114 81 Z"
                  fill="url(#organzaLeft)"
                  stroke="rgba(255,255,255,0.75)"
                  strokeWidth="0.8"
                />
                <path
                  d="M 108 78 C 84 62 52 63 45 72 C 50 82 82 84 108 79 Z"
                  fill="rgba(182,169,149,0.34)"
                />
                <path
                  d="M 110 77 C 94 69 78 66 64 66"
                  stroke="rgba(255,255,255,0.7)"
                  strokeWidth="0.8"
                />
              </motion.g>

              <motion.g
                initial={{ scaleX: 1, scaleY: 1, x: 0, rotate: 0, opacity: 1 }}
                animate={
                  isOpening
                    ? { scaleX: 0.28, scaleY: 0.48, x: -8, rotate: -8, opacity: 0 }
                    : { scaleX: 1, scaleY: 1, x: 0, rotate: 0, opacity: 1 }
                }
                transition={{
                  duration: 0.95,
                  ease: RIBBON_EASE,
                  opacity: { duration: 0.45, delay: isOpening ? 0.55 : 0 },
                }}
                style={{ transformOrigin: "126px 78px" }}
              >
                <path
                  d="M 126 76 C 156 44 204 42 210 68 C 215 94 166 96 126 81 Z"
                  fill="url(#organzaRight)"
                  stroke="rgba(255,255,255,0.75)"
                  strokeWidth="0.8"
                />
                <path
                  d="M 132 78 C 156 62 188 63 195 72 C 190 82 158 84 132 79 Z"
                  fill="rgba(182,169,149,0.34)"
                />
                <path
                  d="M 130 77 C 146 69 162 66 176 66"
                  stroke="rgba(255,255,255,0.7)"
                  strokeWidth="0.8"
                />
              </motion.g>

              <motion.g
                initial={{ scale: 1, opacity: 1 }}
                animate={
                  isOpening
                    ? { scale: 0.55, opacity: 0 }
                    : { scale: 1, opacity: 1 }
                }
                transition={{
                  duration: 0.65,
                  delay: isOpening ? 0.35 : 0,
                  ease: RIBBON_EASE,
                }}
                style={{ transformOrigin: "120px 78px" }}
              >
                <rect
                  x="110"
                  y="67"
                  width="20"
                  height="22"
                  rx="9"
                  fill="url(#knotSilk)"
                  stroke="rgba(255,255,255,0.85)"
                  strokeWidth="0.8"
                />
                <path
                  d="M 114 72 C 118 75 122 75 126 72"
                  stroke="rgba(195,181,160,0.5)"
                  strokeWidth="0.8"
                />
              </motion.g>
            </svg>
          </div>
        </div>

        {/* Catchy, high-contrast eye-catching prompt below the bow */}
        <motion.div
          initial={{ opacity: 0.96, y: 0, scale: 1 }}
          animate={
            isOpening
              ? { opacity: 0, y: 12, scale: 0.95 }
              : { opacity: 1, y: [0, -4, 0], scale: [1, 1.035, 1] }
          }
          transition={
            isOpening
              ? { duration: 0.4 }
              : { duration: 2.1, repeat: Infinity, ease: "easeInOut" }
          }
          className="pointer-events-none absolute inset-x-0 bottom-14 z-40 flex justify-center px-4"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#DFC388] bg-[#2F4538]/95 px-7 py-3.5 font-sans text-[12.5px] font-semibold tracking-[0.22em] text-[#FAF7F2] uppercase shadow-[0_10px_30px_rgba(35,43,37,0.38),0_0_22px_rgba(223,195,136,0.45)] backdrop-blur-md">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#DFC388"
              strokeWidth="1.8"
              className="h-4 w-4 shrink-0"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <polyline points="3,7 12,13 21,7" />
            </svg>
            Tap to Open Invitation
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}
