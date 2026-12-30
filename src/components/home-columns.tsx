import Image from "next/image";
import Link from "next/link";
import { domains } from "@/lib/site";
import { themes } from "@/lib/themes";

export function HomeColumns() {
  return (
    <section className="home-columns" aria-label="Les trois univers">
      {domains.map((domain) => {
        const theme = themes[domain.slug];

        return (
          <Link
            key={domain.slug}
            href={`/${domain.slug}`}
            data-theme={domain.slug}
            className="home-column"
          >
            <div className="home-column-media">
              <Image
                src={domain.image}
                alt={domain.imageAlt}
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 767px) 100vw, 40vw"
              />
            </div>
            <div className="home-column-copy">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">
                {theme.mood}
              </p>
              <h2 className="display mt-2 text-3xl">{domain.title}</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                {domain.description}
              </p>
            </div>
          </Link>
        );
      })}
    </section>
  );
}
