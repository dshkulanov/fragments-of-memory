export type SensationPanelData = {
  id: string;
  title: string;
  overlayText: string;
  reveal: {
    touch?: string;
    movement?: string;
    sound: string;
    mood: string;
  };
  visualTone: "grass" | "sunset" | "river";
  placeholderAlt: string;
};

export const feelingsIntroText =
  "Memory through bodily sensation: the most universal, least culturally specific fragments of childhood.";

export const sensationPanels: SensationPanelData[] = [
  {
    id: "barefoot-on-grass",
    title: "Barefoot on Grass",
    overlayText:
      "Cold grass after rain. / Tiny stones under your feet. / Wet air, warm light, and no need to hurry.",
    reveal: {
      touch: "cold grass, small stones",
      sound: "insects, distant voices",
      mood: "calm, freedom",
    },
    visualTone: "grass",
    placeholderAlt:
      "Atmospheric green placeholder visual for cold grass after rain and warm light.",
  },
  {
    id: "bicycle-rides-at-sunset",
    title: "Bicycle Rides at Sunset",
    overlayText:
      "Everyone rode together. / Nobody wanted to go home yet. / The sky turned orange slowly, and the road felt endless.",
    reveal: {
      movement: "wheels, wind",
      sound: "laughter, brakes, distant dogs",
      mood: "freedom, friendship",
    },
    visualTone: "sunset",
    placeholderAlt:
      "Atmospheric orange placeholder visual for bicycle rides at sunset.",
  },
  {
    id: "river-and-rope-swing",
    title: "River and Rope Swing",
    overlayText:
      "The water felt freezing at first. / Someone counted before jumping. / Wet hair, loud voices, sunburnt shoulders, and summer that felt endless.",
    reveal: {
      touch: "cold water, wet skin, sun",
      sound: "splashing, shouting, rope creak",
      mood: "courage, play",
    },
    visualTone: "river",
    placeholderAlt:
      "Atmospheric blue placeholder visual for a river and rope swing in summer.",
  },
];
