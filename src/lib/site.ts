export const site = {
  name: "Aline",
  locale: "fr",
  description:
    "Créations artisanales : crochet, pyrogravure et dessins à la javel sur t-shirts.",
  contact: {
    email: "contact@aline.fr",
    instagram: "@aline.creations",
    instagramUrl: "https://instagram.com/aline.creations",
    city: "France",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/crochet", label: "Crochet" },
  { href: "/pyrogravure", label: "Pyrogravure" },
  { href: "/javel", label: "Javel" },
] as const;

export const domains = [
  {
    slug: "crochet",
    title: "Crochet",
    description: "Pièces douces, couleurs pastel, ambiance mimi.",
    image: "/univers/crochet.svg",
    imageAlt: "Illustration crochet aux couleurs pastel",
  },
  {
    slug: "pyrogravure",
    title: "Pyrogravure",
    description: "Bois, gravure noire, objets uniques.",
    image: "/univers/pyrogravure.svg",
    imageAlt: "Illustration pyrogravure sur bois",
  },
  {
    slug: "javel",
    title: "Javel",
    description: "Dessins à la javel sur t-shirts noirs, dégradés d’orange.",
    image: "/univers/javel.svg",
    imageAlt: "Illustration t-shirt noir avec dégradé orange",
  },
] as const;

export type DomainSlug = (typeof domains)[number]["slug"];
