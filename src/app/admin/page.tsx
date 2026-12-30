import Link from "next/link";
import { Suspense } from "react";
import { logoutAdmin } from "@/app/actions/auth";
import { DeleteArticleButton } from "@/components/admin/delete-article-button";
import { formatPrice } from "@/lib/articles";
import { requireAdmin } from "@/lib/auth";
import { hasDatabase } from "@/lib/db";
import { getAllAdminArticles } from "@/lib/queries";
import { domains } from "@/lib/site";

async function AdminDashboard() {
  await requireAdmin();

  if (!hasDatabase()) {
    return (
      <p className="admin-error">
        La base de données n’est pas branchée. Ajoute DATABASE_URL pour gérer les
        articles.
      </p>
    );
  }

  const articles = await getAllAdminArticles();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">Admin</p>
          <h1 className="display mt-2 text-4xl">Créations</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/nouveau" className="admin-button">
            Nouvel article
          </Link>
          <form action={logoutAdmin}>
            <button type="submit" className="admin-ghost">
              Déconnexion
            </button>
          </form>
        </div>
      </div>

      {articles.length === 0 ? (
        <p className="text-muted">Aucun article pour le moment.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {articles.map((article) => {
            const domain = domains.find((item) => item.slug === article.domain);

            return (
              <li key={article.id} className="admin-row">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-muted">
                    {domain?.title}
                  </p>
                  <p className="display text-2xl">{article.title}</p>
                  <p className="text-sm text-muted">
                    {formatPrice(article.price)} · /{article.domain}/{article.slug}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/${article.domain}/${article.slug}`} className="admin-ghost">
                    Voir
                  </Link>
                  <Link href={`/admin/${article.id}`} className="admin-button">
                    Modifier
                  </Link>
                  <DeleteArticleButton id={article.id} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function AdminPage() {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-12">
      <Suspense fallback={<p className="text-muted">Chargement de l’admin…</p>}>
        <AdminDashboard />
      </Suspense>
    </section>
  );
}
