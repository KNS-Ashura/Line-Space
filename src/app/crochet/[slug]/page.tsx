import { Suspense } from "react";
import { ArticleRoute } from "@/components/article-route";
import { getArticlesByDomain } from "@/lib/queries";

export async function generateStaticParams() {
  const articles = await getArticlesByDomain("crochet");
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default function CrochetArticlePage({
  params,
}: PageProps<"/crochet/[slug]">) {
  return (
    <Suspense fallback={<p className="px-6 py-12 text-muted">Chargement de l’article…</p>}>
      <ArticleRoute domain="crochet" params={params} />
    </Suspense>
  );
}
