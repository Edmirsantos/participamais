"use client";

import { Download, FileSpreadsheet } from "lucide-react";
import { useState } from "react";

import { ParticipationChart } from "@/features/admin/components/participation-chart";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";

export function ReportsDashboard() {
  const [period, setPeriod] = useState("6m");
  return <><div className="mb-5 flex flex-col gap-3 sm:flex-row sm:justify-end"><Select className="sm:w-52" value={period} onChange={(event) => setPeriod(event.target.value)} aria-label="Período"><option value="30d">Últimos 30 dias</option><option value="3m">Últimos 3 meses</option><option value="6m">Últimos 6 meses</option><option value="1y">Último ano</option></Select><Button variant="outline" asChild><a href={`/api/reports?period=${period}`}><Download />Exportar CSV</a></Button></div><div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]"><Card className="p-5 sm:p-6"><div className="mb-5"><h3 className="font-semibold">Evolução da participação</h3><p className="mt-1 text-xs text-muted-foreground">Índices normalizados por mês</p></div><ParticipationChart /></Card><Card className="p-5 sm:p-6"><h3 className="font-semibold">Relatórios disponíveis</h3><div className="mt-5 space-y-3">{["Participação por distrito", "Ciclo de resolução dos problemas", "Inscrições e presença em eventos", "Alcance das transmissões"].map((label) => <button key={label} className="flex w-full items-center gap-3 rounded-md border p-3 text-left text-sm font-medium transition-colors hover:border-primary/40 hover:bg-secondary"><FileSpreadsheet className="size-4 text-primary" /><span className="flex-1">{label}</span><Download className="size-4 text-muted-foreground" /></button>)}</div></Card></div></>;
}
