import type { DomainSlug } from "@/lib/site";

export type Article = {
  slug: string;
  domain: DomainSlug;
  title: string;
  price: number;
  excerpt: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const articles: Article[] = [
  {
    slug: "lapin-mimi",
    domain: "crochet",
    title: "Lapin mimi",
    price: 32,
    excerpt: "Petit lapin crocheté, tout doux, couleurs pastel.",
    description:
      "Un lapin crocheté à la main, pensé comme un objet tendre à poser ou à offrir. Les couleurs restent pastel, les formes restent rondes.",
    image: "/articles/lapin-mimi.svg",
    imageAlt: "Lapin crocheté pastel",
  },
  {
    slug: "bonnet-nuage",
    domain: "crochet",
    title: "Bonnet nuage",
    price: 24,
    excerpt: "Bonnet léger, maille souple, teintes poudrées.",
    description:
      "Un bonnet crocheté, léger et souple, dans des tons poudrés. Chaque pièce garde de petites variations de maille.",
    image: "/articles/bonnet-nuage.svg",
    imageAlt: "Bonnet crocheté pastel",
  },
  {
    slug: "sac-fleuri",
    domain: "crochet",
    title: "Sac fleuri",
    price: 38,
    excerpt: "Petit sac crocheté, motif floral, anse douce.",
    description:
      "Un petit sac crocheté avec un motif floral discret. L’anse est souple, le format tient l’essentiel.",
    image: "/articles/sac-fleuri.svg",
    imageAlt: "Sac crocheté fleuri",
  },
  {
    slug: "planche-feuille",
    domain: "pyrogravure",
    title: "Planche feuille",
    price: 45,
    excerpt: "Planche en bois, feuille gravée au trait noir.",
    description:
      "Une planche en bois clair, gravée d’une feuille au trait noir. Le veinage du bois reste visible autour du dessin.",
    image: "/articles/planche-feuille.svg",
    imageAlt: "Planche en bois gravée d’une feuille",
  },
  {
    slug: "boite-atelier",
    domain: "pyrogravure",
    title: "Boîte atelier",
    price: 55,
    excerpt: "Petite boîte en bois, couvercle pyrogravé.",
    description:
      "Une petite boîte en bois avec un couvercle pyrogravé. Le motif est sombre, le bois reste chaud.",
    image: "/articles/boite-atelier.svg",
    imageAlt: "Boîte en bois pyrogravée",
  },
  {
    slug: "sous-verre-rune",
    domain: "pyrogravure",
    title: "Sous-verre rune",
    price: 18,
    excerpt: "Sous-verre en bois, motif gravé simple.",
    description:
      "Un sous-verre en bois, gravé d’un motif simple. Format compact, trait noir, bois naturel.",
    image: "/articles/sous-verre-rune.svg",
    imageAlt: "Sous-verre en bois gravé",
  },
  {
    slug: "tshirt-lune",
    domain: "javel",
    title: "T-shirt lune",
    price: 35,
    excerpt: "T-shirt noir, lune à la javel, halo orange.",
    description:
      "Un t-shirt noir dessiné à la javel. La lune apparaît en dégradé d’orange, du plus clair au plus brûlé.",
    image: "/articles/tshirt-lune.svg",
    imageAlt: "T-shirt noir avec lune orange",
  },
  {
    slug: "tshirt-vague",
    domain: "javel",
    title: "T-shirt vague",
    price: 35,
    excerpt: "T-shirt noir, vague à la javel, orange profond.",
    description:
      "Un t-shirt noir avec une vague dessinée à la javel. Le motif passe du pêche à l’orange sombre.",
    image: "/articles/tshirt-vague.svg",
    imageAlt: "T-shirt noir avec vague orange",
  },
  {
    slug: "tshirt-soleil",
    domain: "javel",
    title: "T-shirt soleil",
    price: 38,
    excerpt: "T-shirt noir, soleil à la javel, rayons chauds.",
    description:
      "Un t-shirt noir avec un soleil à la javel. Les rayons créent un dégradé orange sur le tissu sombre.",
    image: "/articles/tshirt-soleil.svg",
    imageAlt: "T-shirt noir avec soleil orange",
  },
];

export function getArticlesByDomain(domain: DomainSlug) {
  return articles.filter((article) => article.domain === domain);
}

export function getArticle(domain: DomainSlug, slug: string) {
  return articles.find(
    (article) => article.domain === domain && article.slug === slug,
  );
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(price);
}
