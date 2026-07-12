const STORAGE_KEY = "participa_survey_token";

export function getOrCreateAnonymousSurveyToken(): string {
  if (typeof window === "undefined") return "";

  const existing = window.localStorage.getItem(STORAGE_KEY);
  if (existing) return existing;

  const token = crypto.randomUUID();
  window.localStorage.setItem(STORAGE_KEY, token);
  return token;
}

export function getAnsweredSurveyIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem("participa_survey_answered");
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function markSurveyAnswered(surveyId: string): void {
  if (typeof window === "undefined") return;
  const answered = new Set(getAnsweredSurveyIds());
  answered.add(surveyId);
  window.localStorage.setItem("participa_survey_answered", JSON.stringify(Array.from(answered)));
}

export function hasAnsweredSurveyLocally(surveyId: string): boolean {
  return getAnsweredSurveyIds().includes(surveyId);
}
