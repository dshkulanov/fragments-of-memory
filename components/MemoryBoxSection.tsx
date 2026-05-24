"use client";

import { useState } from "react";
import { MemoryForm } from "@/components/MemoryForm";
import { MemoryWall } from "@/components/MemoryWall";
import {
  memoryBoxPrompt,
  memoryBoxSupportingText,
  seedMemories,
  type MemoryEntry,
} from "@/data/memoryPrompts";

function newId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function MemoryBoxSection() {
  const [entries, setEntries] = useState<MemoryEntry[]>(seedMemories);

  function handleSubmit(data: Omit<MemoryEntry, "id" | "isSeed">) {
    setEntries((prev) => [{ ...data, id: newId() }, ...prev]);
  }

  return (
    <section
      id="memory-box"
      aria-labelledby="memory-box-title"
      className="scroll-mt-20 bg-dusk text-cream"
    >
      <div className="relative isolate overflow-hidden border-t border-cream/10">
        {/* Background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_0%,rgba(51,72,92,0.6)_0%,rgba(18,30,44,0.98)_65%),linear-gradient(180deg,rgba(51,72,92,0.95),rgba(18,28,42,0.99))]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.1)_55%,rgba(0,0,0,0.32)_100%)]"
        />

        <div className="mx-auto max-w-6xl px-6 pb-28 pt-28">
          {/* Heading */}
          <div className="max-w-2xl">
            <p className="font-handwriting text-3xl text-candle">Memory Box</p>
            <h1
              id="memory-box-title"
              className="mt-3 font-display text-4xl font-normal leading-tight md:text-6xl"
            >
              {memoryBoxPrompt}
            </h1>
            <p className="mt-6 text-lg leading-8 text-beige md:text-xl">
              {memoryBoxSupportingText}
            </p>
          </div>

          {/* Form */}
          <div className="mt-12 max-w-2xl">
            <MemoryForm onSubmit={handleSubmit} />
          </div>

          {/* Wall */}
          <div className="mt-20">
            <MemoryWall entries={entries} />
          </div>
        </div>
      </div>
    </section>
  );
}
