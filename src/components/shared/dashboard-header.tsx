"use client";

import { Bell, Search } from "lucide-react";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const labels: Record<string, string> = {
  "/dashboard": "Visão geral",
  "/dashboard/problemas": "Meus relatos",
  "/dashboard/eventos": "Gestão de eventos",
  "/dashboard/streaming": "Transmissões",
  "/dashboard/artigos": "Revista científica",
  "/dashboard/consultas": "Consultas públicas",
  "/dashboard/organizacao": "Painel da organização",
  "/dashboard/especialista": "Painel do especialista",
  "/dashboard/admin": "Administração",
  "/dashboard/admin/inqueritos": "Inquéritos",
  "/dashboard/admin/moderacao": "Moderação",
  "/dashboard/admin/relatorios": "Relatórios",
  "/dashboard/perfil": "Perfil e preferências"
};

export function DashboardHeader() {
  const pathname = usePathname(); const title = labels[pathname] ?? "Participa+";
  return <header className="sticky top-0 z-30 h-16 border-b bg-background/95 backdrop-blur"><div className="flex h-full items-center gap-3 px-4 sm:px-6 lg:px-8"><div className="mr-auto"><p className="text-xs text-muted-foreground">Painel</p><h1 className="text-base font-semibold sm:text-lg">{title}</h1></div><div className="relative hidden w-64 xl:block"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input className="h-9 bg-card pl-9" placeholder="Pesquisar no painel" aria-label="Pesquisar no painel" /></div><ThemeToggle /><Button size="icon" variant="ghost" aria-label="Notificações" className="relative"><Bell /><span className="absolute right-2 top-2 size-2 rounded-full bg-red-500 ring-2 ring-background" /></Button><span className="grid size-9 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">AC</span></div></header>;
}
