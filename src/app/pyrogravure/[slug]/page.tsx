import { Suspense } from "react";
import { ArticleRoute } from "@/components/article-route";
import { getArticlesByDomain } from "@/lib/queries";

export async function generateStaticParams() {
  const articles = await getArticlesByDomain("pyrogravure");
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default function PyrogravureArticlePage({
  params,
}: PageProps<"/pyrogravure/[slug]">) {
  return (
    <Suspense fallback={<p className="px-6 py-12 text-muted">Chargement de l’article…</p>}>
      <ArticleRoute domain="pyrogravure" params={params} />
    </Suspense>
  );
}
