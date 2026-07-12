"use client";

import { LayoutGrid, Map as MapIcon, RotateCcw, Search } from "lucide-react";
import { useState } from "react";

import { EmptyState } from "@/components/shared/data-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { MapShell } from "@/features/organizations/components/map-shell";
import { ProblemCard } from "@/features/problems/components/problem-card";
import { useProblemFilters } from "@/features/problems/hooks/use-problem-filters";
import type { CommunityProblem, Organization } from "@/types/domain";
import { districts, problemCategories } from "@/types/domain";
import { cn } from "@/utils/cn";

const statuses = [
  ["all", "Todos os estados"],
  ["open", "Aberto"],
  ["in_debate", "Em debate"],
  ["in_progress", "Em curso"],
  ["resolved", "Resolvido"]
] as const;

export function ProblemsExplorer({
  problems,
  organizations,
  initialQuery = ""
}: {
  problems: CommunityProblem[];
  organizations: Organization[];
  initialQuery?: string;
}) {
  const [view, setView] = useState<"grid" | "map">("grid");
  const { filters, setFilters, filteredProblems, resetFilters } =
    useProblemFilters(problems, { query: initialQuery });

  return (
    <div>
      <div className="sticky top-16 z-30 border-b bg-background/95 backdrop-blur">
        <div className="content-grid flex flex-col gap-3 py-4 xl:flex-row xl:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={filters.query}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  query: event.target.value
                }))
              }
              placeholder="Pesquisar título, descrição ou localidade"
              aria-label="Pesquisar problemas"
              className="pl-10"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:flex">
            <Select
              aria-label="Filtrar por categoria"
              value={filters.category}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  category: event.target.value as typeof current.category
                }))
              }
            >
              <option value="all">Todas as categorias</option>
              {problemCategories.map((category) => (
                <option value={category} key={category}>
                  {category}
                </option>
              ))}
            </Select>
            <Select
              aria-label="Filtrar por distrito"
              value={filters.district}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  district: event.target.value as typeof current.district
                }))
              }
            >
              <option value="all">Todos os distritos</option>
              {districts.map((district) => (
                <option value={district} key={district}>
                  {district}
                </option>
              ))}
            </Select>
            <Select
              className="col-span-2 sm:col-span-1"
              aria-label="Filtrar por estado"
              value={filters.status}
              onChange={(event) =>
                setFilters((current) => ({
                  ...current,
                  status: event.target.value as typeof current.status
                }))
              }
            >
              {statuses.map(([value, label]) => (
                <option value={value} key={value}>
                  {label}
                </option>
              ))}
            </Select>
          </div>
          <div className="flex items-center justify-between gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={resetFilters}
              aria-label="Limpar filtros"
              title="Limpar filtros"
            >
              <RotateCcw />
            </Button>
            <div
              className="flex rounded-md border bg-card p-1"
              aria-label="Modo de visualização"
            >
              <Button
                size="sm"
                variant="ghost"
                className={cn(
                  "h-8",
                  view === "grid" && "bg-secondary text-primary"
                )}
                onClick={() => setView("grid")}
                aria-pressed={view === "grid"}
              >
                <LayoutGrid />
                Lista
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className={cn(
                  "h-8",
                  view === "map" && "bg-secondary text-primary"
                )}
                onClick={() => setView("map")}
                aria-pressed={view === "map"}
              >
                <MapIcon />
                Mapa
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="content-grid py-8">
        <p className="mb-5 text-sm text-muted-foreground" aria-live="polite">
          <strong className="text-foreground">{filteredProblems.length}</strong>{" "}
          {filteredProblems.length === 1
            ? "problema encontrado"
            : "problemas encontrados"}
        </p>
        {filteredProblems.length === 0 ? (
          <EmptyState
            title="Nenhum problema corresponde aos filtros"
            description="Altere os filtros ou limpe a pesquisa para voltar a ver todos os relatos."
            action={
              <Button variant="outline" onClick={resetFilters}>
                Limpar filtros
              </Button>
            }
          />
        ) : view === "map" ? (
          <div className="min-h-[36rem] overflow-hidden border-y sm:rounded-lg sm:border">
            <MapShell
              problems={filteredProblems}
              organizations={organizations}
            />
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredProblems.map((problem, index) => (
              <ProblemCard
                key={problem.id}
                problem={problem}
                priority={index === 0}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
