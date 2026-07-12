import { NextResponse, type NextRequest } from "next/server";

import {
  buildSurveyResults,
  getSurveyDocument,
  loadSurveyResponses
} from "@/lib/surveys/aggregate-results";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id: surveyId } = await context.params;
    const survey = await getSurveyDocument(surveyId);
    if (!survey) return NextResponse.json({ error: "Inquérito não encontrado." }, { status: 404 });
    if (survey.status === "draft") {
      return NextResponse.json({ error: "Inquérito indisponível." }, { status: 404 });
    }

    const responses = await loadSurveyResponses(surveyId);
    const results = buildSurveyResults(surveyId, survey.questions, responses);
    return NextResponse.json(results);
  } catch {
    return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  }
}
