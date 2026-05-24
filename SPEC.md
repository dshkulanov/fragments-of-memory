# Fragments of Memory — Build Spec

> Reference document for the build. This file lives in the project root.
> Codex: read this file before writing code, and follow the **Locked Decisions**
> section exactly. Build section by section in the order given in BUILD_GUIDE.md.

---

## Locked Decisions (do not deviate)

These override anything ambiguous later in this document.

1. **Framework:** Next.js (App Router), TypeScript. Created with `create-next-app`.
2. **Styling:** Tailwind CSS (selected during create-next-app).
3. **Animation:** Framer Motion (`framer-motion`). Do NOT use GSAP.
4. **State:** Local React state only. NO Firebase, NO Supabase, NO backend,
   NO database. The Memory Box stores submissions in component state; they
   reset on page refresh. This is intentional and acceptable.
5. **Assets:** There are NO real images or audio files yet. Use solid colored
   blocks, CSS gradients, or inline SVG as placeholders. Every placeholder that
   stands in for an image MUST have descriptive `alt` text (or `aria-label`).
   Never reference image/audio file paths that do not exist — this breaks the
   build. Audio toggle buttons should render and toggle a state variable, but
   may be wired to no actual audio file for now (leave a clear `// TODO: real audio`).
6. **Layout:** Single-page scroll with anchored navigation between sections.
7. **Deployment target:** Vercel (zero-config for Next.js).

---

## Project Summary

**Fragments of Memory** is an interactive digital storytelling website exploring
how childhood memories are reconstructed through sensory, emotional, and cultural
fragments. It is inspired by *Krasnaya Moskva / Red Moscow: The Woman in the Big
City*, an immersive exhibition that used scent and domestic smells to trigger
nostalgia and family memory. The website translates that sensory strategy into a
digital format using image, text, sound, interaction, pacing, and animation.

The site should feel like a calm emotional journey — slow, warm, reflective,
nostalgic, easy to navigate. NOT a standard information website, museum archive,
or recipe blog.

**Core message:** Memory does not return as a complete story. It returns in fragments.
**Secondary message:** Sometimes the smallest memories become emotional shelter.

**Emotional arc the user should travel:**
curiosity → recognition → warmth → nostalgia → reflection → contribution

---

## Audience

Primary: young adults 18–30, especially international students, people living
away from home, the homesick, those under stress, those disconnected from family
or cultural rituals.

The user should not feel like they are reading an article. They should feel like
they are entering a personal, quiet, emotional space.

---

## Visual Identity

### Colour palette (use these exact values)

| Role | Hex |
|---|---|
| Deep burgundy (primary background) | `#4A0F0D` |
| Alt burgundy | `#5A1512` |
| Warm cream (primary text) | `#F5E6D0` |
| Faded beige | `#D7BFA4` |
| Soft brown | `#8A5E45` |
| Candlelight orange (accent) | `#D88A43` |
| Muted grass green | `#6F7D4F` |
| Dusk blue / river shadow | `#33485C` |

Define these as Tailwind theme colors (e.g. `burgundy`, `cream`, `beige`,
`brown`, `candle`, `grass`, `dusk`) so they can be reused.

### Typography

- **Headings:** elegant nostalgic serif — use **Playfair Display** (via `next/font/google`).
- **Body:** readable humanist — use **Inter** (via `next/font/google`).
- **Accent (small memory notes only, sparingly):** handwritten — use **Caveat**.

### Mood

Warm, nostalgic, intimate, soft, slightly vintage, emotionally quiet, cinematic.
Subtle effects only: film-grain overlay, soft blur, vignette, candle glow, slow
movement. AVOID bright gradients, neon, glossy UI, corporate look, fast transitions.

---

## Interaction Principles

- Scroll-based storytelling; user moves through sections gradually.
- Clickable cards open a modal/overlay with more detail.
- On desktop, cards may reveal a short sensory phrase on hover.
- Ambient audio toggle (per section) — NO autoplay with sound, user controls it,
  always include a mute/off state.
- Memory Box form for user contribution.
- Warm thank-you message after submit.

Tone: no aggressive popups, no gamification, no points/rewards, no fast movement.
Modals must be keyboard-accessible (Esc to close, focus trapped, close button).
Honor `prefers-reduced-motion` to reduce/disable animation.

---

## Site Architecture

Single page, anchored navigation. Sections in order:

1. **Intro** (`HeroIntro`)
2. **Home — Tea at Grandma's House** (`HomeSection`)
3. **Feelings — Childhood Through Sensation** (`FeelingsSection`)
4. **Traditions — Shared Family Rituals** (`TraditionsSection`)
5. **Memory Box — Your Turn** (`MemoryBoxSection`)
6. **Footer** (About / Credits / Sources — optional, keep minimal)

Navigation: fixed subtle top nav OR small side dots. Smooth scroll. Optional
progress indicator.

Suggested component tree:

