import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Article } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/${article.domain}/${article.slug}`}
      className="article-card"
      data-theme={article.domain}
    >
      <div className="article-card-media relative">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          unoptimized
          className="object-cover"
          sizes="(max-width: 767px) 100vw, 33vw"
        />
      </div>
      <div className="article-card-copy">
        <h2 className="display text-2xl">{article.title}</h2>
        <p className="mt-2 text-sm leading-6 text-muted">{article.excerpt}</p>
        <p className="mt-4 text-base font-medium">{formatPrice(article.price)}</p>
      </div>
    </Link>
  );
}
