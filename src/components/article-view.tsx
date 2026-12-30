import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Article } from "@/lib/articles";
import { domains } from "@/lib/site";

export function ArticleView({ article }: { article: Article }) {
  const domain = domains.find((item) => item.slug === article.domain);

  return (
    <article
      data-theme={article.domain}
      className={`article-page article-page-${article.domain}`}
    >
      <div className="mx-auto grid w-full max-w-5xl gap-10 px-6 py-12 lg:grid-cols-2">
        <div className="article-page-media relative">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            unoptimized
            className="object-cover"
            sizes="(max-width: 1023px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col justify-center gap-5">
          <Link href={`/${article.domain}`} className="text-sm text-muted">
            ← {domain?.title}
          </Link>
          <h1 className="display text-4xl">{article.title}</h1>
          <p className="text-2xl font-medium">{formatPrice(article.price)}</p>
          <p className="text-lg leading-8 text-muted">{article.description}</p>
        </div>
      </div>
    </article>
  );
}
