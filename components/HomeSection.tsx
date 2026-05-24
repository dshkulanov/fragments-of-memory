"use client";

import { useState } from "react";
import { RecipeCard } from "@/components/RecipeCard";
import { RecipeModal } from "@/components/RecipeModal";
import { homeIntroText, recipes, type Recipe } from "@/data/recipes";

export function HomeSection() {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative isolate min-h-screen scroll-mt-20 overflow-hidden bg-black text-cream"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[url('/textures/home-rug-texture.png')] bg-[length:626px_626px] bg-repeat"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-black/35"
      />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-28">
        <div className="max-w-3xl">
          <p className="font-handwriting text-3xl text-candle">Home</p>
          <h1
            id="home-title"
            className="mt-3 font-display text-4xl font-normal leading-tight md:text-6xl"
          >
            Home — Tea at Grandma&apos;s House
          </h1>
          <p className="mt-6 text-lg leading-8 text-beige md:text-xl">{homeIntroText}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {recipes.map((recipe, index) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              index={index}
              onSelect={setSelectedRecipe}
            />
          ))}
        </div>
      </div>

      <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
    </section>
  );
}
