"use client";

import { motion } from "framer-motion";

type MusicToggleButtonProps = {
  isPlaying: boolean;
  onToggle: () => void;
  title?: string;
  reduced?: boolean;
};

const WAVE_PEAKS = [0.42, 0.82, 0.58, 1, 0.66];

/**
 * Skiper25 waveform control, kept as a self-contained presentational button.
 * The audio source is supplied by the parent so the same opt-in YouTube player
 * drives it without pulling in use-sound or a second audio asset.
 */
export const MusicToggleButton = ({
  isPlaying,
  onToggle,
  title = "music",
  reduced = false,
}: MusicToggleButtonProps) => (
  <motion.button
    type="button"
    onClick={(event) => {
      event.stopPropagation();
      onToggle();
    }}
    aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
    aria-pressed={isPlaying}
    whileTap={reduced ? undefined : { scale: 0.94 }}
    transition={
      reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28 }
    }
    className="absolute inset-0 z-10 grid h-full w-full cursor-pointer place-items-center rounded-full text-ink outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-white/70"
  >
    <span className="flex h-[18px] items-center gap-[3px]" aria-hidden="true">
      {WAVE_PEAKS.map((peak, index) => (
        <motion.span
          key={index}
          className="w-[2px] rounded-full bg-ink"
          initial={{ height: 4 }}
          animate={
            isPlaying
              ? { height: [4, 4 + peak * 12, 6 + peak * 7, 4] }
              : { height: 4 }
          }
          transition={
            isPlaying && !reduced
              ? {
                  duration: 0.9 + index * 0.07,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                  delay: index * 0.05,
                }
              : { duration: reduced ? 0 : 0.24, ease: "easeOut" }
          }
        />
      ))}
    </span>
  </motion.button>
);

/**
 * Skiper 25 Micro Interactions_005 — React + framer motion.
 *
 * License & Usage:
 * - Free to use and modify in both personal and commercial projects.
 * - Attribution to Skiper UI is required when using the free version.
 * - No attribution required with Skiper UI Pro.
 *
 * Feedback and contributions are welcome.
 *
 * Author: @gurvinder-singh02
 * Website: https://gxuri.me
 * Twitter: https://x.com/Gur__vi
 */
