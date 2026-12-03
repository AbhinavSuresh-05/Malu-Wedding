"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface SectionScrollCueProps {
  targetId: string;
  label?: string;
  dark?: boolean;
  className?: string;
}

/**
 * Minimal, borderless "SCROLL" + triple cascading pulsing down-arrows
 * matching the clean editorial style of the reference invitation.
 */
export function SectionScrollCue({
  targetId,
  label = "Scroll",
  dark = false,
  className = "",
}: SectionScrollCueProps) {
  const handleClick = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className={`flex justify-center ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Scroll to ${label}`}
        className={`flex cursor-pointer flex-col items-center justify-center bg-transparent px-4 py-1.5 transition-opacity hover:opacity-80 active:scale-95 ${
          dark ? "text-[#FAF7F2]/90" : "text-[#2F4538]"
        }`}
      >
        <span className="mb-1 pl-[0.34em] font-sans text-[9.5px] font-semibold tracking-[0.34em] uppercase">
          Scroll
        </span>
        <div className="flex flex-col items-center" aria-hidden="true">
          {[0, 1, 2].map((index) => (
            <motion.span
              key={index}
              animate={{
                opacity: [0.22, 1, 0.22],
                y: [0, 2.5, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: index * 0.2,
                ease: "easeInOut",
              }}
              className={index > 0 ? "-mt-2.5 block" : "block"}
            >
              <ChevronDown
                className={`h-4 w-4 ${
                  dark ? "text-[#DFC388]" : "text-[#2F4538]"
                }`}
                strokeWidth={1.85}
              />
            </motion.span>
          ))}
        </div>
      </button>
    </div>
  );
}
