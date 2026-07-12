import { CalendarDays, CheckCircle2, Users, Video } from "lucide-react";

import { DashboardPageHeader } from "@/components/shared/dashboard-page-header";
import { StatCard } from "@/components/shared/stat-card";
import { EventManager } from "@/features/events/components/event-manager";
import { demoEvents } from "@/lib/demo-data";

export default function EventsManagementPage() { return <div className="mx-auto max-w-7xl"><DashboardPageHeader title="Gestão de eventos" description="Crie encontros, acompanhe inscrições e confirme presenças para certificados." /><div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Próximos" value="3" detail="Nas próximas 6 semanas" icon={CalendarDays} /><StatCard label="Inscritos" value="254" detail="76% da lotação" icon={Users} tone="green" /><StatCard label="Online/híbridos" value="3" detail="Salas configuradas" icon={Video} /><StatCard label="Certificados" value="138" detail="Emitidos este trimestre" icon={CheckCircle2} tone="neutral" /></div><EventManager events={demoEvents} /></div>; }
