"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { AudioToggle } from "@/components/AudioToggle";
import type { SensationPanelData } from "@/data/feelings";

type SensationPanelProps = {
  panel: SensationPanelData;
  index: number;
};

const visualToneClasses: Record<SensationPanelData["visualTone"], string> = {
  grass:
    "bg-[linear-gradient(135deg,rgba(111,125,79,0.94),rgba(215,191,164,0.45)_48%,rgba(51,72,92,0.78))]",
  sunset:
    "bg-[linear-gradient(135deg,rgba(216,138,67,0.88),rgba(90,21,18,0.66)_50%,rgba(51,72,92,0.82))]",
  river:
    "bg-[linear-gradient(135deg,rgba(51,72,92,0.96),rgba(111,125,79,0.52)_44%,rgba(215,191,164,0.36))]",
};

export function SensationPanel({ panel, index }: SensationPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["8%", "-6%"]);

  return (
    <motion.article
      ref={panelRef}
      className="relative min-h-screen overflow-hidden border-t border-cream/10"
      initial={shouldReduceMotion ? false : { opacity: 0.72, filter: "blur(12px)" }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.36 }}
      transition={{ duration: shouldReduceMotion ? 0 : 1, ease: "easeOut" }}
    >
      <motion.div
        role="img"
        aria-label={panel.placeholderAlt}
        className={`absolute inset-0 ${visualToneClasses[panel.visualTone]}`}
        style={shouldReduceMotion ? undefined : { y: visualY, scale: 1.08 }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_28%,rgba(245,230,208,0.24),transparent_28%),radial-gradient(circle_at_78%_74%,rgba(216,138,67,0.18),transparent_32%),linear-gradient(90deg,rgba(0,0,0,0.42),rgba(0,0,0,0.08)_48%,rgba(0,0,0,0.34))]" />
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center px-6 py-28">
        <motion.div
          className="max-w-3xl"
          style={shouldReduceMotion ? undefined : { y: contentY }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{
            delay: shouldReduceMotion ? 0 : index * 0.08,
            duration: shouldReduceMotion ? 0 : 0.85,
            ease: "easeOut",
          }}
        >
          <p className="font-handwriting text-3xl text-candle">{panel.title}</p>
          <h2 className="mt-5 font-display text-4xl font-normal leading-tight text-cream md:text-6xl">
            {panel.overlayText}
          </h2>

          <div className="mt-8 flex flex-wrap gap-3 text-sm leading-6 text-cream">
            {panel.reveal.touch ? (
              <span className="rounded-full border border-cream/15 bg-burgundy/35 px-4 py-2 backdrop-blur">
                touch ({panel.reveal.touch})
              </span>
            ) : null}
            {panel.reveal.movement ? (
              <span className="rounded-full border border-cream/15 bg-burgundy/35 px-4 py-2 backdrop-blur">
                movement ({panel.reveal.movement})
              </span>
            ) : null}
            <span className="rounded-full border border-cream/15 bg-burgundy/35 px-4 py-2 backdrop-blur">
              sound ({panel.reveal.sound})
            </span>
            <span className="rounded-full border border-cream/15 bg-burgundy/35 px-4 py-2 backdrop-blur">
              mood ({panel.reveal.mood})
            </span>
          </div>

          <div className="mt-8">
            <AudioToggle label={panel.title} />
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}
