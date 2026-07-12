import { ArrowRight, CalendarClock, ClipboardList, Globe, Users } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Survey } from "@/types/domain";
import { formatDate } from "@/utils/format";

export function FeaturedSurveyCard({ survey, featured = false }: { survey: Survey; featured?: boolean }) {
  if (featured) {
    return (
      <article className="relative overflow-hidden rounded-lg border border-white/20 bg-white/10 p-6 text-white shadow-lift backdrop-blur sm:p-8">
        <div className="absolute -right-8 -top-8 size-40 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-white/30 bg-white/15 text-white">Aberto agora</Badge>
            {survey.allowAnonymous ? (
              <span className="flex items-center gap-1.5 text-xs text-white/80">
                <Globe className="size-3.5" />
                Resposta anónima
              </span>
            ) : null}
          </div>
          <h3 className="mt-5 max-w-2xl text-2xl font-bold leading-tight sm:text-3xl">{survey.title}</h3>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85">{survey.summary}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/80">
            <span className="flex items-center gap-2">
              <CalendarClock className="size-4" />
              Até {formatDate(survey.closesAt)}
            </span>
            <span className="flex items-center gap-2">
              <Users className="size-4" />
              {survey.responsesCount} respostas
            </span>
            <span className="flex items-center gap-2">
              <ClipboardList className="size-4" />
              {survey.questions.length} {survey.questions.length === 1 ? "pergunta" : "perguntas"}
            </span>
          </div>
          <Button className="mt-8" size="lg" variant="secondary" asChild>
            <Link href={`/inqueritos/${survey.id}`}>
              Responder agora
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </article>
    );
  }

  return (
    <article className="flex h-full flex-col rounded-lg border border-white/20 bg-white/10 p-5 text-white backdrop-blur">
      <Badge className="w-fit border-white/30 bg-white/15 text-white">Aberto</Badge>
      <h3 className="mt-4 text-lg font-semibold leading-snug">{survey.title}</h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-white/80">{survey.summary}</p>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs text-white/75">
        <span className="flex items-center gap-1.5">
          <Users className="size-3.5" />
          {survey.responsesCount} respostas
        </span>
        <span>Até {formatDate(survey.closesAt)}</span>
      </div>
      <Button className="mt-4 w-full" variant="secondary" asChild>
        <Link href={`/inqueritos/${survey.id}`}>
          Participar
          <ArrowRight />
        </Link>
      </Button>
    </article>
  );
}
