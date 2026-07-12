"use client";

import { Bell, CheckCircle2, LoaderCircle, Save, ShieldCheck } from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { districts } from "@/types/domain";

export function ProfileForm() {
  const [saving, setSaving] = useState(false); const [saved, setSaved] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSaving(true); await new Promise((resolve) => setTimeout(resolve, 450)); setSaving(false); setSaved(true); window.setTimeout(() => setSaved(false), 2200); }
  return <form onSubmit={submit} className="grid gap-6 xl:grid-cols-[1fr_20rem]"><Card className="overflow-hidden"><div className="border-b px-5 py-4 sm:px-6"><h3 className="font-semibold">Dados do perfil</h3><p className="mt-1 text-xs text-muted-foreground">O email não é mostrado publicamente.</p></div><div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6"><Field label="Nome" htmlFor="profile-name"><Input id="profile-name" defaultValue="Ana da Costa" required /></Field><Field label="Email" htmlFor="profile-email"><Input id="profile-email" type="email" defaultValue="ana.costa@example.st" required /></Field><Field label="Distrito" htmlFor="profile-district"><Select id="profile-district" defaultValue="Lembá">{districts.map((district) => <option key={district}>{district}</option>)}</Select></Field><Field label="Localidade" htmlFor="profile-locality"><Input id="profile-locality" defaultValue="Neves" /></Field></div><div className="flex items-center justify-end gap-3 border-t bg-muted/25 px-5 py-4 sm:px-6">{saved ? <span className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-300"><CheckCircle2 className="size-4" />Alterações guardadas</span> : null}<Button type="submit" disabled={saving}>{saving ? <LoaderCircle className="animate-spin" /> : <Save />}{saving ? "A guardar..." : "Guardar alterações"}</Button></div></Card><div className="space-y-6"><Card className="p-5"><Bell className="size-5 text-primary" /><h3 className="mt-4 font-semibold">Notificações</h3><div className="mt-4 space-y-4 text-sm">{["Atualizações nos meus relatos", "Lembretes de eventos", "Novas consultas no distrito"].map((label) => <label key={label} className="flex items-start justify-between gap-3"><span>{label}</span><input type="checkbox" defaultChecked className="mt-0.5 size-4 accent-blue-600" /></label>)}</div></Card><Card className="p-5"><ShieldCheck className="size-5 text-emerald-600" /><h3 className="mt-4 font-semibold">Privacidade</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">O seu nome aparece em relatos e comentários. Email, telefone e dados de autenticação permanecem privados.</p><Button className="mt-4" size="sm" variant="outline">Gerir sessão</Button></Card></div></form>;
}
