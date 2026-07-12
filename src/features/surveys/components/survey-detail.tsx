"use client";

import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SurveyForm } from "@/features/surveys/components/survey-form";
import { getSurvey } from "@/features/surveys/services/surveys-service";
import { demoSurveys } from "@/lib/demo-data";
import type { Survey } from "@/types/domain";
import { formatDate } from "@/utils/format";

export function SurveyDetail({ id }: { id: string }) {
  const [survey, setSurvey] = useState<Survey | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSurvey(id)
      .then((item) => setSurvey(item ?? demoSurveys.find((entry) => entry.id === id) ?? null))
      .catch(() => setSurvey(demoSurveys.find((entry) => entry.id === id) ?? null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center text-sm text-muted-foreground">
        <LoaderCircle className="mr-2 size-4 animate-spin" />
        A carregar inquérito...
      </div>
    );
  }

  if (!survey) {
    return (
      <div className="content-grid py-10">
        <p className="text-sm text-muted-foreground">Inquérito não encontrado.</p>
        <Link href="/inqueritos" className="mt-4 text-sm font-medium text-primary hover:underline">
          ← Voltar aos inquéritos
        </Link>
      </div>
    );
  }

  const open = survey.status === "open";

  return (
    <>
      <section className="border-b bg-card">
        <div className="content-grid py-10">
          <Link href="/inqueritos" className="text-sm font-medium text-primary hover:underline">
            ← Voltar aos inquéritos
          </Link>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge variant={open ? "success" : "neutral"}>{open ? "Aberto" : "Encerrado"}</Badge>
            {survey.allowAnonymous ? <Badge variant="outline">Resposta anónima permitida</Badge> : null}
          </div>
          <h1 className="mt-4 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl">{survey.title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">{survey.summary}</p>
          <p className="mt-5 text-sm text-muted-foreground">
            {open ? `Aberto até ${formatDate(survey.closesAt)}` : `Encerrado em ${formatDate(survey.closesAt)}`} ·{" "}
            {survey.responsesCount} respostas
          </p>
        </div>
      </section>
      <div className="content-grid py-10">
        <Card className="max-w-3xl p-5 sm:p-6">
          <SurveyForm survey={survey} />
        </Card>
      </div>
    </>
  );
}
