import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { SurveysExplorer } from "@/features/surveys/components/surveys-explorer";

export const metadata: Metadata = {
  title: "Inquéritos",
  description: "Responda a inquéritos públicos da plataforma, com ou sem conta."
};

export default function SurveysPage() {
  return (
    <>
      <PageHeader
        eyebrow="Participação aberta"
        title="Inquéritos públicos"
        description="Partilhe a sua opinião em temas definidos pela equipa da plataforma. Pode responder com ou sem conta, consoante cada inquérito."
      />
      <div className="content-grid py-10">
        <SurveysExplorer />
      </div>
    </>
  );
}
