import { BarChart3, CheckCircle2, Clock3, Users } from "lucide-react";

import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { StatCard } from "@/components/shared/stat-card";
import { ConsultationManager } from "@/features/consultations/components/consultation-manager";
import { demoConsultations } from "@/lib/demo-data";

export default function ConsultationsManagementPage() { return <div className="mx-auto max-w-7xl"><DashboardPageHeader title="Consultas públicas" description="Crie auscultações, acompanhe participação e publique resultados agregados." /><div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Abertas" value="2" detail="Encerram este mês" icon={Clock3} /><StatCard label="Participantes" value="903" detail="+14% neste trimestre" icon={Users} tone="green" /><StatCard label="Taxa de conclusão" value="82%" detail="Média das consultas" icon={CheckCircle2} /><StatCard label="Resultados publicados" value="8" detail="100% das encerradas" icon={BarChart3} tone="neutral" /></div><ConsultationManager consultations={demoConsultations} /></div>; }
