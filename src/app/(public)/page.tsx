import {
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  MapPin,
  MessageSquareText,
  Search,
  Users
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ConsultationCard } from "@/features/consultations/components/consultation-card";
import { EventCard } from "@/features/events/components/event-card";
import { ArticleCard } from "@/features/magazine/components/article-card";
import { MapShell } from "@/features/organizations/components/map-shell";
import { ProblemCard } from "@/features/problems/components/problem-card";
import { ProjectCard } from "@/features/projects/components/project-card";
import { FeaturedSurveysSection } from "@/features/surveys/components/featured-surveys-section";
import {
  demoArticles,
  demoConsultations,
  demoEvents,
  demoOrganizations,
  demoProblems,
  demoProjects,
  platformStats
} from "@/lib/demo-data";
import { formatNumber } from "@/utils/format";

export const metadata: Metadata = {
  title: "A voz das comunidades de STP",
  description:
    "Reporte problemas, participe em consultas e acompanhe respostas comunitárias em São Tomé e Príncipe."
};

const statIcons = [CheckCircle2, Building2, CalendarDays, Users] as const;

export default function HomePage() {
  return (
    <>
      <FeaturedSurveysSection />

      <section className="relative border-b bg-card">
        <div
          id="mapa"
          className="relative isolate max-h-[48rem] min-h-[34rem] overflow-hidden sm:min-h-[calc(100svh-14rem)]"
        >
          <div className="absolute inset-0 bg-muted">
            <MapShell
              problems={demoProblems}
              organizations={demoOrganizations}
            />
          </div>
          <div className="pointer-events-none absolute inset-0 z-[300] bg-white/45 dark:bg-white/55 lg:bg-white/20 lg:dark:bg-white/25" />
          <div className="content-grid pointer-events-none relative z-[400] flex min-h-[34rem] items-center py-8 sm:min-h-[calc(100svh-14rem)] lg:py-10">
            <div className="pointer-events-auto max-w-xl text-slate-950 [text-shadow:0_1px_0_rgb(255_255_255_/_0.45)]">
              <Badge variant="success" className="mb-5">
                Participação cívica gratuita em STP
              </Badge>
              <h1 className="text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
                Problemas que a comunidade quer resolver
              </h1>
              <p className="mt-5 text-base leading-7 text-slate-700 sm:text-lg">
                Identifique uma situação no seu bairro, encontre iniciativas
                próximas e acompanhe como cada voz contribui para decisões e
                projetos concretos.
              </p>
              <form
                action="/problemas"
                className="mt-7 flex max-w-lg flex-col gap-2 sm:flex-row"
                role="search"
              >
                <div className="relative flex-1">
                  <Search
                    aria-hidden="true"
                    className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  />
                  <Input
                    name="q"
                    aria-label="Pesquisar problemas e localidades"
                    placeholder="Pesquisar tema ou localidade"
                    className="h-12 pl-10"
                  />
                </div>
                <Button size="lg" type="submit">
                  Pesquisar
                </Button>
              </form>
              <div className="mt-4 grid gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <Button className="w-full sm:w-auto" variant="accent" asChild>
                  <Link href="/problemas/novo">
                    <MessageSquareText />
                    Reportar um problema
                  </Link>
                </Button>
                <Button
                  className="w-full bg-white/85 sm:w-auto"
                  variant="secondary"
                  asChild
                >
                  <Link href="#mapa">
                    Explorar o mapa
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
              <p className="mt-4 flex w-fit items-center gap-2 rounded-sm bg-white/80 px-2 py-1.5 text-xs text-slate-700">
                <CheckCircle2 className="size-4 text-emerald-600" />
                Sem pagamentos. Os relatos públicos são moderados e protegidos.
              </p>
            </div>
            <div className="pointer-events-none absolute bottom-3 right-3 z-[400] hidden flex-wrap gap-2 rounded-md border bg-white/95 p-2 text-xs font-medium text-slate-900 shadow-soft backdrop-blur sm:flex">
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-red-500 ring-2 ring-white" />
                Problemas
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-blue-600 ring-2 ring-white" />
                Organizações
              </span>
            </div>
          </div>
        </div>

        <div className="border-t bg-background">
          <div className="content-grid grid grid-cols-2 divide-x divide-y sm:grid-cols-4 sm:divide-y-0">
            {platformStats.map((stat, index) => {
              const Icon = statIcons[index] ?? Users;
              return (
                <div
                  key={stat.label}
                  className="flex min-h-24 items-center gap-3 px-3 py-5 sm:px-5"
                >
                  <Icon
                    className="size-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xl font-bold tabular-nums sm:text-2xl">
                      {formatNumber(stat.value)}
                    </p>
                    <p className="text-xs leading-4 text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="content-grid">
          <SectionHeading
            eyebrow="Prioridades públicas"
            title="Relatos recentes da comunidade"
            description="Veja o que está a acontecer, apoie situações que também afetam a sua comunidade e acompanhe a evolução das respostas."
            action={
              <Button variant="outline" asChild>
                <Link href="/problemas">
                  Ver todos
                  <ArrowRight />
                </Link>
              </Button>
            }
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {demoProblems.slice(0, 3).map((problem, index) => (
              <Reveal key={problem.id} delay={index * 0.06}>
                <ProblemCard problem={problem} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section border-y bg-card">
        <div className="content-grid">
          <SectionHeading
            eyebrow="Agenda cívica"
            title="Encontros para ouvir, aprender e decidir"
            description="Seminários e conferências ligam os problemas reportados a conhecimento técnico e compromissos públicos."
            action={
              <Button variant="outline" asChild>
                <Link href="/eventos">
                  Agenda completa
                  <ArrowRight />
                </Link>
              </Button>
            }
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {demoEvents.slice(0, 3).map((event, index) => (
              <Reveal key={event.id} delay={index * 0.06}>
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="content-grid grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Auscultação comunitária"
              title="Decisões públicas começam por ouvir"
              description="Responda a consultas abertas e consulte resultados agregados, sempre de forma gratuita e transparente."
            />
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {demoConsultations.slice(0, 2).map((consultation) => (
                <ConsultationCard
                  key={consultation.id}
                  consultation={consultation}
                />
              ))}
            </div>
          </div>
          <aside className="border-y bg-primary p-6 text-primary-foreground sm:rounded-lg sm:border sm:p-8">
            <MapPin className="size-8" />
            <p
              className="mt-8 text-sm font-semibold uppercase"
              style={{ letterSpacing: "0.08em" }}
            >
              Diretório nacional
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight">
              Encontre quem já está a trabalhar perto de si
            </h2>
            <p className="mt-4 leading-7 text-primary-foreground/80">
              Descubra organizações por distrito e área de atuação, consulte
              contactos verificados e crie novas ligações locais.
            </p>
            <Button className="mt-7" variant="secondary" asChild>
              <Link href="/organizacoes">
                Explorar organizações
                <ArrowRight />
              </Link>
            </Button>
          </aside>
        </div>
      </section>

      <section className="page-section border-y bg-card">
        <div className="content-grid">
          <SectionHeading
            eyebrow="Impacto acompanhável"
            title="Projetos ligados aos problemas reais"
            description="Objetivos, responsáveis e métricas de impacto tornam o progresso compreensível para toda a comunidade."
            action={
              <Button variant="outline" asChild>
                <Link href="/projetos">
                  Todos os projetos
                  <ArrowRight />
                </Link>
              </Button>
            }
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {demoProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="content-grid">
          <SectionHeading
            eyebrow="Revista Participa+"
            title="Ciência explicada a partir do nosso contexto"
            description="Investigadores e especialistas partilham conhecimento rigoroso em linguagem clara e útil."
            action={
              <Button variant="outline" asChild>
                <Link href="/revista">
                  Ler a revista
                  <ArrowRight />
                </Link>
              </Button>
            }
          />
          <div className="mt-8 grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
            <ArticleCard article={demoArticles[0]!} featured />
            <div className="grid gap-5">
              {demoArticles.slice(1, 3).map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
