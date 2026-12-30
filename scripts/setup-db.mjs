import { neon } from "@neondatabase/serverless";
import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());

const url = process.env.DATABASE_URL;

if (!url) {
  console.error("DATABASE_URL manquant. Ajoute-le dans .env.local");
  process.exit(1);
}

const sql = neon(url);

await sql`
  CREATE TABLE IF NOT EXISTS domains (
    slug TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS articles (
    id SERIAL PRIMARY KEY,
    slug TEXT NOT NULL,
    domain TEXT NOT NULL REFERENCES domains(slug),
    title TEXT NOT NULL,
    price INTEGER NOT NULL,
    excerpt TEXT NOT NULL,
    description TEXT NOT NULL,
    image TEXT NOT NULL,
    image_alt TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (domain, slug)
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS admins (
    id SERIAL PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )
`;

const domains = [
  ["crochet", "Crochet", "Pièces douces, couleurs pastel, ambiance mimi."],
  ["pyrogravure", "Pyrogravure", "Bois, gravure noire, objets uniques."],
  ["javel", "Javel", "Dessins à la javel sur t-shirts noirs, dégradés d’orange."],
];

for (const [slug, title, description] of domains) {
  await sql`
    INSERT INTO domains (slug, title, description)
    VALUES (${slug}, ${title}, ${description})
    ON CONFLICT (slug) DO UPDATE
    SET title = EXCLUDED.title, description = EXCLUDED.description
  `;
}

const articles = [
  ["lapin-mimi", "crochet", "Lapin mimi", 32, "Petit lapin crocheté, tout doux, couleurs pastel.", "Un lapin crocheté à la main, pensé comme un objet tendre à poser ou à offrir. Les couleurs restent pastel, les formes restent rondes.", "/articles/lapin-mimi.svg", "Lapin crocheté pastel"],
  ["bonnet-nuage", "crochet", "Bonnet nuage", 24, "Bonnet léger, maille souple, teintes poudrées.", "Un bonnet crocheté, léger et souple, dans des tons poudrés. Chaque pièce garde de petites variations de maille.", "/articles/bonnet-nuage.svg", "Bonnet crocheté pastel"],
  ["sac-fleuri", "crochet", "Sac fleuri", 38, "Petit sac crocheté, motif floral, anse douce.", "Un petit sac crocheté avec un motif floral discret. L’anse est souple, le format tient l’essentiel.", "/articles/sac-fleuri.svg", "Sac crocheté fleuri"],
  ["planche-feuille", "pyrogravure", "Planche feuille", 45, "Planche en bois, feuille gravée au trait noir.", "Une planche en bois clair, gravée d’une feuille au trait noir. Le veinage du bois reste visible autour du dessin.", "/articles/planche-feuille.svg", "Planche en bois gravée d’une feuille"],
  ["boite-atelier", "pyrogravure", "Boîte atelier", 55, "Petite boîte en bois, couvercle pyrogravé.", "Une petite boîte en bois avec un couvercle pyrogravé. Le motif est sombre, le bois reste chaud.", "/articles/boite-atelier.svg", "Boîte en bois pyrogravée"],
  ["sous-verre-rune", "pyrogravure", "Sous-verre rune", 18, "Sous-verre en bois, motif gravé simple.", "Un sous-verre en bois, gravé d’un motif simple. Format compact, trait noir, bois naturel.", "/articles/sous-verre-rune.svg", "Sous-verre en bois gravé"],
  ["tshirt-lune", "javel", "T-shirt lune", 35, "T-shirt noir, lune à la javel, halo orange.", "Un t-shirt noir dessiné à la javel. La lune apparaît en dégradé d’orange, du plus clair au plus brûlé.", "/articles/tshirt-lune.svg", "T-shirt noir avec lune orange"],
  ["tshirt-vague", "javel", "T-shirt vague", 35, "T-shirt noir, vague à la javel, orange profond.", "Un t-shirt noir avec une vague dessinée à la javel. Le motif passe du pêche à l’orange sombre.", "/articles/tshirt-vague.svg", "T-shirt noir avec vague orange"],
  ["tshirt-soleil", "javel", "T-shirt soleil", 38, "T-shirt noir, soleil à la javel, rayons chauds.", "Un t-shirt noir avec un soleil à la javel. Les rayons créent un dégradé orange sur le tissu sombre.", "/articles/tshirt-soleil.svg", "T-shirt noir avec soleil orange"],
];

for (const article of articles) {
  const [slug, domain, title, price, excerpt, description, image, imageAlt] = article;
  await sql`
    INSERT INTO articles (slug, domain, title, price, excerpt, description, image, image_alt)
    VALUES (${slug}, ${domain}, ${title}, ${price}, ${excerpt}, ${description}, ${image}, ${imageAlt})
    ON CONFLICT (domain, slug) DO UPDATE
    SET
      title = EXCLUDED.title,
      price = EXCLUDED.price,
      excerpt = EXCLUDED.excerpt,
      description = EXCLUDED.description,
      image = EXCLUDED.image,
      image_alt = EXCLUDED.image_alt
  `;
}

console.log("Base Neon prête : tables créées et articles d’exemple ajoutés.");
