"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Recipe } from "@/data/recipes";

type RecipeCardProps = {
  recipe: Recipe;
  index: number;
  onSelect: (recipe: Recipe) => void;
};

export function RecipeCard({ recipe, index, onSelect }: RecipeCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(recipe)}
      className="group flex h-full min-h-[28rem] flex-col overflow-hidden rounded border border-cream/18 bg-[#160706]/80 text-left shadow-2xl shadow-black/45 backdrop-blur-md transition focus-visible:outline-candle"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        delay: shouldReduceMotion ? 0 : index * 0.18,
        duration: shouldReduceMotion ? 0 : 0.75,
        ease: "easeOut",
      }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -8,
              boxShadow: "0 22px 60px rgba(216, 138, 67, 0.23)",
            }
      }
    >
      <span
        role="img"
        aria-label={recipe.placeholderAlt}
        className={`relative block h-48 w-full opacity-90 ${recipe.placeholderClassName}`}
      >
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_35%_30%,rgba(245,230,208,0.3),transparent_34%),radial-gradient(circle_at_78%_78%,rgba(216,138,67,0.22),transparent_30%),linear-gradient(180deg,transparent_0%,rgba(22,7,6,0.36)_100%)]" />
      </span>

      <span className="flex flex-1 flex-col bg-[linear-gradient(180deg,rgba(38,12,10,0.72),rgba(12,5,5,0.82))] p-6">
        <span className="font-display text-2xl font-semibold leading-tight text-cream">
          {recipe.title}
        </span>
        <span className="mt-4 text-base leading-7 text-beige">{recipe.cardText}</span>
        <span className="mt-auto pt-8 font-handwriting text-2xl text-candle opacity-100 md:opacity-0 md:transition md:duration-300 md:group-hover:opacity-100">
          {recipe.hoverPhrase}
        </span>
      </span>
    </motion.button>
  );
}
