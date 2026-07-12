"use client";

import { LayoutGrid, Map as MapIcon, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { EmptyState } from "@/components/shared/data-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { MapShell } from "@/features/organizations/components/map-shell";
import { OrganizationCard } from "@/features/organizations/components/organization-card";
import type { CommunityProblem, Organization } from "@/types/domain";
import { districts } from "@/types/domain";
import { cn } from "@/utils/cn";

export function OrganizationsExplorer({ organizations, problems }: { organizations: Organization[]; problems: CommunityProblem[] }) {
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("all");
  const [area, setArea] = useState("all");
  const [view, setView] = useState<"grid" | "map">("grid");
  const areas = useMemo(() => Array.from(new Set(organizations.flatMap((item) => item.areas))).sort(), [organizations]);
  const filtered = useMemo(() => {
    const value = query.trim().toLocaleLowerCase("pt");
    return organizations.filter((item) => (value.length === 0 || `${item.name} ${item.acronym} ${item.description}`.toLocaleLowerCase("pt").includes(value)) && (district === "all" || item.district === district) && (area === "all" || item.areas.includes(area)));
  }, [area, district, organizations, query]);

  return (
    <div>
      <div className="sticky top-16 z-30 border-b bg-background/95 backdrop-blur"><div className="content-grid flex flex-col gap-3 py-4 lg:flex-row">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pesquisar organização" aria-label="Pesquisar organização" /></div>
        <Select value={district} onChange={(event) => setDistrict(event.target.value)} aria-label="Filtrar por distrito"><option value="all">Todos os distritos</option>{districts.map((item) => <option key={item} value={item}>{item}</option>)}</Select>
        <Select value={area} onChange={(event) => setArea(event.target.value)} aria-label="Filtrar por área"><option value="all">Todas as áreas</option>{areas.map((item) => <option key={item} value={item}>{item}</option>)}</Select>
        <div className="flex rounded-md border bg-card p-1"><Button size="sm" variant="ghost" className={cn("h-8", view === "grid" && "bg-secondary text-primary")} onClick={() => setView("grid")} aria-pressed={view === "grid"}><LayoutGrid />Diretório</Button><Button size="sm" variant="ghost" className={cn("h-8", view === "map" && "bg-secondary text-primary")} onClick={() => setView("map")} aria-pressed={view === "map"}><MapIcon />Mapa</Button></div>
      </div></div>
      <div className="content-grid py-8"><p className="mb-5 text-sm text-muted-foreground" aria-live="polite"><strong className="text-foreground">{filtered.length}</strong> organizações encontradas</p>{filtered.length === 0 ? <EmptyState title="Nenhuma organização encontrada" description="Tente outro nome, distrito ou área de atuação." /> : view === "map" ? <div className="min-h-[36rem] overflow-hidden border-y sm:rounded-lg sm:border"><MapShell problems={problems} organizations={filtered} /></div> : <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{filtered.map((organization) => <OrganizationCard key={organization.id} organization={organization} />)}</div>}</div>
    </div>
  );
}
