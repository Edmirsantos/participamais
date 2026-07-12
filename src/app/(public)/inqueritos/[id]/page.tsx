import type { Metadata } from "next";

import { SurveyDetail } from "@/features/surveys/components/survey-detail";
import { demoSurveys } from "@/lib/demo-data";

export function generateStaticParams() {
  return demoSurveys.map((survey) => ({ id: survey.id }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const survey = demoSurveys.find((item) => item.id === id);
  return { title: survey?.title ?? "Inquérito" };
}

export default async function SurveyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SurveyDetail id={id} />;
}
