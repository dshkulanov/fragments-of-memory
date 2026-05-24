"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  memoryCategories,
  thankYouMessage,
  type MemoryEntry,
} from "@/data/memoryPrompts";

type MemoryFormProps = {
  onSubmit: (entry: Omit<MemoryEntry, "id" | "isSeed">) => void;
};

const inputClass =
  "w-full rounded border border-cream/20 bg-cream/[0.07] px-4 py-3 text-cream placeholder:text-beige/40 transition focus:border-candle/50 focus:outline-none focus:ring-1 focus:ring-candle/30";

const labelClass = "block text-sm font-medium text-beige";

export function MemoryForm({ onSubmit }: MemoryFormProps) {
  const shouldReduceMotion = useReducedMotion();
  const uid = useId();

  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [fragment, setFragment] = useState("");
  const [category, setCategory] = useState("");
  const [fragmentError, setFragmentError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const fragmentId = `${uid}-fragment`;
  const fragmentErrorId = `${uid}-fragment-error`;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!fragment.trim()) {
      setFragmentError(true);
      return;
    }
    onSubmit({
      fragment: fragment.trim(),
      name: name.trim() || undefined,
      country: country.trim() || undefined,
      category: category || undefined,
    });
    setName("");
    setCountry("");
    setFragment("");
    setCategory("");
    setFragmentError(false);
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${uid}-name`} className={labelClass}>
            Name or nickname{" "}
            <span className="text-beige/50 font-normal">(optional)</span>
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name or nickname"
            autoComplete="off"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${uid}-country`} className={labelClass}>
            Country or culture{" "}
            <span className="text-beige/50 font-normal">(optional)</span>
          </label>
          <input
            id={`${uid}-country`}
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Country or culture"
            autoComplete="off"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <label htmlFor={fragmentId} className={labelClass}>
          Memory fragment{" "}
          <span className="text-candle" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id={fragmentId}
          required
          aria-required="true"
          aria-invalid={fragmentError || undefined}
          aria-describedby={fragmentError ? fragmentErrorId : undefined}
          value={fragment}
          rows={4}
          onChange={(e) => {
            setFragment(e.target.value);
            if (fragmentError) setFragmentError(false);
          }}
          placeholder="A smell, a taste, a sound, a small moment…"
          className={`${inputClass} resize-y`}
        />
        <AnimatePresence>
          {fragmentError && (
            <motion.p
              id={fragmentErrorId}
              role="alert"
              className="text-sm text-candle"
              initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              Please share a memory fragment before leaving it.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <label htmlFor={`${uid}-category`} className={labelClass}>
          Category{" "}
          <span className="text-beige/50 font-normal">(optional)</span>
        </label>
        <select
          id={`${uid}-category`}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={`${inputClass} cursor-pointer bg-[#1e3a52]`}
        >
          <option value="">—</option>
          {memoryCategories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-8 flex flex-col gap-5">
        <button
          type="submit"
          className="inline-flex w-fit items-center gap-3 rounded-full border border-candle/60 px-8 py-3 text-sm font-medium uppercase tracking-[0.18em] text-cream transition hover:bg-candle/15 focus-visible:outline-candle"
        >
          Leave a fragment
        </button>

        <AnimatePresence>
          {submitted && (
            <motion.p
              key="thank-you"
              role="status"
              className="font-handwriting text-2xl text-candle"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: "easeOut" }}
            >
              {thankYouMessage}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
