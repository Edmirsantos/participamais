import { Eye, Radio, Video, View } from "lucide-react";

import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StreamManager } from "@/features/streaming/components/stream-manager";
import { demoStreams } from "@/lib/demo-data";

export default function StreamingManagementPage() { return <div className="mx-auto max-w-7xl"><DashboardPageHeader title="Transmissões" description="Prepare salas LiveKit, acompanhe o direto e disponibilize gravações sob demanda." /><div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Em direto" value="1" detail="84 espectadores" icon={Radio} /><StatCard label="Agendadas" value="1" detail="Próximos 30 dias" icon={Video} tone="green" /><StatCard label="Visualizações" value="4 820" detail="+24% este mês" icon={Eye} /><StatCard label="Horas assistidas" value="1 146" detail="Todas as gravações" icon={View} tone="neutral" /></div><StreamManager streams={demoStreams} /></div>; }
