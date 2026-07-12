import { BarChart3, CheckCircle2, Clock3, Users } from "lucide-react";

import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { StatCard } from "@/components/shared/stat-card";
import { ReportsDashboard } from "@/features/admin/components/reports-dashboard";

export default function ReportsPage() { return <div className="mx-auto max-w-7xl"><DashboardPageHeader title="Relatórios" description="Indicadores agregados de participação, resposta, alcance e distribuição territorial." /><div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Participantes únicos" value="4 318" detail="No período selecionado" icon={Users} /><StatCard label="Taxa de resposta" value="68%" detail="Problemas com atualização" icon={CheckCircle2} tone="green" /><StatCard label="Tempo mediano" value="12 dias" detail="Até primeira resposta" icon={Clock3} /><StatCard label="Dados completos" value="94%" detail="Registos válidos" icon={BarChart3} tone="neutral" /></div><ReportsDashboard /></div>; }
