"use client";

import { CheckCircle2, LoaderCircle, Plus, Trash2, X } from "lucide-react";
import type { FormEvent } from "react";
import { useCallback, useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  createSurvey,
  deleteSurvey,
  listAdminSurveys,
  updateSurveyStatus
} from "@/features/surveys/services/surveys-service";
import { demoSurveys } from "@/lib/demo-data";
import type { Survey, SurveyQuestion, SurveyQuestionType } from "@/types/domain";
import { formatDate } from "@/utils/format";

function emptyQuestion(): SurveyQuestion {
  return {
    id: crypto.randomUUID(),
    prompt: "",
    type: "single_choice",
    options: ["Opção 1", "Opção 2"],
    required: true
  };
}

export function SurveyManager() {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [usingDemo, setUsingDemo] = useState(false);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [questions, setQuestions] = useState<SurveyQuestion[]>([emptyQuestion()]);
  const [allowAnonymous, setAllowAnonymous] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const items = await listAdminSurveys();
      if (items.length > 0) {
        setSurveys(items);
        setUsingDemo(false);
      } else {
        setSurveys(demoSurveys);
        setUsingDemo(true);
      }
    } catch {
      setSurveys(demoSurveys);
      setUsingDemo(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  function updateQuestion(id: string, patch: Partial<SurveyQuestion>) {
    setQuestions((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function addQuestion() {
    setQuestions((current) => [...current, emptyQuestion()]);
  }

  function removeQuestion(id: string) {
    setQuestions((current) => (current.length > 1 ? current.filter((item) => item.id !== id) : current));
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setMessage(null);

    const form = new FormData(event.currentTarget);
    const title = String(form.get("title") ?? "").trim();
    const summary = String(form.get("summary") ?? "").trim();
    const closesAt = String(form.get("closesAt") ?? "");

    const preparedQuestions = questions.map((question) => ({
      ...question,
      prompt: question.prompt.trim(),
      options:
        question.type === "text"
          ? []
          : question.options.map((option) => option.trim()).filter(Boolean)
    }));

    try {
      await createSurvey({
        title,
        summary,
        allowAnonymous,
        closesAt: new Date(closesAt).toISOString(),
        questions: preparedQuestions
      });
      setCreating(false);
      setQuestions([emptyQuestion()]);
      setMessage("Inquérito criado como rascunho.");
      await load();
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Não foi possível criar. Confirme que tem perfil admin no Firestore."
      );
    } finally {
      setSaving(false);
    }
  }

  async function publishSurvey(id: string) {
    setError(null);
    try {
      await updateSurveyStatus(id, "open");
      setMessage("Inquérito publicado.");
      await load();
    } catch {
      setError("Não foi possível publicar o inquérito.");
    }
  }

  async function closeSurvey(id: string) {
    setError(null);
    try {
      await updateSurveyStatus(id, "closed");
      setMessage("Inquérito encerrado.");
      await load();
    } catch {
      setError("Não foi possível encerrar o inquérito.");
    }
  }

  async function removeSurvey(id: string) {
    setError(null);
    try {
      await deleteSurvey(id);
      setMessage("Inquérito removido.");
      await load();
    } catch {
      setError("Não foi possível remover o inquérito.");
    }
  }

  return (
    <>
      {message ? (
        <div className="mb-5 flex items-center gap-3 rounded-md border border-emerald-600/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
          <CheckCircle2 className="size-5" />
          {message}
          <Button className="ml-auto" size="sm" variant="ghost" onClick={() => setMessage(null)}>
            Fechar
          </Button>
        </div>
      ) : null}
      {error ? (
        <p className="mb-5 rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      {creating ? (
        <Card className="mb-6 overflow-hidden">
          <div className="flex items-center justify-between border-b px-5 py-4 sm:px-6">
            <div>
              <h3 className="font-semibold">Novo inquérito</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Criado como rascunho. Publique quando estiver pronto.
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setCreating(false)} aria-label="Fechar">
              <X />
            </Button>
          </div>
          <form className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6" onSubmit={save}>
            <Field className="sm:col-span-2" label="Título" htmlFor="survey-title" required>
              <Input id="survey-title" name="title" minLength={8} required />
            </Field>
            <Field className="sm:col-span-2" label="Contexto" htmlFor="survey-summary" required>
              <Textarea id="survey-summary" name="summary" minLength={30} required />
            </Field>
            <Field label="Data de encerramento" htmlFor="survey-closes" required>
              <Input id="survey-closes" name="closesAt" type="datetime-local" required />
            </Field>
            <Field label="Participação" htmlFor="survey-anonymous">
              <Select
                id="survey-anonymous"
                value={allowAnonymous ? "yes" : "no"}
                onChange={(event) => setAllowAnonymous(event.target.value === "yes")}
              >
                <option value="yes">Permitir respostas anónimas</option>
                <option value="no">Apenas utilizadores com sessão</option>
              </Select>
            </Field>
            <div className="space-y-5 sm:col-span-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">Perguntas</h4>
                <Button type="button" variant="outline" size="sm" onClick={addQuestion}>
                  <Plus />
                  Adicionar pergunta
                </Button>
              </div>
              {questions.map((question, index) => (
                <Card key={question.id} className="p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-semibold">Pergunta {index + 1}</p>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeQuestion(question.id)}
                      aria-label="Remover pergunta"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field className="sm:col-span-2" label="Enunciado" htmlFor={`prompt-${question.id}`}>
                      <Input
                        id={`prompt-${question.id}`}
                        value={question.prompt}
                        onChange={(event) => updateQuestion(question.id, { prompt: event.target.value })}
                        minLength={8}
                        required
                      />
                    </Field>
                    <Field label="Tipo" htmlFor={`type-${question.id}`}>
                      <Select
                        id={`type-${question.id}`}
                        value={question.type}
                        onChange={(event) =>
                          updateQuestion(question.id, {
                            type: event.target.value as SurveyQuestionType,
                            options: event.target.value === "text" ? [] : question.options
                          })
                        }
                      >
                        <option value="single_choice">Escolha única</option>
                        <option value="multiple_choice">Múltipla escolha</option>
                        <option value="text">Texto livre</option>
                      </Select>
                    </Field>
                    <Field label="Obrigatória" htmlFor={`required-${question.id}`}>
                      <Select
                        id={`required-${question.id}`}
                        value={question.required ? "yes" : "no"}
                        onChange={(event) =>
                          updateQuestion(question.id, { required: event.target.value === "yes" })
                        }
                      >
                        <option value="yes">Sim</option>
                        <option value="no">Não</option>
                      </Select>
                    </Field>
                    {question.type !== "text" ? (
                      <Field className="sm:col-span-2" label="Opções (uma por linha)" htmlFor={`options-${question.id}`}>
                        <Textarea
                          id={`options-${question.id}`}
                          value={question.options.join("\n")}
                          onChange={(event) =>
                            updateQuestion(question.id, {
                              options: event.target.value.split("\n").map((line) => line.trim())
                            })
                          }
                          required
                        />
                      </Field>
                    ) : null}
                  </div>
                </Card>
              ))}
            </div>
            <div className="flex justify-end gap-3 border-t pt-5 sm:col-span-2">
              <Button type="button" variant="ghost" onClick={() => setCreating(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? <LoaderCircle className="animate-spin" /> : null}
                {saving ? "A guardar..." : "Guardar rascunho"}
              </Button>
            </div>
          </form>
        </Card>
      ) : (
        <div className="mb-5 flex justify-end">
          <Button onClick={() => setCreating(true)}>
            <Plus />
            Novo inquérito
          </Button>
        </div>
      )}
      <Card className="overflow-hidden">
        <div className="border-b px-5 py-4 sm:px-6">
          <h3 className="font-semibold">Inquéritos da plataforma</h3>
        </div>
        {loading ? (
          <div className="flex items-center justify-center gap-2 px-5 py-10 text-sm text-muted-foreground">
            <LoaderCircle className="size-4 animate-spin" />
            A carregar...
          </div>
        ) : (
          <div className="divide-y">
            {surveys.map((survey) => (
              <div
                key={survey.id}
                className="grid gap-4 px-5 py-4 md:grid-cols-[1fr_auto_auto_auto] md:items-center sm:px-6"
              >
                <div>
                  <p className="text-sm font-semibold">{survey.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Até {formatDate(survey.closesAt)} · {survey.questions.length} perguntas ·{" "}
                    {survey.allowAnonymous ? "Anónimo permitido" : "Só com sessão"}
                  </p>
                </div>
                <Badge
                  variant={
                    survey.status === "open" ? "success" : survey.status === "draft" ? "warning" : "neutral"
                  }
                >
                  {survey.status === "open"
                    ? "Aberto"
                    : survey.status === "draft"
                      ? "Rascunho"
                      : "Encerrado"}
                </Badge>
                <div className="text-xs">
                  <p className="font-semibold">{survey.responsesCount}</p>
                  <p className="text-muted-foreground">respostas</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {!usingDemo && survey.status === "draft" ? (
                    <Button size="sm" onClick={() => publishSurvey(survey.id)}>
                      Publicar
                    </Button>
                  ) : null}
                  {!usingDemo && survey.status === "open" ? (
                    <Button size="sm" variant="outline" onClick={() => closeSurvey(survey.id)}>
                      Encerrar
                    </Button>
                  ) : null}
                  {!usingDemo && survey.status === "draft" ? (
                    <Button size="sm" variant="ghost" onClick={() => removeSurvey(survey.id)}>
                      Remover
                    </Button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </>
  );
}
