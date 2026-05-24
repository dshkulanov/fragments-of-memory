"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Tradition } from "@/data/traditions";

type TraditionCardProps = {
  tradition: Tradition;
  index: number;
  onSelect: (tradition: Tradition) => void;
};

// Static fallback glow used when the user prefers reduced motion — the theme
// glow stays visible, it simply no longer animates.
const staticGlow: Record<Tradition["glowVariant"], string> = {
  candle: "0 0 30px 7px rgba(216,138,67,0.22), 0 10px 34px rgba(0,0,0,0.32)",
  fire: "0 0 34px 9px rgba(216,100,30,0.24), 0 12px 40px rgba(0,0,0,0.3)",
  shimmer: "0 0 34px 9px rgba(205,224,255,0.16), 0 12px 40px rgba(0,0,0,0.3)",
};

const candleBase = "0 0 26px 5px rgba(216,138,67,0.16), 0 9px 30px rgba(0,0,0,0.3)";
const candleHover = "0 0 55px 14px rgba(216,138,67,0.4), 0 22px 55px rgba(0,0,0,0.38)";

// Outer glow wrapper — fire and shimmer run continuous keyframe loops; candle
// keeps a soft base glow and intensifies on hover. A glow is always present so
// the theme still reads on touch devices that have no hover state.
function GlowWrapper({
  variant,
  hovered,
  reduced,
  children,
}: {
  variant: Tradition["glowVariant"];
  hovered: boolean;
  reduced: boolean;
  children: React.ReactNode;
}) {
  if (reduced) {
    return (
      <div className="h-full rounded" style={{ boxShadow: staticGlow[variant] }}>
        {children}
      </div>
    );
  }

  if (variant === "candle") {
    return (
      <motion.div
        className="h-full rounded"
        animate={{ boxShadow: hovered ? candleHover : candleBase }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    );
  }

  if (variant === "fire") {
    return (
      <motion.div
        className="h-full rounded"
        animate={{
          boxShadow: [
            "0 0 22px 5px rgba(216,78,10,0.16), 0 8px 32px rgba(0,0,0,0.28)",
            "0 0 44px 13px rgba(216,138,67,0.32), 0 14px 46px rgba(0,0,0,0.34)",
            "0 0 20px 4px rgba(196,50,8,0.19), 0 8px 28px rgba(0,0,0,0.26)",
          ],
        }}
        transition={{
          duration: 2.6,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      >
        {children}
      </motion.div>
    );
  }

  // shimmer
  return (
    <motion.div
      className="h-full rounded"
      animate={{
        boxShadow: [
          "0 0 18px 3px rgba(190,215,255,0.07), 0 8px 30px rgba(0,0,0,0.27)",
          "0 0 50px 15px rgba(210,228,255,0.22), 0 14px 44px rgba(0,0,0,0.31)",
          "0 0 28px 7px rgba(200,220,255,0.11), 0 8px 30px rgba(0,0,0,0.27)",
          "0 0 18px 3px rgba(190,215,255,0.07), 0 8px 30px rgba(0,0,0,0.27)",
        ],
      }}
      transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

export function TraditionCard({ tradition, index, onSelect }: TraditionCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  return (
    <GlowWrapper
      variant={tradition.glowVariant}
      hovered={hovered}
      reduced={!!shouldReduceMotion}
    >
      <motion.button
        type="button"
        onClick={() => onSelect(tradition)}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        className="group flex h-full min-h-[30rem] w-full flex-col overflow-hidden rounded border border-cream/15 bg-cream/[0.07] text-left shadow-none focus-visible:outline-candle"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          delay: shouldReduceMotion ? 0 : index * 0.18,
          duration: shouldReduceMotion ? 0 : 0.75,
          ease: "easeOut",
        }}
        whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      >
        {/* Placeholder visual */}
        <span
          role="img"
          aria-label={tradition.placeholderAlt}
          className={`relative block h-52 w-full shrink-0 ${tradition.placeholderClassName}`}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_30%_28%,rgba(245,230,208,0.28),transparent_38%),radial-gradient(circle_at_76%_72%,rgba(216,138,67,0.18),transparent_30%)]"
          />
        </span>

        {/* Body */}
        <span className="flex flex-1 flex-col p-6">
          <span className="font-display text-2xl font-semibold leading-tight text-cream">
            {tradition.title}
          </span>
          <span className="mt-4 text-base leading-7 text-beige">{tradition.cardText}</span>

          {/* Sensory phrase — always visible on touch/mobile, hover-revealed on desktop */}
          <span className="mt-auto pt-8 font-handwriting text-xl text-candle opacity-100 md:opacity-0 md:transition md:duration-300 md:group-hover:opacity-100">
            {tradition.hoverPhrase}
          </span>
        </span>
      </motion.button>
    </GlowWrapper>
  );
}
