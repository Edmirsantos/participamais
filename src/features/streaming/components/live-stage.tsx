"use client";

import { LoaderCircle, Radio, Video } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export function LiveStage({ roomName, title, coverUrl }: { roomName: string; title: string; coverUrl: string }) {
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  async function join() {
    setState("loading");
    try {
      const response = await fetch("/api/livekit/token", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ roomName, displayName: "Visitante Participa+" }) });
      if (!response.ok) throw new Error();
      setState("ready");
    } catch { setState("error"); }
  }
  return (
    <div className="relative grid aspect-video min-h-72 place-items-center overflow-hidden bg-black text-white" style={{ backgroundImage: `url(${coverUrl})`, backgroundPosition: "center", backgroundSize: "cover" }}>
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative max-w-lg p-6 text-center"><span className="mx-auto grid size-14 place-items-center rounded-full bg-red-600"><Radio className="size-7" /></span><p className="mt-4 text-xs font-bold uppercase text-red-300" style={{ letterSpacing: "0.08em" }}>Em direto</p><h2 className="mt-2 text-2xl font-bold">{title}</h2>{state === "ready" ? <div className="mt-6 rounded-md border border-white/25 bg-black/50 p-4"><Video className="mx-auto size-7" /><p className="mt-2 text-sm">Ligação preparada. Num ambiente LiveKit configurado, o palco de vídeo abre aqui.</p></div> : <Button className="mt-6" variant="accent" size="lg" onClick={join} disabled={state === "loading"}>{state === "loading" ? <LoaderCircle className="animate-spin" /> : <Radio />}{state === "loading" ? "A ligar..." : "Entrar na transmissão"}</Button>}{state === "error" ? <p className="mt-3 text-sm text-red-200" role="alert">O servidor de transmissão ainda não está disponível. Tente novamente mais tarde.</p> : null}</div>
    </div>
  );
}