```
App / layout
├── Navigation
├── HeroIntro
├── HomeSection
│   ├── RecipeCard
│   └── RecipeModal
├── FeelingsSection
│   └── SensationPanel
├── TraditionsSection
│   ├── TraditionCard
│   └── TraditionModal
├── MemoryBoxSection
│   ├── MemoryForm
│   └── MemoryWall
└── Footer
```

Suggested data files (put section content here so components stay clean):

```
/data/recipes.ts
/data/feelings.ts
/data/traditions.ts
/data/memoryPrompts.ts
```

---

## SECTION 1 — Intro (`HeroIntro`)

Full-screen hero. Dark burgundy / near-black warm background, subtle film grain,
faint moving light or dust, minimal navigation.

Sequential text reveal (staggered fade-in):

> Memory never returns as a complete story.
> It returns in fragments.

Then reveal smaller words one by one:
warmth · tea · wet grass · summer air · candle wax · television sounds ·
old decorations · hands covered in jam

Scroll prompt: **Begin** → smooth scroll to Home.

Animation: staggered word fade-in, slight vertical movement, grain overlay,
slow background zoom.

---

## SECTION 2 — Home: Tea at Grandma's House (`HomeSection`)

Food as emotional memory, not a food blog. Core idea: childhood comfort lives in
the simplest domestic rituals.

Heading: **Home — Tea at Grandma's House**

Intro text:
> This section begins with the smallest domestic rituals: tea, bread, sugar,
> butter, and the quiet warmth of a grandmother's kitchen. These are not
> complicated recipes. They are simple childhood comforts that became emotional
> anchors.

Layout: heading + short intro + 3 recipe cards (grid on desktop, stacked on
mobile). Click a card → modal opens with recipe + memory. Cards fade in one by
one; hover = slight lift + warm glow; modal opens with soft blurred background.

### Card 1 — Bread, Butter & Strawberry Jam
- Card text: *White bread, butter, homemade strawberry jam, and strong tea.*
- Memory (modal): The jam was usually made by grandma and kept in glass jars.
  The bread was soft, the butter was cold, and the tea was always too hot to
  drink immediately. It was simple, but it felt like being completely safe.
- Recipe: white bread · butter · homemade strawberry jam · strong black tea
- Hover phrase: "simple things felt special" (reuse pattern across cards)

### Card 2 — Biscuit Sandwich with Butter
- Card text: *Two tea biscuits with butter inside.*
- Memory (modal): A small sandwich made from biscuits and butter. Nothing
  special, but somehow it felt like a treat. The butter softened between the
  biscuits, crumbs stayed on the table, and tea made everything taste warmer.
- Recipe: plain tea biscuits · butter · optional tea on the side

### Card 3 — Burnt Sugar Candy
- Card text: *Sugar melted in a spoon over the stove.*
- Memory (modal): When children were sick, grandmothers often made burnt sugar
  candy. Sugar was placed on a metal spoon and melted over the gas stove until
  it turned amber. You watched it change slowly, waiting for it to cool.
- Recipe: sugar · metal spoon · heat source · let cool before eating
- NOTE: present as a memory fragment, not a cooking instruction for children.

Components: `HomeSection`, `RecipeCard`, `RecipeModal`. Content in `/data/recipes.ts`.

---

## SECTION 3 — Feelings: Childhood Through Sensation (`FeelingsSection`)

Memory through bodily sensation. The most universal, least culturally specific
section. Three large full-width panels, each with: atmospheric placeholder
visual, short sensory text overlay, optional sound button, slow scroll reveal,
parallax movement, blur-to-clear effect. More air and space than Home; summer
tones (green/gold/blue).

### Panel 1 — Barefoot on Grass
> Cold grass after rain. / Tiny stones under your feet. / Wet air, warm light,
> and no need to hurry.
Reveal on hover/click: touch (cold grass, small stones) · sound (insects,
distant voices) · mood (calm, freedom).

### Panel 2 — Bicycle Rides at Sunset
> Everyone rode together. / Nobody wanted to go home yet. / The sky turned
> orange slowly, and the road felt endless.
Reveal: movement (wheels, wind) · sound (laughter, brakes, distant dogs) ·
mood (freedom, friendship).

### Panel 3 — River and Rope Swing
> The water felt freezing at first. / Someone counted before jumping. / Wet
> hair, loud voices, sunburnt shoulders, and summer that felt endless.
Reveal: touch (cold water, wet skin, sun) · sound (splashing, shouting, rope
creak) · mood (courage, play).

Each panel: optional "What you feel / What you hear / What you remember" reveal.
Components: `FeelingsSection`, `SensationPanel`, `AudioToggle`. Content in `/data/feelings.ts`.

---

## SECTION 4 — Traditions: Shared Family Rituals (`TraditionsSection`)

Traditions as inherited emotional memory — NOT religious explanation or history
lesson. Core idea: traditions survive because families repeat them; through
repetition they become memory. Warmer, ceremonial tone; candlelight, festive
table, old decorations; subtle Slavic ornament accents (not cliché).

