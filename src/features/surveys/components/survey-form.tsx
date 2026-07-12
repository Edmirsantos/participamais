"use client";

import { onAuthStateChanged, type User } from "firebase/auth";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SurveyResultsView } from "@/features/surveys/components/survey-results";
import {
  fetchSurveyResults,
  submitSurveyResponse
} from "@/features/surveys/services/surveys-service";
import { demoSurveys } from "@/lib/demo-data";
import { auth } from "@/lib/firebase/client";
import type { Survey, SurveyResults } from "@/types/domain";
import {
  getOrCreateAnonymousSurveyToken,
  hasAnsweredSurveyLocally,
  markSurveyAnswered
} from "@/utils/survey-token";

type FormState = "form" | "submitting" | "results";

export function SurveyForm({ survey }: { survey: Survey }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [state, setState] = useState<FormState>(survey.status === "closed" ? "results" : "form");
  const [results, setResults] = useState<SurveyResults | null>(null);
  const [error, setError] = useState<string | null>(null);

  const open = survey.status === "open";
  const alreadyAnswered = hasAnsweredSurveyLocally(survey.id);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (current) => {
      setUser(current);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (survey.status === "closed" || alreadyAnswered) {
      fetchSurveyResults(survey.id)
        .then(setResults)
        .catch(() => setResults(null));
    }
  }, [alreadyAnswered, survey.id, survey.status]);

  function setSingleAnswer(questionId: string, value: string) {
    setAnswers((current) => ({ ...current, [questionId]: value }));
  }

  function toggleMultipleAnswer(questionId: string, option: string) {
    setAnswers((current) => {
      const existing = Array.isArray(current[questionId]) ? (current[questionId] as string[]) : [];
      const next = existing.includes(option)
        ? existing.filter((item) => item !== option)
        : [...existing, option];
      return { ...current, [questionId]: next };
    });
  }

  async function submit() {
    setError(null);
    setState("submitting");
    try {
      const payload = await submitSurveyResponse({
        surveyId: survey.id,
        answers,
        anonymousToken: user ? undefined : getOrCreateAnonymousSurveyToken()
      });
      markSurveyAnswered(survey.id);
      setResults(payload.results ?? null);
      setState("results");
    } catch (submitError) {
      const isDemoSurvey = demoSurveys.some((item) => item.id === survey.id);
      if (isDemoSurvey) {
        const demoResults: SurveyResults = {
          surveyId: survey.id,
          totalResponses: survey.responsesCount + 1,
          questions: survey.questions.map((question) => {
            const value = answers[question.id];
            if (question.type === "text") {
              return {
                questionId: question.id,
                prompt: question.prompt,
                type: question.type,
                textResponses: typeof value === "string" && value.trim() ? [value] : []
              };
            }
            return {
              questionId: question.id,
              prompt: question.prompt,
              type: question.type,
              options: question.options.map((label) => ({
                label,
                count:
                  question.type === "single_choice"
                    ? value === label
                      ? 1
                      : 0
                    : Array.isArray(value) && value.includes(label)
                      ? 1
                      : 0,
                percentage:
                  question.type === "single_choice"
                    ? value === label
                      ? 100
                      : 0
                    : Array.isArray(value) && value.includes(label)
                      ? Math.round(100 / Math.max(value.length, 1))
                      : 0
              }))
            };
          })
        };
        markSurveyAnswered(survey.id);
        setResults(demoResults);
        setState("results");
        return;
      }
      setError(submitError instanceof Error ? submitError.message : "Não foi possível enviar.");
      setState("form");
    }
  }

  if (!authReady) {
    return (
      <div className="flex min-h-40 items-center justify-center text-sm text-muted-foreground">
        <LoaderCircle className="mr-2 size-4 animate-spin" />
        A carregar inquérito...
      </div>
    );
  }

  if (!open && !results) {
    return (
      <div className="flex min-h-40 items-center justify-center text-sm text-muted-foreground">
        <LoaderCircle className="mr-2 size-4 animate-spin" />
        A carregar resultados...
      </div>
    );
  }

  if (state === "results" && results) {
    return <SurveyResultsView results={results} />;
  }

  if (alreadyAnswered) {
    return (
      <div className="rounded-md border border-emerald-600/25 bg-emerald-500/10 px-4 py-3 text-sm">
        <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-200">
          <CheckCircle2 className="size-5" />
          Já respondeu a este inquérito neste dispositivo.
        </div>
      </div>
    );
  }

  if (!user && !survey.allowAnonymous) {
    return (
      <div className="rounded-md border bg-muted/30 px-4 py-5 text-sm">
        <p className="font-medium">Este inquérito requer início de sessão.</p>
        <p className="mt-2 text-muted-foreground">
          Entre na plataforma para responder e associar a resposta à sua conta.
        </p>
        <Button className="mt-4" asChild>
          <a href={`/entrar?next=/inqueritos/${survey.id}`}>Entrar</a>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {!user && survey.allowAnonymous ? (
        <p className="rounded-md border bg-muted/20 px-4 py-3 text-sm text-muted-foreground">
          Pode responder sem conta. A resposta é anónima e não identifica o participante.
        </p>
      ) : null}
      {survey.questions.map((question) => (
        <Field
          key={question.id}
          label={question.prompt}
          htmlFor={`question-${question.id}`}
          required={question.required}
        >
          {question.type === "text" ? (
            <Textarea
              id={`question-${question.id}`}
              rows={4}
              value={typeof answers[question.id] === "string" ? answers[question.id] : ""}
              onChange={(event) => setSingleAnswer(question.id, event.target.value)}
            />
          ) : question.type === "single_choice" ? (
            <div className="space-y-3">
              {question.options.map((option) => (
                <label
                  key={option}
                  className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors ${
                    answers[question.id] === option ? "border-primary bg-secondary" : "hover:border-primary/40"
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option}
                    checked={answers[question.id] === option}
                    onChange={() => setSingleAnswer(question.id, option)}
                    className="mt-1 size-4 accent-blue-600"
                  />
                  <span className="text-sm font-medium">{option}</span>
                </label>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {question.options.map((option) => {
                const current = answers[question.id];
                const selected = Array.isArray(current) ? current.includes(option) : false;
                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors ${
                      selected ? "border-primary bg-secondary" : "hover:border-primary/40"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => toggleMultipleAnswer(question.id, option)}
                      className="mt-1 size-4 accent-blue-600"
                    />
                    <span className="text-sm font-medium">{option}</span>
                  </label>
                );
              })}
            </div>
          )}
        </Field>
      ))}
      {error ? (
        <p className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      <Button className="w-full" size="lg" onClick={submit} disabled={state === "submitting"}>
        {state === "submitting" ? <LoaderCircle className="animate-spin" /> : null}
        {state === "submitting" ? "A enviar..." : "Enviar resposta"}
      </Button>
    </div>
  );
}
