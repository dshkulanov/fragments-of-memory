"use client";

import { useState } from "react";

type AudioToggleProps = {
  label: string;
};

export function AudioToggle({ label }: AudioToggleProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={isPlaying}
      aria-label={`${isPlaying ? "Turn off" : "Turn on"} ambient sound for ${label}`}
      onClick={() => {
        // TODO: real audio
        setIsPlaying((current) => !current);
      }}
      className="inline-flex h-11 items-center gap-3 rounded-full border border-cream/20 bg-burgundy/35 px-4 text-sm font-medium text-cream backdrop-blur transition hover:bg-burgundy/55"
    >
      <span
        aria-hidden="true"
        className={`relative h-3 w-3 rounded-full ${
          isPlaying ? "bg-candle shadow-[0_0_18px_rgba(216,138,67,0.85)]" : "bg-beige/50"
        }`}
      />
      <span>{isPlaying ? "Sound on" : "Sound off"}</span>
    </button>
  );
}
