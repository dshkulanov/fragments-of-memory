import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontFamily: {
      serif: ["var(--font-playfair)", "serif"],
      sans: ["var(--font-inter)", "sans-serif"],
      handwriting: ["var(--font-caveat)", "cursive"],
    },
    extend: {
      colors: {
        burgundy: "#4A0F0D",
        "burgundy-alt": "#5A1512",
        cream: "#F5E6D0",
        beige: "#D7BFA4",
        brown: "#8A5E45",
        candle: "#D88A43",
        grass: "#6F7D4F",
        dusk: "#33485C",
      },
    },
  },
  plugins: [],
};

export default config;
