import {
  ArrowRight,
  Building2,
  CalendarClock,
  Link2,
  MapPin,
  Target
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { demoProblems, demoProjects } from "@/lib/demo-data";
import { formatDate, formatNumber } from "@/utils/format";

export function generateStaticParams() {
  return demoProjects.map((project) => ({ id: project.id }));
}
export async function generateMetadata({
  params
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return {
    title:
      demoProjects.find((project) => project.id === id)?.title ??
      "Projeto"
  };
}
export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = demoProjects.find((item) => item.id === id);
  if (!project) notFound();
  const related = demoProblems.filter((problem) =>
    project.relatedProblemIds.includes(problem.id)
  );
  return (
    <>
      <section className="relative isolate min-h-[29rem] overflow-hidden bg-foreground text-white">
        <Image
          src={project.coverUrl}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-black/65" />
        <div className="content-grid flex min-h-[29rem] flex-col justify-end py-10">
          <Link
            href="/projetos"
            className="mb-auto w-fit text-sm font-medium text-white/85"
          >
            ← Voltar aos projetos
          </Link>
          <div className="flex flex-wrap gap-2">
            {project.sdgs.map((sdg) => (
              <Badge
                key={sdg}
                variant="outline"
                className="border-white/50 bg-black/30 text-white"
              >
                ODS {sdg}
              </Badge>
            ))}
          </div>
          <h1 className="mt-4 max-w-4xl text-3xl font-bold sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/80">
            {project.summary}
          </p>
        </div>
      </section>
      <div className="content-grid grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <article>
          <h2 className="text-2xl font-semibold">Objetivo do projeto</h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            {project.description}
          </p>
          <section className="mt-10">
            <div className="flex items-end justify-between">
              <h2 className="text-xl font-semibold">Métricas de impacto</h2>
              <span className="text-sm font-bold text-primary">
                {project.progress}% concluído
              </span>
            </div>
            <Progress value={project.progress} className="mt-4 h-3" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.metrics.map((metric) => (
                <Card key={metric.label} className="p-5">
                  <Target className="size-5 text-primary" />
                  <p className="mt-4 text-sm text-muted-foreground">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-2xl font-bold tabular-nums">
                    {formatNumber(metric.value)}{" "}
                    <span className="text-sm font-medium text-muted-foreground">
                      {metric.unit}
                    </span>
                  </p>
                </Card>
              ))}
            </div>
          </section>
          {related.length ? (
            <section className="mt-10">
              <h2 className="text-xl font-semibold">
                Problemas a que responde
              </h2>
              <div className="mt-4 space-y-3">
                {related.map((problem) => (
                  <Link
                    key={problem.id}
                    href={`/problemas/${problem.id}`}
                    className="flex items-center justify-between gap-4 rounded-md border bg-card p-4 hover:border-primary/40"
                  >
                    <div>
                      <p className="text-xs font-semibold text-primary">
                        {problem.category}
                      </p>
                      <p className="mt-1 font-medium">{problem.title}</p>
                    </div>
                    <Link2 className="size-4 shrink-0 text-primary" />
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </article>
        <aside className="space-y-5 lg:sticky lg:top-24">
          <Card className="p-5">
            <dl className="space-y-4 text-sm">
              <div className="flex gap-3">
                <Building2 className="size-5 text-primary" />
                <div>
                  <dt className="text-xs text-muted-foreground">
                    Entidade responsável
                  </dt>
                  <dd className="font-medium">{project.organizationName}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="size-5 text-primary" />
                <div>
                  <dt className="text-xs text-muted-foreground">Distrito</dt>
                  <dd className="font-medium">{project.district}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <CalendarClock className="size-5 text-primary" />
                <div>
                  <dt className="text-xs text-muted-foreground">
                    Última atualização
                  </dt>
                  <dd className="font-medium">
                    {formatDate(project.updatedAt)}
                  </dd>
                </div>
              </div>
            </dl>
            <Button className="mt-5 w-full" variant="outline" asChild>
              <Link href={`/organizacoes/${project.organizationId}`}>
                Ver organização
                <ArrowRight />
              </Link>
            </Button>
          </Card>
        </aside>
      </div>
    </>
  );
}
