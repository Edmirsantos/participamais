"use client";

import { CheckCircle2, LoaderCircle } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { PublicConsultation } from "@/types/domain";

export function ConsultationVote({ consultation }: { consultation: PublicConsultation }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [state, setState] = useState<"voting" | "submitting" | "results">(consultation.status === "closed" ? "results" : "voting");
  const total = consultation.options.reduce((sum, option) => sum + option.votes + (state === "results" && option.id === selected ? 1 : 0), 0);
  async function submit() { if (!selected) return; setState("submitting"); await new Promise((resolve) => setTimeout(resolve, 500)); setState("results"); }
  if (state === "results") return <div><div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300"><CheckCircle2 className="size-5" /><p className="font-semibold">{selected ? "Resposta registada" : "Resultados agregados"}</p></div><div className="mt-6 space-y-5">{consultation.options.map((option) => { const votes = option.votes + (option.id === selected ? 1 : 0); const percentage = total > 0 ? Math.round((votes / total) * 100) : 0; return <div key={option.id}><div className="mb-2 flex justify-between gap-3 text-sm"><span className="font-medium">{option.label}</span><span className="font-bold tabular-nums">{percentage}%</span></div><Progress value={percentage} /><p className="mt-1 text-xs text-muted-foreground">{votes} respostas</p></div>; })}</div><p className="mt-6 text-xs leading-5 text-muted-foreground">Os resultados são agregados e não identificam participantes. Atualização em tempo quase real.</p></div>;
  return <div><fieldset><legend className="text-xl font-semibold">Qual deve ser a primeira prioridade?</legend><p className="mt-2 text-sm text-muted-foreground">Selecione uma opção. A sua resposta não pode ser alterada após o envio.</p><div className="mt-6 space-y-3">{consultation.options.map((option) => <label key={option.id} className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors ${selected === option.id ? "border-primary bg-secondary" : "hover:border-primary/40"}`}><input type="radio" name="priority" value={option.id} checked={selected === option.id} onChange={() => setSelected(option.id)} className="mt-1 size-4 accent-blue-600" /><span className="text-sm font-medium">{option.label}</span></label>)}</div></fieldset><Button className="mt-6 w-full" size="lg" onClick={submit} disabled={!selected || state === "submitting"}>{state === "submitting" ? <LoaderCircle className="animate-spin" /> : null}{state === "submitting" ? "A registar..." : "Enviar resposta"}</Button></div>;
}
