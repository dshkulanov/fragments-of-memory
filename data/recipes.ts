export type Recipe = {
  id: string;
  title: string;
  cardText: string;
  memory: string;
  recipe: string[];
  hoverPhrase: string;
  note?: string;
  placeholderAlt: string;
  placeholderClassName: string;
};

export const homeIntroText =
  "This section begins with the smallest domestic rituals: tea, bread, sugar, butter, and the quiet warmth of a grandmother's kitchen. These are not complicated recipes. They are simple childhood comforts that became emotional anchors.";

export const recipes: Recipe[] = [
  {
    id: "bread-butter-strawberry-jam",
    title: "Bread, Butter & Strawberry Jam",
    cardText: "White bread, butter, homemade strawberry jam, and strong tea.",
    memory:
      "The jam was usually made by grandma and kept in glass jars. The bread was soft, the butter was cold, and the tea was always too hot to drink immediately. It was simple, but it felt like being completely safe.",
    recipe: ["white bread", "butter", "homemade strawberry jam", "strong black tea"],
    hoverPhrase: "simple things felt special",
    placeholderAlt:
      "Warm placeholder image for white bread, butter, strawberry jam, and strong tea.",
    placeholderClassName:
      "bg-[linear-gradient(135deg,rgba(245,230,208,0.78),rgba(216,138,67,0.38)_46%,rgba(90,21,18,0.9))]",
  },
  {
    id: "biscuit-sandwich-with-butter",
    title: "Biscuit Sandwich with Butter",
    cardText: "Two tea biscuits with butter inside.",
    memory:
      "A small sandwich made from biscuits and butter. Nothing special, but somehow it felt like a treat. The butter softened between the biscuits, crumbs stayed on the table, and tea made everything taste warmer.",
    recipe: ["plain tea biscuits", "butter", "optional tea on the side"],
    hoverPhrase: "simple things felt special",
    placeholderAlt:
      "Warm placeholder image for two tea biscuits with butter inside.",
    placeholderClassName:
      "bg-[linear-gradient(135deg,rgba(215,191,164,0.82),rgba(138,94,69,0.56)_52%,rgba(74,15,13,0.92))]",
  },
  {
    id: "burnt-sugar-candy",
    title: "Burnt Sugar Candy",
    cardText: "Sugar melted in a spoon over the stove.",
    memory:
      "When children were sick, grandmothers often made burnt sugar candy. Sugar was placed on a metal spoon and melted over the gas stove until it turned amber. You watched it change slowly, waiting for it to cool.",
    recipe: ["sugar", "metal spoon", "heat source", "let cool before eating"],
    hoverPhrase: "simple things felt special",
    note: "present as a memory fragment, not a cooking instruction for children.",
    placeholderAlt:
      "Amber placeholder image for sugar melted in a spoon over the stove.",
    placeholderClassName:
      "bg-[linear-gradient(135deg,rgba(216,138,67,0.86),rgba(138,94,69,0.64)_45%,rgba(31,9,9,0.94))]",
  },
];
