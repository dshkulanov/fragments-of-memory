export type Tradition = {
  id: string;
  title: string;
  cardText: string;
  memory: string;
  sensory: { label: string; detail: string }[];
  hoverPhrase: string;
  glowVariant: "candle" | "fire" | "shimmer";
  placeholderAlt: string;
  placeholderClassName: string;
};

export const traditionsIntroText =
  "Traditions survive because families repeat them. Through repetition, they become memory — not as history, but as sensation: the smell of something specific, the weight of a familiar object, the sound of voices in a warm room.";

export const traditions: Tradition[] = [
  {
    id: "easter",
    title: "Easter",
    cardText: "Dyed eggs, kulich, candle wax, family preparation.",
    memory:
      "Eggs were dyed together, often with onion skins, then decorated with stickers or patterns. Kulich cooled in the kitchen, candles were lit, and the table became part of the ritual. The memory is not only religious; it is about hands working together, repetition, and family presence.",
    sensory: [
      { label: "Smell", detail: "sweet bread, wax" },
      { label: "Touch", detail: "warm eggs, paper stickers" },
      { label: "Sound", detail: "quiet morning, family voices" },
      { label: "Colour", detail: "brown onion dye, gold candlelight, white icing" },
    ],
    hoverPhrase: "the smell of candle wax and sweet bread",
    glowVariant: "candle",
    placeholderAlt:
      "Warm golden placeholder representing Easter — dyed eggs, kulich bread, and candlelight on a family table.",
    placeholderClassName:
      "bg-[radial-gradient(ellipse_at_40%_45%,rgba(245,230,208,0.75)_0%,rgba(216,138,67,0.55)_32%,rgba(74,15,13,0.9)_70%)]",
  },
  {
    id: "maslenitsa",
    title: "Maslenitsa",
    cardText: "Pancakes, winter air, outdoor gatherings, fire.",
    memory:
      "Maslenitsa is remembered through movement and warmth: pancakes eaten in cold weather, people gathering outside, music, smoke, and the burning effigy marking the end of winter. The celebration feels loud, bright, and physical.",
    sensory: [
      { label: "Taste", detail: "pancakes" },
      { label: "Smell", detail: "smoke, butter" },
      { label: "Sound", detail: "people, laughter, fire" },
      { label: "Mood", detail: "winter ending, communal warmth" },
    ],
    hoverPhrase: "smoke in cold air, butter on warm pancakes",
    glowVariant: "fire",
    placeholderAlt:
      "Fiery orange placeholder representing Maslenitsa — pancakes, outdoor fire, and a winter gathering.",
    placeholderClassName:
      "bg-[radial-gradient(ellipse_at_50%_65%,rgba(216,138,67,0.88)_0%,rgba(180,55,15,0.72)_30%,rgba(18,5,2,0.97)_70%)]",
  },
  {
    id: "new-year",
    title: "New Year",
    cardText: "Old decorations, mandarins, festive table, Ded Moroz.",
    memory:
      "New Year begins when old boxes of decorations are taken out. Garlands, tinsel, glass ornaments, and familiar toys return once a year. The house smells like mandarins and festive food. Dishes such as Olivier salad and herring under a fur coat are prepared, and children wait for Ded Moroz to leave presents under the tree at night.",
    sensory: [
      { label: "Smell", detail: "mandarins, cooked food, pine" },
      { label: "Sound", detail: "TV, family voices, countdown" },
      { label: "Visual", detail: "lights, tinsel, ornaments" },
      { label: "Mood", detail: "magic, waiting, gathering" },
    ],
    hoverPhrase: "the scent of mandarins and pine at midnight",
    glowVariant: "shimmer",
    placeholderAlt:
      "Deep blue placeholder representing New Year — garlands, glass ornaments, and festive light.",
    placeholderClassName:
      "bg-[radial-gradient(ellipse_at_55%_35%,rgba(180,210,250,0.32)_0%,rgba(51,72,92,0.85)_38%,rgba(18,10,30,0.97)_75%)]",
  },
];
