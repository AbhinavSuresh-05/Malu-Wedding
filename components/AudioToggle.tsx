"use client";

import React from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

interface AudioToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

/**
 * Circular glassmorphic floating audio toggle matching the bottom-right icon in reference/reel.mp4
 */
export function AudioToggle({ isPlaying, onToggle }: AudioToggleProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      aria-label={isPlaying ? "Mute background music" : "Play background music"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A059]/50 bg-[#FAF7F2]/85 text-[#2F4538] shadow-[0_6px_20px_rgba(35,43,37,0.18)] backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
    >
      {isPlaying ? (
        <Volume2 className="h-4 w-4 text-[#2F4538]" strokeWidth={1.8} />
      ) : (
        <VolumeX className="h-4 w-4 text-[#6B7F71]" strokeWidth={1.8} />
      )}
    </motion.button>
  );
}
