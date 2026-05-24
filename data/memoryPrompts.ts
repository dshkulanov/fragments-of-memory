export type MemoryEntry = {
  id: string;
  fragment: string;
  name?: string;
  country?: string;
  category?: string;
  isSeed?: boolean;
};

export const memoryCategories = [
  { value: "taste", label: "Taste" },
  { value: "smell", label: "Smell" },
  { value: "sound", label: "Sound" },
  { value: "feeling", label: "Feeling" },
  { value: "tradition", label: "Tradition" },
  { value: "place", label: "Place" },
] as const;

export const seedMemories: MemoryEntry[] = [
  { id: "seed-1", fragment: "Wet asphalt after summer rain.", isSeed: true },
  { id: "seed-2", fragment: "My grandfather's radio in the kitchen.", isSeed: true },
  { id: "seed-3", fragment: "The smell of apples in autumn.", isSeed: true },
];

export const memoryBoxPrompt = "What fragment of memory stayed with you?";
export const memoryBoxSupportingText =
  "It can be a smell, a taste, a sound, a place, a tradition, or a small moment you still carry from childhood.";
export const thankYouMessage =
  "Thank you. Your memory has become part of the archive.";
