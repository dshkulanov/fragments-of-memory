# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # start dev server on localhost:3000
npm run build      # production build (also type-checks)
npm run lint       # ESLint via next lint
npx tsc --noEmit   # type-check without building
```

There are no tests. Type checking + `next build` is the verification step.

## Project overview

**Fragments of Memory** is a single-page digital storytelling website about childhood memory through sensory fragments. It is NOT an information site — the UX should feel slow, warm, and emotionally quiet.

Full spec lives in [`SPEC.md`](SPEC.md). Read it before making significant changes. The **Locked Decisions** section at the top of SPEC.md is authoritative and overrides anything ambiguous.

## Stack

- **Next.js 15** (App Router), **React 19**, **TypeScript**
- **Tailwind CSS** for all styling — no CSS modules, no styled-components
- **Framer Motion** for all animation — do NOT use GSAP or CSS keyframes for interactive animation
- No backend, no database, no auth. State is local React only and resets on refresh (intentional).

## Architecture

Single page (`app/page.tsx`) that composes sections in scroll order:
`Navigation → HeroIntro → HomeSection → FeelingsSection → TraditionsSection → MemoryBoxSection → Footer`

Each section owns its full-screen layout. `SectionShell` is a placeholder stub used while a section is not yet built — replace it with the real section when implementing.

### Data / component split

All user-facing copy and content lives in `/data/*.ts` — keep components logic-only. Each section follows the pattern:

```
/data/<section>.ts        — typed content (text, labels, gradients, config)
components/<Section>.tsx  — layout + state
components/<Card>.tsx     — single card with animation
components/<Modal>.tsx    — accessible modal (Esc, focus trap, backdrop click)
```

Existing data files: `intro.ts`, `recipes.ts`, `feelings.ts`, `traditions.ts`.

### Fonts

Three fonts loaded in `app/fonts.ts` and exposed as CSS variables:

| Tailwind class     | Font            | Use for                         |
|--------------------|-----------------|----------------------------------|
| `font-display`     | Playfair Display| All headings                    |
| `font-sans`        | Inter           | Body text (default)             |
| `font-handwriting` | Caveat          | Section labels, sensory phrases |

### Colour palette

Custom Tailwind tokens (see `tailwind.config.ts`):
`burgundy` `burgundy-alt` `cream` `beige` `brown` `candle` `grass` `dusk`

Primary background is `burgundy` (`#4A0F0D`). Text on dark: `cream` (`#F5E6D0`) for headings, `beige` (`#D7BFA4`) for body. Accent: `candle` (`#D88A43`).

### Animation conventions

- Always call `useReducedMotion()` and pass `false` / `undefined` to Framer Motion props when it returns true.
- Scroll-reveal: `whileInView` with `{ once: true, amount: 0.3 }` viewport.
- Card stagger: `delay: index * 0.18`.
- Hover lift: `whileHover={{ y: -6 }}` or `y: -8`.
- Continuous loops (fire flicker, shimmer): `transition: { repeat: Infinity, repeatType: "mirror" }`.

### Modal pattern

All modals share the same accessibility implementation (copy from `RecipeModal` or `TraditionModal`):
- `useEffect` on open: focus close button, lock `document.body.style.overflow`, attach `keydown` listener for Esc + Tab trap, restore focus on cleanup.
- `AnimatePresence` wraps the modal for enter/exit animation.
- Backdrop `onMouseDown` checks `event.target === event.currentTarget` before closing.

### Background layering

Atmospheric section backgrounds use stacked `absolute` divs with `aria-hidden="true"` and negative z-indices (`-z-20`, `-z-10`): one for the gradient/colour layer, one for the vignette. Section content sits in normal flow above them.

### Asset placeholder rule

There are no image or audio files. Use CSS gradients as placeholders. Every placeholder needs a descriptive `alt` / `aria-label`. Audio toggle buttons may exist but wire them to no file — leave a `// TODO: real audio` comment.

Follow SPEC.md for all design and content decisions.
