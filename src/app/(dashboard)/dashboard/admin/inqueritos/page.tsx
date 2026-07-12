import type { Metadata } from "next";

import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { SurveyManager } from "@/features/surveys/components/survey-manager";

export const metadata: Metadata = { title: "Inquéritos" };

export default function AdminSurveysPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <DashboardPageHeader
        title="Inquéritos"
        description="Crie inquéritos públicos, permita respostas anónimas ou autenticadas e acompanhe a participação."
      />
      <SurveyManager />
    </div>
  );
}
