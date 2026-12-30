import type { DomainSlug } from "@/lib/site";

export const themes = {
  crochet: {
    slug: "crochet",
    label: "Crochet",
    mood: "Doux, pastel, mimi",
  },
  pyrogravure: {
    slug: "pyrogravure",
    label: "Pyrogravure",
    mood: "Bois et gravure noire",
  },
  javel: {
    slug: "javel",
    label: "Javel",
    mood: "Noir et dégradés d’orange",
  },
} as const;

export type ThemeSlug = keyof typeof themes;

export function themeForDomain(slug: DomainSlug): ThemeSlug {
  return slug;
}