Three cards (horizontal/editorial on desktop, stacked on mobile). Hover reveals
one sensory phrase; click opens expanded modal. Theme-specific glow:
Easter = candle glow, Maslenitsa = fire flicker, New Year = light shimmer.

### Easter
- Card text: *Dyed eggs, kulich, candle wax, family preparation.*
- Memory (modal): Eggs were dyed together, often with onion skins, then
  decorated with stickers or patterns. Kulich cooled in the kitchen, candles
  were lit, and the table became part of the ritual. The memory is not only
  religious; it is about hands working together, repetition, and family presence.
- Sensory: smell (sweet bread, wax) · touch (warm eggs, paper stickers) ·
  sound (quiet morning, family voices) · colour (brown onion dye, gold candlelight, white icing)

### Maslenitsa
- Card text: *Pancakes, winter air, outdoor gatherings, fire.*
- Memory (modal): Maslenitsa is remembered through movement and warmth: pancakes
  eaten in cold weather, people gathering outside, music, smoke, and the burning
  effigy marking the end of winter. The celebration feels loud, bright, and physical.
- Sensory: taste (pancakes) · smell (smoke, butter) · sound (people, laughter,
  fire) · mood (winter ending, communal warmth)

### New Year
- Card text: *Old decorations, mandarins, festive table, Ded Moroz.*
- Memory (modal): New Year begins when old boxes of decorations are taken out.
  Garlands, tinsel, glass ornaments, and familiar toys return once a year. The
  house smells like mandarins and festive food. Dishes such as Olivier salad and
  herring under a fur coat are prepared, and children wait for Ded Moroz to leave
  presents under the tree at night.
- Sensory: smell (mandarins, cooked food, pine) · sound (TV, family voices,
  countdown) · visual (lights, tinsel, ornaments) · mood (magic, waiting, gathering)

Components: `TraditionsSection`, `TraditionCard`, `TraditionModal`. Content in `/data/traditions.ts`.

---

## SECTION 5 — Memory Box: Your Turn (`MemoryBoxSection`)

Turns the viewer into a participant. Full-screen calm ending. Core idea: every
person carries a fragment of memory.

Heading: **Memory Box**
Prompt: **What fragment of memory stayed with you?**
Supporting text:
> It can be a smell, a taste, a sound, a place, a tradition, or a small moment
> you still carry from childhood.

Form fields:
- Name / nickname (optional)
- Country / culture (optional)
- Memory fragment (required)
- Category dropdown (optional): taste · smell · sound · feeling · tradition · place

Button: **Leave a fragment**
Post-submit message:
> Thank you. Your memory has become part of the archive.

Optional memory wall: show submitted fragments as small cards that fade in,
held in local state. Seed it with a few example fragments so the wall isn't
empty on first load:
- "Wet asphalt after summer rain."
- "My grandfather's radio in the kitchen."
- "The smell of apples in autumn."

Privacy: do not collect sensitive data; submissions are short and optionally anonymous.
Components: `MemoryBoxSection`, `MemoryForm`, `MemoryWall`. Prompts in `/data/memoryPrompts.ts`.

---


## SECTION 6 — Footer

Minimal quiet ending. Not a corporate footer — a gentle close.

**Layout:** Single row on desktop (About / Credits / Sources), stacked on mobile.
Thin cream dividing line at top. Small centred copyright line at bottom.

**Background:** `#4A0F0D` (same as site).
**Text:** Inter, small, ~70% opacity cream — recedes rather than demands attention.

### About
> Fragments of Memory is a digital storytelling project inspired by
> Krasnaya Moskva / Red Moscow and the sensory power of childhood memory.

### Credits
> Built by Ekaterina Trubistina. MMD901, AS2, 2026.

### Sources
Link these as small plain text links (no styling beyond hover underline):
- Zotov Centre — zotov.ru
- Freesound — freesound.org
- React — react.dev
- Framer Motion — motion.dev
- Add real audio clip sources here once confirmed

### Copyright
Centred, bottom:
> © 2026 Ekaterina Trubistina. All rights reserved.

### Do NOT include
Social icons · newsletter signup · repeated navigation · anything loud or decorative


---

## Accessibility (apply throughout)

- Descriptive `alt` / `aria-label` on every placeholder visual.
- Visible focus states; modals keyboard-navigable (Esc closes, focus trapped).
- Honor `prefers-reduced-motion`.
- Text alternative for any sound-based content.
- Clear form labels.
- Do not rely on colour alone to convey meaning.
- Maintain readable contrast (cream on burgundy is good; check any new pairings).

## Responsive

- Desktop: wider grids, image+text layouts, hover interactions.
- Tablet: 2-column or stacked.
- Mobile: everything stacked, no hover-only content, touch-friendly buttons,
  reduced parallax/animation.

## Out of scope (do NOT build)

User accounts · real backend/database · comments system · 3D/WebGL · game
mechanics · real-time multi-user archive.
