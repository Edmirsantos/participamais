import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { ConsultationCard } from "@/features/consultations/components/consultation-card";
import { demoConsultations } from "@/lib/demo-data";

export const metadata: Metadata = { title: "Consultas públicas", description: "Auscultações comunitárias gratuitas, abertas e com resultados transparentes." };
export default function ConsultationsPage() { const open = demoConsultations.filter((item) => item.status === "open"); const closed = demoConsultations.filter((item) => item.status === "closed"); return <><PageHeader eyebrow="Auscultação comunitária" title="Consultas públicas" description="Dê a sua opinião sobre temas concretos e acompanhe os resultados agregados de cada auscultação." /><div className="content-grid py-10"><section><h2 className="text-xl font-semibold">Abertas à participação</h2><div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{open.map((item) => <ConsultationCard key={item.id} consultation={item} />)}</div></section><section className="mt-12 border-t pt-10"><h2 className="text-xl font-semibold">Consultas encerradas</h2><div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{closed.map((item) => <ConsultationCard key={item.id} consultation={item} />)}</div></section></div></>; }
