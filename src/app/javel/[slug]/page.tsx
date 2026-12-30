import { Suspense } from "react";
import { ArticleRoute } from "@/components/article-route";
import { getArticlesByDomain } from "@/lib/queries";

export async function generateStaticParams() {
  const articles = await getArticlesByDomain("javel");
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default function JavelArticlePage({
  params,
}: PageProps<"/javel/[slug]">) {
  return (
    <Suspense fallback={<p className="px-6 py-12 text-muted">Chargement de l’article…</p>}>
      <ArticleRoute domain="javel" params={params} />
    </Suspense>
  );
}
