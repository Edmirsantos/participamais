"use client";

import { Check, MessageCircle, Send, ThumbsUp } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { formatNumber } from "@/utils/format";

export function SupportButton({ initialCount }: { initialCount: number }) {
  const [supported, setSupported] = useState(false);
  const count = initialCount + (supported ? 1 : 0);
  return <Button variant={supported ? "secondary" : "default"} onClick={() => setSupported((value) => !value)} aria-pressed={supported}>{supported ? <Check /> : <ThumbsUp />}{supported ? "Apoiado" : "Apoiar"}<span className="border-l border-current/20 pl-2 tabular-nums">{formatNumber(count)}</span></Button>;
}

export function CommentComposer() {
  const [body, setBody] = useState("");
  const [sent, setSent] = useState(false);
  function submit() {
    if (!body.trim()) return;
    setSent(true); setBody("");
  }
  return (
    <div className="border-y bg-card p-5 sm:rounded-lg sm:border">
      <div className="flex items-center gap-2"><MessageCircle className="size-5 text-primary" /><h3 className="font-semibold">Adicionar comentário</h3></div>
      <Textarea className="mt-4" value={body} onChange={(event) => { setBody(event.target.value); setSent(false); }} placeholder="Partilhe informação útil ou uma experiência relacionada..." aria-label="Comentário" />
      <div className="mt-3 flex items-center justify-between gap-3"><p className="text-xs text-muted-foreground" aria-live="polite">{sent ? "Comentário enviado para moderação." : "Seja respeitoso e mantenha-se no tema."}</p><Button onClick={submit} disabled={!body.trim()}><Send />Enviar</Button></div>
    </div>
  );
}
