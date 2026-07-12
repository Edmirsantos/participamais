"use client";

import { CheckCircle2, Copy, LoaderCircle, Radio, Square, Video } from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { LiveSession } from "@/types/domain";
import { formatDateTime } from "@/utils/format";

export function StreamManager({ streams }: { streams: LiveSession[] }) {
  const [active, setActive] = useState(false); const [loading, setLoading] = useState(false); const [copied, setCopied] = useState(false);
  async function toggle() { setLoading(true); await new Promise((resolve) => setTimeout(resolve, 500)); setLoading(false); setActive((value) => !value); }
  async function copy() { await navigator.clipboard.writeText("https://participamais.st/streaming/clima-comunidades"); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
  return <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]"><Card className="overflow-hidden"><div className="flex items-center justify-between border-b px-5 py-4 sm:px-6"><div><h3 className="font-semibold">Sala de transmissão</h3><p className="mt-1 text-xs text-muted-foreground">clima-comunidades</p></div><Badge variant={active ? "danger" : "neutral"}>{active ? <Radio className="size-3.5" /> : null}{active ? "Em direto" : "Preparada"}</Badge></div><div className="grid aspect-video place-items-center bg-foreground p-6 text-center text-white"><div>{active ? <Radio className="mx-auto size-10 text-red-400" /> : <Video className="mx-auto size-10 text-white/60" />}<p className="mt-4 font-semibold">{active ? "Transmissão ativa" : "Pré-visualização do palco"}</p><p className="mt-2 text-xs text-white/60">{active ? "84 espectadores ligados" : "Câmara e microfone serão verificados antes de iniciar."}</p></div></div><div className="flex flex-col gap-3 p-5 sm:flex-row sm:p-6"><Button variant={active ? "destructive" : "accent"} onClick={toggle} disabled={loading}>{loading ? <LoaderCircle className="animate-spin" /> : active ? <Square /> : <Radio />}{loading ? "A processar..." : active ? "Terminar transmissão" : "Iniciar transmissão"}</Button><Button variant="outline" onClick={copy}>{copied ? <CheckCircle2 /> : <Copy />}{copied ? "Ligação copiada" : "Copiar ligação pública"}</Button></div></Card><Card className="overflow-hidden"><div className="border-b px-5 py-4 sm:px-6"><h3 className="font-semibold">Sessões</h3></div><div className="divide-y">{streams.map((stream) => <div key={stream.id} className="px-5 py-4 sm:px-6"><div className="flex items-start justify-between gap-3"><div><p className="text-sm font-medium">{stream.title}</p><p className="mt-1 text-xs text-muted-foreground">{formatDateTime(stream.startsAt)}</p></div><Badge variant={stream.status === "live" ? "danger" : stream.status === "recorded" ? "success" : "default"}>{stream.status === "live" ? "Direto" : stream.status === "recorded" ? "Gravada" : "Agendada"}</Badge></div>{stream.status === "recorded" ? <Button className="mt-3" size="sm" variant="outline">Gerir gravação</Button> : null}</div>)}</div></Card></div>;
}
