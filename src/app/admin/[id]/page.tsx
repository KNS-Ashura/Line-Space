import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleForm } from "@/components/admin/article-form";
import { requireAdmin } from "@/lib/auth";
import { getAdminArticle } from "@/lib/queries";

async function EditArticle({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const articleId = Number(id);

  if (!Number.isInteger(articleId)) {
    notFound();
  }

  const article = await getAdminArticle(articleId);
  if (!article) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link href="/admin" className="text-sm text-muted">
          ← Retour
        </Link>
        <h1 className="display mt-3 text-4xl">Modifier l’article</h1>
      </div>
      <ArticleForm article={article} />
    </div>
  );
}

export default function EditArticlePage({
  params,
}: PageProps<"/admin/[id]">) {
  return (
    <section className="mx-auto w-full max-w-2xl px-6 py-12">
      <Suspense fallback={<p className="text-muted">Chargement…</p>}>
        <EditArticle params={params} />
      </Suspense>
    </section>
  );
}
