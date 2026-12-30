import { notFound } from "next/navigation";
import { ArticleView } from "@/components/article-view";
import { getArticle } from "@/lib/queries";
import type { DomainSlug } from "@/lib/site";

export async function ArticleRoute({
  domain,
  params,
}: {
  domain: DomainSlug;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(domain, slug);

  if (!article) {
    notFound();
  }

  return <ArticleView article={article} />;
}
