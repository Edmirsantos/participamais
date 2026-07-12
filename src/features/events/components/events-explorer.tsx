"use client";

import { CalendarDays, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { EmptyState } from "@/components/shared/data-state";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { EventCard } from "@/features/events/components/event-card";
import type { CivicEvent } from "@/types/domain";
import { districts } from "@/types/domain";

export function EventsExplorer({ events }: { events: CivicEvent[] }) {
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("all");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("upcoming");
  const filtered = useMemo(() => {
    const value = query.trim().toLocaleLowerCase("pt");
    return events.filter(
      (event) =>
        (value.length === 0 ||
          `${event.title} ${event.summary} ${event.organizationName}`
            .toLocaleLowerCase("pt")
            .includes(value)) &&
        (district === "all" || event.district === district) &&
        (type === "all" || event.type === type) &&
        (status === "all" || event.status === status)
    );
  }, [district, events, query, status, type]);
  return (
    <div>
      <div className="sticky top-16 z-30 border-b bg-background/95 backdrop-blur">
        <div className="content-grid grid gap-3 py-4 md:grid-cols-2 xl:grid-cols-[1fr_repeat(3,14rem)]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-10"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Pesquisar eventos"
              aria-label="Pesquisar eventos"
            />
          </div>
          <Select
            value={district}
            onChange={(event) => setDistrict(event.target.value)}
            aria-label="Distrito"
          >
            <option value="all">Todos os distritos</option>
            {districts.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
          <Select
            value={type}
            onChange={(event) => setType(event.target.value)}
            aria-label="Formato"
          >
            <option value="all">Todos os formatos</option>
            <option value="in_person">Presencial</option>
            <option value="online">Online</option>
            <option value="hybrid">Híbrido</option>
          </Select>
          <Select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            aria-label="Estado"
          >
            <option value="upcoming">Próximos</option>
            <option value="live">Em direto</option>
            <option value="completed">Realizados</option>
            <option value="all">Todos</option>
          </Select>
        </div>
      </div>
      <div className="content-grid py-8">
        <p className="mb-5 flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="size-4 text-primary" />
          <strong className="text-foreground">{filtered.length}</strong> eventos
        </p>
        {filtered.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((event, index) => (
              <EventCard key={event.id} event={event} priority={index === 0} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Nenhum evento encontrado"
            description="Altere os filtros para consultar outras datas ou formatos."
          />
        )}
      </div>
    </div>
  );
}
