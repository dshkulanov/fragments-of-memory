"use client";

import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Recipe } from "@/data/recipes";

type RecipeModalProps = {
  recipe: Recipe | null;
  onClose: () => void;
};

const focusableSelector =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function RecipeModal({ recipe, onClose }: RecipeModalProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!recipe) {
      return;
    }

    const previousActiveElement = document.activeElement;
    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) {
        return;
      }

      const focusableElements = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(focusableSelector),
      );

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);

      if (previousActiveElement instanceof HTMLElement) {
        previousActiveElement.focus();
      }
    };
  }, [onClose, recipe]);

  return (
    <AnimatePresence>
      {recipe ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy/75 px-4 py-8 backdrop-blur-md"
          role="presentation"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded border border-cream/15 bg-[#35100e] p-6 text-cream shadow-2xl shadow-black/45 md:p-8"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: "easeOut" }}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id={titleId} className="font-display text-3xl font-semibold md:text-4xl">
                {recipe.title}
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-cream/15 text-2xl leading-none text-beige transition hover:bg-cream/10 hover:text-cream"
                aria-label="Close recipe modal"
              >
                <span
                  aria-hidden="true"
                  className="relative h-4 w-4 before:absolute before:left-1/2 before:top-0 before:h-4 before:w-px before:-translate-x-1/2 before:rotate-45 before:bg-current after:absolute after:left-1/2 after:top-0 after:h-4 after:w-px after:-translate-x-1/2 after:-rotate-45 after:bg-current"
                />
              </button>
            </div>

            <div
              role="img"
              aria-label={recipe.placeholderAlt}
              className={`mt-6 h-56 rounded ${recipe.placeholderClassName}`}
            />

            <div className="mt-8 grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
              <section aria-labelledby={`${titleId}-recipe`}>
                <h3
                  id={`${titleId}-recipe`}
                  className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-candle"
                >
                  Recipe
                </h3>
                <ul className="mt-4 space-y-3 text-beige">
                  {recipe.recipe.map((item) => (
                    <li key={item} className="border-b border-cream/10 pb-3">
                      {item}
                    </li>
                  ))}
                </ul>
                {recipe.note ? (
                  <p className="mt-5 rounded border border-candle/25 bg-candle/10 p-4 text-sm leading-6 text-beige">
                    NOTE: {recipe.note}
                  </p>
                ) : null}
              </section>

              <section aria-labelledby={`${titleId}-memory`}>
                <h3
                  id={`${titleId}-memory`}
                  className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-candle"
                >
                  Memory
                </h3>
                <p className="mt-4 text-lg leading-8 text-beige">{recipe.memory}</p>
              </section>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
