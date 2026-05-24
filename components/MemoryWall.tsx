"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { MemoryEntry } from "@/data/memoryPrompts";

type MemoryWallProps = {
  entries: MemoryEntry[];
};

export function MemoryWall({ entries }: MemoryWallProps) {
  const shouldReduceMotion = useReducedMotion();

  if (entries.length === 0) return null;

  return (
    <section aria-label="Memory wall — fragments left by visitors">
      <div className="mb-8 flex items-center gap-4">
        <div
          aria-hidden="true"
          className="h-px flex-1 bg-cream/10"
        />
        <span className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-beige/50">
          Fragments
        </span>
        <div
          aria-hidden="true"
          className="h-px flex-1 bg-cream/10"
        />
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((entry) => (
          <motion.li
            key={entry.id}
            className="flex flex-col rounded border border-cream/12 bg-cream/[0.06] p-5"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: "easeOut" }}
          >
            <p className="font-handwriting text-xl leading-relaxed text-cream">
              {entry.fragment}
            </p>

            {entry.category && (
              <span className="mt-3 inline-block self-start rounded-full border border-candle/28 px-2.5 py-0.5 text-xs uppercase tracking-widest text-candle/70">
                {entry.category}
              </span>
            )}

            {(entry.name || entry.country) && (
              <p className="mt-3 text-xs text-beige/50">
                {[entry.name, entry.country].filter(Boolean).join(" · ")}
              </p>
            )}
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
