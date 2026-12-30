import { Suspense } from "react";
import { ArticleRoute } from "@/components/article-route";
import { getArticlesByDomain } from "@/lib/articles";

export function generateStaticParams() {
  return getArticlesByDomain("javel").map((article) => ({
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
