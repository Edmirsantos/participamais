import { ArrowUpRight, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { Article } from "@/types/domain";
import { formatDate } from "@/utils/format";

export function ArticleCard({
  article,
  featured = false,
  priority = false
}: {
  article: Article;
  featured?: boolean;
  priority?: boolean;
}) {
  return (
    <article
      className={`group relative grid overflow-hidden border-y bg-card sm:rounded-lg sm:border ${featured ? "md:grid-cols-[1.2fr_1fr]" : ""}`}
    >
      <div
        className={`relative overflow-hidden bg-muted ${featured ? "min-h-64" : "aspect-[16/10]"}`}
      >
        <Image
          src={article.coverUrl}
          alt=""
          fill
          priority={priority}
          sizes={
            featured
              ? "(max-width: 768px) 100vw, 55vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
        />
      </div>
      <div className="flex flex-col p-5 sm:p-6">
        <Badge className="w-fit">{article.category}</Badge>
        <h3
          className={`${featured ? "mt-4 text-2xl" : "mt-3 text-lg"} font-semibold leading-snug`}
        >
          <Link
            href={`/revista/${article.slug}`}
            className="before:absolute before:inset-0"
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
          {article.excerpt}
        </p>
        <div className="relative mt-auto flex items-center justify-between pt-6 text-xs text-muted-foreground">
          <span>
            {article.authorName} · {formatDate(article.publishedAt)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {article.readingMinutes} min
          </span>
          <ArrowUpRight className="size-4 text-primary" />
        </div>
      </div>
    </article>
  );
}
