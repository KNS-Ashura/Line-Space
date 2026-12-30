import { domains, type DomainSlug } from "@/lib/site";
import { themes } from "@/lib/themes";

export function DomainPlaceholder({ slug }: { slug: DomainSlug }) {
  const domain = domains.find((item) => item.slug === slug);
  const theme = themes[slug];

  if (!domain) {
    return null;
  }

  return (
    <section
      data-theme={slug}
      className="theme-panel mx-auto flex w-full max-w-5xl flex-col gap-4 border px-6 py-16"
    >
      <p className="text-xs uppercase tracking-[0.18em] text-muted">{theme.mood}</p>
      <h1 className="display text-4xl">{domain.title}</h1>
      <p className="max-w-xl text-lg leading-8 text-muted">{domain.description}</p>
      <p className="text-sm text-muted">
        Les cartes des articles arriveront sur cette page.
      </p>
    </section>
  );
}
