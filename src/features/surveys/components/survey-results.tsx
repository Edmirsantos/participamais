"use client";

import { CheckCircle2 } from "lucide-react";

import { Progress } from "@/components/ui/progress";
import type { SurveyResults } from "@/types/domain";

export function SurveyResultsView({ results }: { results: SurveyResults }) {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
        <CheckCircle2 className="size-5" />
        <p className="font-semibold">Resultados agregados · {results.totalResponses} respostas</p>
      </div>
      {results.questions.map((question) => (
        <section key={question.questionId}>
          <h3 className="text-lg font-semibold">{question.prompt}</h3>
          {question.type === "text" ? (
            <ul className="mt-4 space-y-3">
              {(question.textResponses ?? []).length === 0 ? (
                <p className="text-sm text-muted-foreground">Sem respostas textuais.</p>
              ) : (
                question.textResponses?.map((answer, index) => (
                  <li
                    key={`${question.questionId}-${index}`}
                    className="rounded-md border bg-muted/20 px-4 py-3 text-sm leading-6"
                  >
                    {answer}
                  </li>
                ))
              )}
            </ul>
          ) : (
            <div className="mt-4 space-y-4">
              {question.options?.map((option) => (
                <div key={option.label}>
                  <div className="mb-2 flex justify-between gap-3 text-sm">
                    <span className="font-medium">{option.label}</span>
                    <span className="font-bold tabular-nums">{option.percentage}%</span>
                  </div>
                  <Progress value={option.percentage} />
                  <p className="mt-1 text-xs text-muted-foreground">{option.count} respostas</p>
                </div>
              ))}
            </div>
          )}
        </section>
      ))}
      <p className="text-xs leading-5 text-muted-foreground">
        Os resultados são agregados e não identificam participantes individuais.
      </p>
    </div>
  );
}
