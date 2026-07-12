"use client";

import { CheckCircle2, LoaderCircle, TicketCheck } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export function RegistrationButton({ disabled = false }: { disabled?: boolean }) {
  const [state, setState] = useState<"idle" | "loading" | "registered">("idle");
  async function register() { setState("loading"); await new Promise((resolve) => setTimeout(resolve, 450)); setState("registered"); }
  return <Button size="lg" variant={state === "registered" ? "secondary" : "accent"} className="w-full" disabled={disabled || state !== "idle"} onClick={register}>{state === "loading" ? <LoaderCircle className="animate-spin" /> : state === "registered" ? <CheckCircle2 /> : <TicketCheck />}{state === "registered" ? "Inscrição confirmada" : state === "loading" ? "A inscrever..." : disabled ? "Inscrições encerradas" : "Inscrever gratuitamente"}</Button>;
}
