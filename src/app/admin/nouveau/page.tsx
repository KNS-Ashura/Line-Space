import Link from "next/link";
import { Suspense } from "react";
import { ArticleForm } from "@/components/admin/article-form";
import { requireAdmin } from "@/lib/auth";

async function NewArticle() {
  await requireAdmin();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link href="/admin" className="text-sm text-muted">
          ← Retour
        </Link>
        <h1 className="display mt-3 text-4xl">Nouvel article</h1>
        <p className="mt-3 text-muted">
          En remplissant ce formulaire, la carte et la page de l’article sont
          créées automatiquement.
        </p>
      </div>
      <ArticleForm />
    </div>
  );
}

export default function NewArticlePage() {
  return (
    <section className="mx-auto w-full max-w-2xl px-6 py-12">
      <Suspense fallback={<p className="text-muted">Chargement…</p>}>
        <NewArticle />
      </Suspense>
    </section>
  );
}
