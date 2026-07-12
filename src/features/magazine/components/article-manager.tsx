"use client";

import { CheckCircle2, Edit3, Eye, LoaderCircle, Plus, X } from "lucide-react";
import { useState } from "react";

import { RichEditor } from "@/features/magazine/components/rich-editor";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { Article } from "@/types/domain";
import { formatDate } from "@/utils/format";

export function ArticleManager({ articles }: { articles: Article[] }) {
  const [editing, setEditing] = useState(false); const [saving, setSaving] = useState(false); const [saved, setSaved] = useState(false);
  async function save() { setSaving(true); await new Promise((resolve) => setTimeout(resolve, 500)); setSaving(false); setSaved(true); window.setTimeout(() => setSaved(false), 2000); }
  if (editing) return <div><div className="mb-5 flex items-center justify-between"><div><h3 className="text-lg font-semibold">Novo artigo</h3><p className="mt-1 text-xs text-muted-foreground">O rascunho é guardado apenas para a equipa editorial.</p></div><Button variant="ghost" size="icon" onClick={() => setEditing(false)} aria-label="Fechar editor"><X /></Button></div><div className="grid gap-5"><Field label="Título" htmlFor="article-title"><Input id="article-title" placeholder="Título claro e informativo" /></Field><div className="grid gap-5 sm:grid-cols-2"><Field label="Categoria" htmlFor="article-category"><Select id="article-category"><option>Ciência e sociedade</option><option>Ambiente</option><option>Inclusão</option><option>Saúde</option></Select></Field><Field label="Etiquetas" htmlFor="article-tags"><Input id="article-tags" placeholder="dados, participação, STP" /></Field></div><div><p className="mb-2 text-sm font-semibold">Conteúdo</p><RichEditor /></div><div className="flex flex-col gap-3 border-t pt-5 sm:flex-row sm:justify-end"><Button variant="outline" onClick={() => setEditing(false)}>Guardar rascunho</Button><Button onClick={save} disabled={saving}>{saving ? <LoaderCircle className="animate-spin" /> : saved ? <CheckCircle2 /> : <Edit3 />}{saving ? "A enviar..." : saved ? "Enviado" : "Enviar para revisão"}</Button></div></div></div>;
  return <><div className="mb-5 flex justify-end"><Button onClick={() => setEditing(true)}><Plus />Novo artigo</Button></div><Card className="overflow-hidden"><div className="border-b px-5 py-4 sm:px-6"><h3 className="font-semibold">Conteúdos editoriais</h3></div><div className="divide-y">{articles.map((article, index) => <div key={article.id} className="grid gap-4 px-5 py-4 md:grid-cols-[1fr_auto_auto_auto] md:items-center sm:px-6"><div><p className="text-sm font-semibold">{article.title}</p><p className="mt-1 text-xs text-muted-foreground">{article.authorName} · {formatDate(article.publishedAt)}</p></div><Badge variant={index === 0 ? "success" : index === 1 ? "warning" : "neutral"}>{index === 0 ? "Publicado" : index === 1 ? "Em revisão" : "Rascunho"}</Badge><span className="flex items-center gap-1.5 text-xs text-muted-foreground"><Eye className="size-3.5" />{index === 0 ? "1 108" : "742"}</span><Button size="sm" variant="outline">Editar</Button></div>)}</div></Card></>;
}
