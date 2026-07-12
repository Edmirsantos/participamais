import { FieldValue } from "firebase-admin/firestore";
import { NextResponse, type NextRequest } from "next/server";

import { surveyResponseSchema } from "@/features/surveys/validators";
import {
  buildSurveyResults,
  getSurveyDocument,
  incrementSurveyResponses,
  loadSurveyResponses,
  validateAnswersAgainstSurvey
} from "@/lib/surveys/aggregate-results";
import { adminDb } from "@/lib/firebase/admin";
import { getOptionalFirestoreUser } from "@/lib/firebase/require-firestore-role";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id: surveyId } = await context.params;
    const parsed = surveyResponseSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Resposta inválida." }, { status: 400 });
    }

    const survey = await getSurveyDocument(surveyId);
    if (!survey) return NextResponse.json({ error: "Inquérito não encontrado." }, { status: 404 });

    const validationError = validateAnswersAgainstSurvey(survey, parsed.data.answers);
    if (validationError) return NextResponse.json({ error: validationError }, { status: 400 });

    const user = await getOptionalFirestoreUser(request);

    if (!user && !survey.allowAnonymous) {
      return NextResponse.json(
        { error: "Este inquérito requer início de sessão." },
        { status: 401 }
      );
    }

    const responseId = user?.uid ?? parsed.data.anonymousToken;
    if (!responseId) {
      return NextResponse.json({ error: "Token anónimo em falta." }, { status: 400 });
    }

    const existing = await adminDb.doc(`surveys/${surveyId}/responses/${responseId}`).get();
    if (existing.exists) {
      return NextResponse.json({ error: "Já respondeu a este inquérito." }, { status: 409 });
    }

    await adminDb.doc(`surveys/${surveyId}/responses/${responseId}`).set({
      answers: parsed.data.answers,
      userId: user?.uid ?? null,
      anonymousToken: user ? null : parsed.data.anonymousToken,
      submittedAt: FieldValue.serverTimestamp()
    });

    await incrementSurveyResponses(surveyId);

    const responses = await loadSurveyResponses(surveyId);
    const results = buildSurveyResults(surveyId, survey.questions, responses);

    return NextResponse.json({ ok: true, results }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  }
}
