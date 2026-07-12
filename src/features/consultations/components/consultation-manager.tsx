"use client";

import { CheckCircle2, LoaderCircle, Plus, X } from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { PublicConsultation } from "@/types/domain";
import { districts } from "@/types/domain";
import { formatDate } from "@/utils/format";

export function ConsultationManager({ consultations }: { consultations: PublicConsultation[] }) {
  const [creating, setCreating] = useState(false); const [saving, setSaving] = useState(false); const [created, setCreated] = useState(false);
  async function save(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSaving(true); await new Promise((resolve) => setTimeout(resolve, 500)); setSaving(false); setCreating(false); setCreated(true); }
  return <>{created ? <div className="mb-5 flex items-center gap-3 rounded-md border border-emerald-600/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200"><CheckCircle2 className="size-5" />Consulta criada como rascunho.<Button className="ml-auto" size="sm" variant="ghost" onClick={() => setCreated(false)}>Fechar</Button></div> : null}{creating ? <Card className="mb-6 overflow-hidden"><div className="flex items-center justify-between border-b px-5 py-4 sm:px-6"><h3 className="font-semibold">Nova consulta pública</h3><Button variant="ghost" size="icon" onClick={() => setCreating(false)} aria-label="Fechar"><X /></Button></div><form className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6" onSubmit={save}><Field className="sm:col-span-2" label="Título" htmlFor="consult-title"><Input id="consult-title" minLength={8} required /></Field><Field className="sm:col-span-2" label="Contexto" htmlFor="consult-summary"><Textarea id="consult-summary" minLength={30} required /></Field><Field label="Abrangência" htmlFor="consult-district"><Select id="consult-district"><option>Nacional</option>{districts.map((district) => <option key={district}>{district}</option>)}</Select></Field><Field label="Data de encerramento" htmlFor="consult-date"><Input id="consult-date" type="date" required /></Field><Field className="sm:col-span-2" label="Pergunta principal" htmlFor="consult-question"><Input id="consult-question" minLength={8} required /></Field><Field className="sm:col-span-2" label="Opções (uma por linha)" htmlFor="consult-options"><Textarea id="consult-options" placeholder={"Primeira opção\nSegunda opção\nTerceira opção"} required /></Field><div className="flex justify-end gap-3 border-t pt-5 sm:col-span-2"><Button type="button" variant="ghost" onClick={() => setCreating(false)}>Cancelar</Button><Button type="submit" disabled={saving}>{saving ? <LoaderCircle className="animate-spin" /> : null}{saving ? "A guardar..." : "Guardar rascunho"}</Button></div></form></Card> : <div className="mb-5 flex justify-end"><Button onClick={() => setCreating(true)}><Plus />Nova consulta</Button></div>}<Card className="overflow-hidden"><div className="border-b px-5 py-4 sm:px-6"><h3 className="font-semibold">Consultas da organização</h3></div><div className="divide-y">{consultations.map((item) => <div key={item.id} className="grid gap-4 px-5 py-4 md:grid-cols-[1fr_auto_auto_auto] md:items-center sm:px-6"><div><p className="text-sm font-semibold">{item.title}</p><p className="mt-1 text-xs text-muted-foreground">Até {formatDate(item.closesAt)} · {item.questionsCount} perguntas</p></div><Badge variant={item.status === "open" ? "success" : "neutral"}>{item.status === "open" ? "Aberta" : "Encerrada"}</Badge><div className="text-xs"><p className="font-semibold">{item.participantsCount}</p><p className="text-muted-foreground">respostas</p></div><Button size="sm" variant="outline">Ver resultados</Button></div>)}</div></Card></>;
}
