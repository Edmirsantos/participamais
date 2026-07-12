"use client";

import { Send } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialMessages = [
  { id: "1", author: "Marta Pina", body: "A comunidade de Micoló também sente esta mudança na linha de costa." },
  { id: "2", author: "Ação Verde STP", body: "Vamos disponibilizar os dados citados no final da sessão." },
  { id: "3", author: "Rui Afonso", body: "Como podem as escolas participar na monitorização?" }
];

export function LiveChat() {
  const [messages, setMessages] = useState(initialMessages);
  const [body, setBody] = useState("");
  function send() { const value = body.trim(); if (!value) return; setMessages((items) => [...items, { id: crypto.randomUUID(), author: "Você", body: value }]); setBody(""); }
  return (
    <section className="flex min-h-[30rem] flex-col border-y bg-card sm:rounded-lg sm:border" aria-label="Chat da transmissão">
      <div className="flex items-center justify-between border-b px-4 py-3"><h2 className="font-semibold">Conversa em direto</h2><span className="flex items-center gap-1.5 text-xs text-muted-foreground"><span className="size-2 rounded-full bg-emerald-500" />84 online</span></div>
      <div className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">{messages.map((message) => <div key={message.id}><p className="text-xs font-semibold text-primary">{message.author}</p><p className="mt-1 text-sm leading-6 text-muted-foreground">{message.body}</p></div>)}</div>
      <form className="flex gap-2 border-t p-3" onSubmit={(event) => { event.preventDefault(); send(); }}><Input value={body} onChange={(event) => setBody(event.target.value)} maxLength={500} placeholder="Escrever mensagem" aria-label="Mensagem para o chat" /><Button size="icon" type="submit" disabled={!body.trim()} aria-label="Enviar mensagem"><Send /></Button></form>
    </section>
  );
}
