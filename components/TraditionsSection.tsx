"use client";

import { useState } from "react";
import { TraditionCard } from "@/components/TraditionCard";
import { TraditionModal } from "@/components/TraditionModal";
import { traditions, traditionsIntroText, type Tradition } from "@/data/traditions";

export function TraditionsSection() {
  const [selected, setSelected] = useState<Tradition | null>(null);

  return (
    <section
      id="traditions"
      aria-labelledby="traditions-title"
      className="scroll-mt-20 bg-burgundy text-cream"
    >
      <div className="relative isolate overflow-hidden border-t border-cream/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[linear-gradient(155deg,rgba(74,15,13,0.97),rgba(44,12,5,0.98)_55%,rgba(74,15,13,0.97)),radial-gradient(circle_at_22%_18%,rgba(216,138,67,0.18),transparent_32%),radial-gradient(circle_at_82%_78%,rgba(216,138,67,0.12),transparent_28%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.12)_52%,rgba(0,0,0,0.38)_100%)]"
        />

        <div className="mx-auto max-w-6xl px-6 pb-28 pt-28">
          {/* Heading */}
          <div className="max-w-3xl">
            <p className="font-handwriting text-3xl text-candle">Traditions</p>
            <h1
              id="traditions-title"
              className="mt-3 font-display text-4xl font-normal leading-tight md:text-6xl"
            >
              Shared Family Rituals
            </h1>
            <p className="mt-6 text-lg leading-8 text-beige md:text-xl">
              {traditionsIntroText}
            </p>
          </div>

          {/* Cards */}
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {traditions.map((tradition, index) => (
              <TraditionCard
                key={tradition.id}
                tradition={tradition}
                index={index}
                onSelect={setSelected}
              />
            ))}
          </div>
        </div>
      </div>

      <TraditionModal tradition={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
