import { ArticleCard } from "@/components/article-card";
import { getArticlesByDomain } from "@/lib/queries";
import { domains, type DomainSlug } from "@/lib/site";
import { themes } from "@/lib/themes";

export async function DomainCatalog({ slug }: { slug: DomainSlug }) {
  const domain = domains.find((item) => item.slug === slug);
  const theme = themes[slug];
  const items = await getArticlesByDomain(slug);

  if (!domain) {
    return null;
  }

  return (
    <section data-theme={slug} className="domain-page">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-12">
        <header className="flex max-w-2xl flex-col gap-3">
          <p className="text-xs uppercase tracking-[0.18em] text-muted">
            {theme.mood}
          </p>
          <h1 className="display text-4xl">{domain.title}</h1>
          <p className="text-lg leading-8 text-muted">{domain.description}</p>
        </header>

        {items.length === 0 ? (
          <p className="text-muted">Aucun article pour le moment.</p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((article) => (
              <li key={article.slug}>
                <ArticleCard article={article} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
