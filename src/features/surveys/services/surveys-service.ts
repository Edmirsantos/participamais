import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from "firebase/firestore";

import { auth, db } from "@/lib/firebase/client";
import type { Survey, SurveyResults, SurveyStatus } from "@/types/domain";

function mapSurvey(id: string, data: Record<string, unknown>): Survey {
  return {
    id,
    title: String(data.title ?? ""),
    summary: String(data.summary ?? ""),
    status: (data.status as Survey["status"]) ?? "draft",
    allowAnonymous: Boolean(data.allowAnonymous),
    createdBy: String(data.createdBy ?? ""),
    closesAt: String(data.closesAt ?? ""),
    questions: Array.isArray(data.questions) ? (data.questions as Survey["questions"]) : [],
    responsesCount: Number(data.responsesCount ?? 0),
    createdAt: data.createdAt ? String(data.createdAt) : undefined
  };
}

export async function listPublicSurveys(): Promise<Survey[]> {
  const snapshot = await getDocs(
    query(collection(db, "surveys"), where("status", "in", ["open", "closed"]))
  );
  return snapshot.docs
    .map((item) => mapSurvey(item.id, item.data()))
    .sort((a, b) => new Date(b.closesAt).getTime() - new Date(a.closesAt).getTime());
}

export async function listAdminSurveys(): Promise<Survey[]> {
  const snapshot = await getDocs(collection(db, "surveys"));
  return snapshot.docs
    .map((item) => mapSurvey(item.id, item.data()))
    .sort((a, b) => new Date(b.closesAt).getTime() - new Date(a.closesAt).getTime());
}

export async function getSurvey(id: string): Promise<Survey | null> {
  const snapshot = await getDoc(doc(db, "surveys", id));
  return snapshot.exists() ? mapSurvey(snapshot.id, snapshot.data()) : null;
}

export async function createSurvey(
  input: Omit<Survey, "id" | "responsesCount" | "createdBy" | "status" | "createdAt">
): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error("UNAUTHENTICATED");

  const created = await addDoc(collection(db, "surveys"), {
    ...input,
    status: "draft",
    createdBy: user.uid,
    responsesCount: 0,
    createdAt: serverTimestamp()
  });
  return created.id;
}

export async function updateSurveyStatus(id: string, status: SurveyStatus): Promise<void> {
  await updateDoc(doc(db, "surveys", id), { status, updatedAt: serverTimestamp() });
}

export async function deleteSurvey(id: string): Promise<void> {
  await deleteDoc(doc(db, "surveys", id));
}

export async function submitSurveyResponse(input: {
  surveyId: string;
  answers: Record<string, string | string[]>;
  anonymousToken?: string;
}): Promise<{ ok: true; results?: SurveyResults }> {
  const user = auth.currentUser;
  const headers: Record<string, string> = { "content-type": "application/json" };

  if (user) {
    const token = await user.getIdToken();
    headers.authorization = `Bearer ${token}`;
  }

  const response = await fetch(`/api/surveys/${input.surveyId}/respond`, {
    method: "POST",
    headers,
    body: JSON.stringify({ answers: input.answers, anonymousToken: input.anonymousToken })
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(payload?.error ?? "Não foi possível enviar a resposta.");
  }

  return response.json() as Promise<{ ok: true; results?: SurveyResults }>;
}

export async function fetchSurveyResults(surveyId: string): Promise<SurveyResults> {
  const response = await fetch(`/api/surveys/${surveyId}/results`);
  if (!response.ok) throw new Error("Não foi possível carregar os resultados.");
  return response.json() as Promise<SurveyResults>;
}

export async function saveSurveyDraft(
  id: string,
  input: Omit<Survey, "id" | "responsesCount" | "createdBy" | "status" | "createdAt">
): Promise<void> {
  await setDoc(
    doc(db, "surveys", id),
    { ...input, updatedAt: serverTimestamp() },
    { merge: true }
  );
}
