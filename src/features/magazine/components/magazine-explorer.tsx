"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { EmptyState } from "@/components/shared/data-state";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ArticleCard } from "@/features/magazine/components/article-card";
import type { Article } from "@/types/domain";

export function MagazineExplorer({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState(""); const [category, setCategory] = useState("all");
  const categories = useMemo(() => Array.from(new Set(articles.map((item) => item.category))), [articles]);
  const filtered = useMemo(() => { const value = query.toLocaleLowerCase("pt").trim(); return articles.filter((item) => (value.length === 0 || `${item.title} ${item.excerpt} ${item.tags.join(" ")}`.toLocaleLowerCase("pt").includes(value)) && (category === "all" || item.category === category)); }, [articles, category, query]);
  return <><div className="flex flex-col gap-3 border-y py-5 sm:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pesquisar título, tema ou palavra-chave" aria-label="Pesquisar artigos" /></div><Select className="sm:w-56" value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Categoria"><option value="all">Todas as categorias</option>{categories.map((item) => <option key={item}>{item}</option>)}</Select></div>{filtered.length ? <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{filtered.map((article) => <ArticleCard key={article.id} article={article} />)}</div> : <EmptyState title="Nenhum artigo encontrado" description="Tente outra palavra-chave ou consulte todas as categorias." />}</>;
}
