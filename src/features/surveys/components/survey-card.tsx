import { ArrowRight, CalendarClock, Globe, Users } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Survey } from "@/types/domain";
import { formatDate } from "@/utils/format";

export function SurveyCard({ survey }: { survey: Survey }) {
  const open = survey.status === "open";
  return (
    <Card className="flex h-full flex-col p-5">
      <div className="flex items-center justify-between gap-3">
        <Badge variant={open ? "success" : "neutral"}>{open ? "Aberto" : "Encerrado"}</Badge>
        {survey.allowAnonymous ? (
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Globe className="size-3.5" />
            Resposta anónima
          </span>
        ) : null}
      </div>
      <h3 className="mt-4 text-lg font-semibold leading-snug">{survey.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{survey.summary}</p>
      <div className="mt-5 grid grid-cols-2 gap-3 border-y py-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <CalendarClock className="size-4 text-primary" />
          {open ? `Até ${formatDate(survey.closesAt)}` : `Terminou ${formatDate(survey.closesAt)}`}
        </span>
        <span className="flex items-center gap-1.5">
          <Users className="size-4 text-primary" />
          {survey.responsesCount} respostas
        </span>
      </div>
      <p className="mt-4 text-xs font-medium text-muted-foreground">
        {survey.questions.length} {survey.questions.length === 1 ? "pergunta" : "perguntas"}
      </p>
      <Button className="mt-5 w-full" variant={open ? "default" : "outline"} asChild>
        <Link href={`/inqueritos/${survey.id}`}>
          {open ? "Responder" : "Ver resultados"}
          <ArrowRight />
        </Link>
      </Button>
    </Card>
  );
}
