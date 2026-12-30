import { and, eq } from "drizzle-orm";
import {
  articles as seedArticles,
  type Article,
} from "@/lib/articles";
import { getDb, hasDatabase } from "@/lib/db";
import { articles } from "@/lib/db/schema";
import type { DomainSlug } from "@/lib/site";

function mapArticle(row: typeof articles.$inferSelect): Article {
  return {
    slug: row.slug,
    domain: row.domain as DomainSlug,
    title: row.title,
    price: row.price,
    excerpt: row.excerpt,
    description: row.description,
    image: row.image,
    imageAlt: row.imageAlt,
  };
}

export async function getArticlesByDomain(domain: DomainSlug) {
  if (!hasDatabase()) {
    return seedArticles.filter((article) => article.domain === domain);
  }

  const rows = await getDb()
    .select()
    .from(articles)
    .where(eq(articles.domain, domain));

  return rows.map(mapArticle);
}

export async function getArticle(domain: DomainSlug, slug: string) {
  if (!hasDatabase()) {
    return seedArticles.find(
      (article) => article.domain === domain && article.slug === slug,
    );
  }

  const [row] = await getDb()
    .select()
    .from(articles)
    .where(and(eq(articles.domain, domain), eq(articles.slug, slug)))
    .limit(1);

  return row ? mapArticle(row) : undefined;
}
