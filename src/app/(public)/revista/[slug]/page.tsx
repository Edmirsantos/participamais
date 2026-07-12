import { Clock, MessageCircle, Share2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { demoArticles } from "@/lib/demo-data";
import { formatDate } from "@/utils/format";

export function generateStaticParams() {
  return demoArticles.map((article) => ({ slug: article.slug }));
}
export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = demoArticles.find((item) => item.slug === slug);
  return { title: article?.title ?? "Artigo", description: article?.excerpt };
}
export default async function ArticlePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = demoArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  return (
    <article>
      <header className="content-grid max-w-5xl py-10 text-center sm:py-14">
        <Link
          href="/revista"
          className="text-sm font-medium text-primary hover:underline"
        >
          ← Voltar à revista
        </Link>
        <Badge className="mt-6">{article.category}</Badge>
        <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-bold leading-tight sm:text-5xl">
          {article.title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
          {article.excerpt}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
          <span>{article.authorName}</span>
          <time dateTime={article.publishedAt}>
            {formatDate(article.publishedAt)}
          </time>
          <span className="flex items-center gap-1.5">
            <Clock className="size-4" />
            {article.readingMinutes} min de leitura
          </span>
        </div>
      </header>
      <div className="relative mx-auto aspect-[16/7] max-w-6xl overflow-hidden border-y bg-muted sm:rounded-lg sm:border">
        <Image
          src={article.coverUrl}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="content-grid grid max-w-5xl gap-8 py-10 lg:grid-cols-[1fr_12rem]">
        <div className="max-w-3xl">
          {article.content.split("\n\n").map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mb-6 text-base leading-8 text-muted-foreground sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
          <div className="mt-10 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="neutral">
                #{tag}
              </Badge>
            ))}
          </div>
          <section className="mt-12 border-y py-8">
            <h2 className="text-xl font-semibold">Comentários</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Os comentários são moderados para manter uma conversa respeitosa e
              útil.
            </p>
            <Button className="mt-4" variant="outline">
              <MessageCircle />
              Iniciar sessão para comentar
            </Button>
          </section>
        </div>
        <aside>
          <div className="sticky top-24">
            <Button variant="outline" className="w-full">
              <Share2 />
              Partilhar
            </Button>
          </div>
        </aside>
      </div>
    </article>
  );
}
