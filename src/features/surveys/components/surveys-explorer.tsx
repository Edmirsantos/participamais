"use client";

import { LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { SurveyCard } from "@/features/surveys/components/survey-card";
import { listPublicSurveys } from "@/features/surveys/services/surveys-service";
import { demoSurveys } from "@/lib/demo-data";
import type { Survey } from "@/types/domain";

export function SurveysExplorer() {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    listPublicSurveys()
      .then((items) => setSurveys(items.length > 0 ? items : demoSurveys))
      .catch(() => {
        setError(true);
        setSurveys(demoSurveys);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-40 items-center justify-center text-sm text-muted-foreground">
        <LoaderCircle className="mr-2 size-4 animate-spin" />
        A carregar inquéritos...
      </div>
    );
  }

  const open = surveys.filter((item) => item.status === "open");
  const closed = surveys.filter((item) => item.status === "closed");

  return (
    <>
      {error ? (
        <p className="mb-6 rounded-md border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
          Não foi possível ligar ao Firestore. A mostrar inquéritos de demonstração.
        </p>
      ) : null}
      <section>
        <h2 className="text-xl font-semibold">Abertos à participação</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {open.map((survey) => (
            <SurveyCard key={survey.id} survey={survey} />
          ))}
        </div>
      </section>
      <section className="mt-12 border-t pt-10">
        <h2 className="text-xl font-semibold">Inquéritos encerrados</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {closed.map((survey) => (
            <SurveyCard key={survey.id} survey={survey} />
          ))}
        </div>
      </section>
    </>
  );
}
