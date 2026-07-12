import { FieldValue } from "firebase-admin/firestore";

import { adminDb } from "@/lib/firebase/admin";
import type { Survey, SurveyQuestion, SurveyResults } from "@/types/domain";

export function buildSurveyResults(
  surveyId: string,
  questions: SurveyQuestion[],
  responses: Array<{ answers: Record<string, string | string[]> }>
): SurveyResults {
  const totalResponses = responses.length;

  return {
    surveyId,
    totalResponses,
    questions: questions.map((question) => {
      if (question.type === "text") {
        return {
          questionId: question.id,
          prompt: question.prompt,
          type: question.type,
          textResponses: responses
            .map((response) => response.answers[question.id])
            .filter((value): value is string => typeof value === "string" && value.trim().length > 0)
        };
      }

      const counts = new Map<string, number>();
      for (const option of question.options) counts.set(option, 0);

      for (const response of responses) {
        const value = response.answers[question.id];
        if (question.type === "single_choice" && typeof value === "string") {
          counts.set(value, (counts.get(value) ?? 0) + 1);
        }
        if (question.type === "multiple_choice" && Array.isArray(value)) {
          for (const option of value) counts.set(option, (counts.get(option) ?? 0) + 1);
        }
      }

      const optionTotal =
        question.type === "multiple_choice"
          ? responses.filter((response) => Array.isArray(response.answers[question.id])).length
          : totalResponses;

      return {
        questionId: question.id,
        prompt: question.prompt,
        type: question.type,
        options: question.options.map((label) => {
          const count = counts.get(label) ?? 0;
          const denominator = optionTotal > 0 ? optionTotal : 1;
          return { label, count, percentage: Math.round((count / denominator) * 100) };
        })
      };
    })
  };
}

export async function getSurveyDocument(surveyId: string): Promise<Survey | null> {
  const snapshot = await adminDb.doc(`surveys/${surveyId}`).get();
  if (!snapshot.exists) return null;
  const data = snapshot.data()!;
  return {
    id: snapshot.id,
    title: String(data.title ?? ""),
    summary: String(data.summary ?? ""),
    status: data.status as Survey["status"],
    allowAnonymous: Boolean(data.allowAnonymous),
    createdBy: String(data.createdBy ?? ""),
    closesAt: String(data.closesAt ?? ""),
    questions: Array.isArray(data.questions) ? (data.questions as SurveyQuestion[]) : [],
    responsesCount: Number(data.responsesCount ?? 0)
  };
}

export async function loadSurveyResponses(
  surveyId: string
): Promise<Array<{ answers: Record<string, string | string[]> }>> {
  const snapshot = await adminDb.collection(`surveys/${surveyId}/responses`).get();
  return snapshot.docs.map((item) => ({
    answers: item.data().answers as Record<string, string | string[]>
  }));
}

export function validateAnswersAgainstSurvey(
  survey: Survey,
  answers: Record<string, string | string[]>
): string | null {
  if (survey.status !== "open") return "Este inquérito já não aceita respostas.";
  if (new Date(survey.closesAt).getTime() < Date.now()) return "O prazo para responder terminou.";

  for (const question of survey.questions) {
    const value = answers[question.id];
    if (question.required && (value === undefined || value === "" || (Array.isArray(value) && value.length === 0))) {
      return `A pergunta "${question.prompt}" é obrigatória.`;
    }
    if (question.type === "single_choice" && typeof value === "string" && !question.options.includes(value)) {
      return "Resposta inválida para uma pergunta de escolha única.";
    }
    if (question.type === "multiple_choice" && Array.isArray(value)) {
      if (value.some((option) => !question.options.includes(option))) {
        return "Resposta inválida para uma pergunta de múltipla escolha.";
      }
    }
  }

  return null;
}

export async function incrementSurveyResponses(surveyId: string): Promise<void> {
  await adminDb.doc(`surveys/${surveyId}`).update({
    responsesCount: FieldValue.increment(1)
  });
}
