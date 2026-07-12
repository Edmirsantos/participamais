import { ArrowRight, CalendarDays, Lightbulb, MapPin, MessageCircle, User } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CommentComposer, SupportButton } from "@/features/problems/components/problem-actions";
import { demoEvents, demoProblems, demoProjects } from "@/lib/demo-data";
import { formatDate } from "@/utils/format";

export function generateStaticParams() { return demoProblems.map((problem) => ({ id: problem.id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const problem = demoProblems.find((item) => item.id === id);
  return problem ? { title: problem.title, description: problem.description } : { title: "Problema não encontrado" };
}

export default async function ProblemDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const problem = demoProblems.find((item) => item.id === id);
  if (!problem) notFound();
  const event = demoEvents.find((item) => problem.relatedEventIds.includes(item.id));
  const project = demoProjects.find((item) => problem.relatedProjectIds.includes(item.id));

  return (
    <>
      <section className="border-b bg-card">
        <div className="content-grid py-8 sm:py-10">
          <Link href="/problemas" className="text-sm font-medium text-primary hover:underline">← Voltar aos problemas</Link>
          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
            <div><div className="flex flex-wrap gap-2"><StatusBadge status={problem.status} /><Badge variant="neutral">{problem.category}</Badge></div><h1 className="mt-4 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl">{problem.title}</h1><div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"><span className="flex items-center gap-1.5"><MapPin className="size-4 text-primary" />{problem.locality}, {problem.district}</span><span className="flex items-center gap-1.5"><User className="size-4" />{problem.authorName}</span><time dateTime={problem.createdAt}>{formatDate(problem.createdAt)}</time></div></div>
            <div className="flex flex-wrap gap-3 lg:justify-end"><SupportButton initialCount={problem.supportersCount} /><Button variant="outline" asChild><a href="#comentarios"><MessageCircle />{problem.commentsCount} comentários</a></Button></div>
          </div>
        </div>
      </section>
      <div className="content-grid grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <article>
          <div className="relative aspect-[16/8] overflow-hidden border-y bg-muted sm:rounded-lg sm:border"><Image src={problem.imageUrls[0] ?? ""} alt={`Local associado ao relato: ${problem.title}`} fill priority sizes="(max-width: 1024px) 100vw, 70vw" className="object-cover" /></div>
          <div className="prose prose-slate mt-8 max-w-none dark:prose-invert"><h2 className="text-2xl font-semibold">Descrição da situação</h2><p className="mt-4 text-base leading-8 text-muted-foreground">{problem.description}</p></div>
          <section className="mt-10"><h2 className="text-xl font-semibold">Sugestões da comunidade</h2><div className="mt-4 border-l-4 border-accent bg-accent/10 p-5"><div className="flex gap-3"><Lightbulb className="mt-0.5 size-5 shrink-0 text-emerald-700 dark:text-accent" /><div><h3 className="font-semibold">Mapear horários e zonas mais afetadas</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Registar as interrupções durante duas semanas e partilhar os dados com a entidade responsável antes do seminário.</p><p className="mt-3 text-xs text-muted-foreground">12 pessoas consideram esta sugestão útil</p></div></div></div></section>
          <section id="comentarios" className="mt-10 scroll-mt-24"><h2 className="text-xl font-semibold">Comentários</h2><div className="mt-4 space-y-3"><div className="border-y bg-card p-5 sm:rounded-lg sm:border"><p className="font-semibold">Celina Sacramento</p><p className="mt-2 text-sm leading-6 text-muted-foreground">Na zona de Praia Gamboa acontece sobretudo ao final da semana. Podemos ajudar a registar os horários.</p><p className="mt-3 text-xs text-muted-foreground">Há 2 dias</p></div><CommentComposer /></div></section>
        </article>
        <aside className="space-y-5 lg:sticky lg:top-24">
          <Card className="p-5"><h2 className="text-sm font-semibold">Acompanhamento</h2><ol className="mt-4 space-y-4 text-sm"><li className="flex gap-3"><span className="mt-1 size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" /><div><p className="font-medium">Relato validado</p><p className="text-xs text-muted-foreground">{formatDate(problem.createdAt)}</p></div></li><li className="flex gap-3"><span className="mt-1 size-2 rounded-full bg-amber-500 ring-4 ring-amber-500/15" /><div><p className="font-medium">Em análise comunitária</p><p className="text-xs text-muted-foreground">A recolher contexto e propostas</p></div></li><li className="flex gap-3 opacity-55"><span className="mt-1 size-2 rounded-full bg-muted-foreground ring-4 ring-muted" /><div><p className="font-medium">Próxima atualização</p><p className="text-xs text-muted-foreground">Após o encontro associado</p></div></li></ol></Card>
          {event ? <Card className="p-5"><CalendarDays className="size-5 text-primary" /><p className="mt-4 text-xs font-semibold uppercase text-primary" style={{ letterSpacing: "0.08em" }}>Evento relacionado</p><h2 className="mt-2 font-semibold">{event.title}</h2><Button variant="link" className="mt-2 h-auto p-0" asChild><Link href={`/eventos/${event.id}`}>Ver evento<ArrowRight /></Link></Button></Card> : null}
          {project ? <Card className="p-5"><p className="text-xs font-semibold uppercase text-primary" style={{ letterSpacing: "0.08em" }}>Projeto em resposta</p><h2 className="mt-2 font-semibold">{project.title}</h2><p className="mt-2 text-sm text-muted-foreground">Progresso atual: {project.progress}%</p><Button variant="link" className="mt-2 h-auto p-0" asChild><Link href={`/projetos/${project.id}`}>Acompanhar projeto<ArrowRight /></Link></Button></Card> : null}
        </aside>
      </div>
    </>
  );
}
