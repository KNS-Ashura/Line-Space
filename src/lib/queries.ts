import { and, desc, eq, ne } from "drizzle-orm";
import {
  articles as seedArticles,
  type Article,
} from "@/lib/articles";
import { getDb, hasDatabase } from "@/lib/db";
import { articles } from "@/lib/db/schema";
import type { DomainSlug } from "@/lib/site";

export type AdminArticle = Article & { id: number };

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

function mapAdminArticle(row: typeof articles.$inferSelect): AdminArticle {
  return {
    id: row.id,
    ...mapArticle(row),
  };
}

export async function getArticlesByDomain(domain: DomainSlug) {
  if (!hasDatabase()) {
    return seedArticles.filter((article) => article.domain === domain);
  }

  const rows = await getDb()
    .select()
    .from(articles)
    .where(eq(articles.domain, domain))
    .orderBy(desc(articles.createdAt));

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

export async function getAllAdminArticles() {
  const rows = await getDb()
    .select()
    .from(articles)
    .orderBy(desc(articles.createdAt));

  return rows.map(mapAdminArticle);
}

export async function getAdminArticle(id: number) {
  const [row] = await getDb()
    .select()
    .from(articles)
    .where(eq(articles.id, id))
    .limit(1);

  return row ? mapAdminArticle(row) : undefined;
}

export async function slugTaken(
  domain: DomainSlug,
  slug: string,
  excludeId?: number,
) {
  const filters = [eq(articles.domain, domain), eq(articles.slug, slug)];

  if (excludeId) {
    filters.push(ne(articles.id, excludeId));
  }

  const [row] = await getDb()
    .select({ id: articles.id })
    .from(articles)
    .where(and(...filters))
    .limit(1);

  return Boolean(row);
}

export async function insertArticle(values: Article) {
  const [row] = await getDb().insert(articles).values(values).returning();
  return mapAdminArticle(row);
}

export async function updateArticle(id: number, values: Article) {
  const [row] = await getDb()
    .update(articles)
    .set(values)
    .where(eq(articles.id, id))
    .returning();

  return row ? mapAdminArticle(row) : undefined;
}

export async function deleteArticleById(id: number) {
  const [row] = await getDb()
    .delete(articles)
    .where(eq(articles.id, id))
    .returning();

  return row ? mapAdminArticle(row) : undefined;
}
