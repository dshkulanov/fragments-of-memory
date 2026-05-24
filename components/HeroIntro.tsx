"use client";

import type { MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { introSensoryWords } from "@/data/intro";

const mainLines = [
  "Memory never returns as a complete story.",
  "It returns in fragments.",
];

const fragmentPlacements = [
  { className: "left-[14%] top-[58%] text-[1.35rem] md:left-[18%]", opacity: 0.9 },
  { className: "left-[54%] top-[56%] text-[1.05rem] md:left-[61%]", opacity: 0.5 },
  { className: "left-[27%] top-[67%] text-[1.1rem] md:left-[31%]", opacity: 0.7 },
  { className: "left-[68%] top-[70%] text-[1.45rem] md:left-[72%]", opacity: 0.85 },
  { className: "left-[11%] top-[78%] text-[1rem] md:left-[16%]", opacity: 0.35 },
  { className: "left-[46%] top-[81%] text-[1.2rem] md:left-[50%]", opacity: 0.55 },
  { className: "left-[61%] top-[62%] text-[0.95rem] md:left-[66%]", opacity: 0.3 },
  { className: "left-[30%] top-[88%] text-[1.55rem] md:left-[35%]", opacity: 0.75 },
];

export function HeroIntro() {
  const shouldReduceMotion = useReducedMotion();

  const handleBegin = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById("home")?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.pushState(null, "", "#home");
  };

  return (
    <section
      id="intro"
      aria-labelledby="intro-title"
      className="relative isolate min-h-screen overflow-hidden scroll-mt-20 bg-black text-cream"
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-[radial-gradient(circle_at_22%_78%,rgba(216,138,67,0.34),rgba(216,138,67,0.12)_15%,transparent_34%),linear-gradient(135deg,#000000_0%,#070101_44%,#160403_78%,#000000_100%)]"
        initial={shouldReduceMotion ? false : { scale: 1 }}
        animate={shouldReduceMotion ? undefined : { scale: 1.08 }}
        transition={{
          duration: 24,
          ease: "easeOut",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_22%_78%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.06)_24%,rgba(0,0,0,0.52)_72%,rgba(0,0,0,0.78)_100%)]"
      />
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.14]"
        initial={shouldReduceMotion ? false : { opacity: 0.11 }}
        animate={shouldReduceMotion ? undefined : { opacity: [0.12, 0.17, 0.13] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(245,230,208,0.52)_0_1px,transparent_1px),radial-gradient(circle_at_74%_68%,rgba(215,191,164,0.45)_0_1px,transparent_1px),radial-gradient(circle_at_42%_82%,rgba(216,138,67,0.38)_0_1px,transparent_1px)] bg-[length:22px_22px,34px_34px,49px_49px]" />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_22%_78%,transparent_0_24%,rgba(245,230,208,0.38)_62%,rgba(245,230,208,0.7)_100%)]"
          style={{
            maskImage:
              "radial-gradient(circle at 22% 78%, transparent 0%, transparent 28%, black 72%)",
            WebkitMaskImage:
              "radial-gradient(circle at 22% 78%, transparent 0%, transparent 28%, black 72%)",
          }}
        />
      </motion.div>

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pb-40 pt-32 md:px-10">
        <div className="ml-[8%] max-w-4xl md:ml-[12%]">
          {mainLines.map((line, index) => (
            <motion.h1
              key={line}
              id={index === 0 ? "intro-title" : undefined}
              className={`font-display text-4xl font-normal leading-[1.05] text-cream md:text-6xl ${
                index === 1 ? "ml-[9%] mt-10 md:ml-[14%] md:mt-14" : ""
              }`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{
                delay: shouldReduceMotion ? 0 : 0.35 + index * 0.9,
                duration: shouldReduceMotion ? 0 : 1.1,
                ease: "easeOut",
              }}
            >
              {line}
            </motion.h1>
          ))}
        </div>

        <motion.ul
          aria-label="Memory fragments"
          className="pointer-events-none absolute inset-x-0 bottom-0 top-0 list-none text-cream"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                delayChildren: shouldReduceMotion ? 0 : 2.3,
                staggerChildren: shouldReduceMotion ? 0 : 0.16,
              },
            },
          }}
        >
          {introSensoryWords.map((word, index) => (
            <motion.li
              key={word}
              className={`absolute whitespace-nowrap font-handwriting italic leading-none ${fragmentPlacements[index].className}`}
              variants={{
                hidden: shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 10, filter: "blur(4px)" },
                visible: {
                  opacity: fragmentPlacements[index].opacity,
                  y: 0,
                  filter: "blur(0px)",
                  transition: {
                    duration: shouldReduceMotion ? 0 : 0.7,
                    ease: "easeOut",
                  },
                },
              }}
            >
              {word}
            </motion.li>
          ))}
        </motion.ul>

        <motion.a
          href="#home"
          onClick={handleBegin}
          className="group absolute bottom-12 left-[calc(8%+1.5rem)] inline-flex flex-col text-xs font-medium uppercase tracking-[0.22em] text-cream/85 transition hover:text-cream md:left-[calc(12%+2.5rem)]"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{
            delay: shouldReduceMotion ? 0 : 4,
            duration: shouldReduceMotion ? 0 : 0.8,
            ease: "easeOut",
          }}
        >
          BEGIN
          <span
            aria-hidden="true"
            className="mt-2 h-px w-5 bg-cream/35 transition-all duration-700 group-hover:w-full group-hover:bg-candle motion-safe:animate-[pulse_3.8s_ease-in-out_infinite]"
          />
        </motion.a>
      </div>
    </section>
  );
}
